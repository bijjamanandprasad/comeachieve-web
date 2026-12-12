"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles, Float } from "@react-three/drei";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

type Pointer = { x: number; y: number };

/** Where the mark sits: right half on wide screens, upper centre on narrow ones. */
function useLayout() {
  const { viewport, size } = useThree();
  const wide = size.width >= 1024;
  return wide
    ? { x: viewport.width * 0.22, y: -viewport.height * 0.02, width: Math.min(viewport.width * 0.36, viewport.height * 0.82) }
    : { x: 0, y: viewport.height * 0.2, width: Math.min(viewport.width * 0.68, viewport.height * 0.42) };
}

/** The real CA mark from the logo kit, extruded into brushed gold. */
function GoldMark({ onReady, reduced, pointer }: { onReady: () => void; reduced: boolean; pointer: React.RefObject<Pointer> }) {
  const svg = useLoader(SVGLoader, "/brand/ca-mark.svg");
  const group = useRef<THREE.Group>(null);
  const intro = useRef(0);
  const layout = useLayout();

  const { geometry, w } = useMemo(() => {
    const shapes = svg.paths.flatMap((p) => SVGLoader.createShapes(p));
    const g = new THREE.ExtrudeGeometry(shapes, { depth: 46, bevelEnabled: true, bevelThickness: 7, bevelSize: 3.2, bevelSegments: 5, curveSegments: 10 });
    g.center();
    g.computeVertexNormals();
    g.computeBoundingBox();
    const b = g.boundingBox!;
    return { geometry: g, w: b.max.x - b.min.x };
  }, [svg]);

  useEffect(() => onReady(), [onReady]);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    intro.current = Math.min(1, intro.current + dt * 0.55);
    const ease = 1 - Math.pow(1 - intro.current, 4);
    const scroll = Math.min(1, window.scrollY / window.innerHeight);
    const px = reduced ? 0 : pointer.current.x;
    const py = reduced ? 0 : pointer.current.y;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, (1 - ease) * -2.4 + px * 0.35 + scroll * 1.1, 4, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -py * 0.2 + scroll * 0.25, 4, dt);
    g.position.x = THREE.MathUtils.damp(g.position.x, layout.x, 6, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, layout.y, 6, dt);
    g.scale.setScalar((layout.width / w) * (0.8 + 0.2 * ease));
  });

  return (
    <group ref={group} position={[layout.x, layout.y, 0]} scale={0.001}>
      {/* rotate PI on X: SVG is y-down, three.js is y-up */}
      <mesh geometry={geometry} rotation={[Math.PI, 0, 0]}>
        <meshPhysicalMaterial color="#e9b04a" metalness={1} roughness={0.28} clearcoat={1} clearcoatRoughness={0.12} envMapIntensity={1.35} />
      </mesh>
    </group>
  );
}

/** One fine orbit: a thin gold ellipse that fades out behind the mark, with a single travelling light. */
function Orbit() {
  const layout = useLayout();
  const spin = useRef<THREE.Group>(null);
  const r = layout.width * 0.8;

  const line = useMemo(() => {
    const n = 360;
    const pos = new Float32Array((n + 1) * 3);
    const col = new Float32Array((n + 1) * 4);
    const c = new THREE.Color("#f6c452");
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * Math.PI * 2;
      pos.set([Math.cos(t) * r, Math.sin(t) * r, 0], i * 3);
      // brightest at the front, fading to nothing at the back
      const a = Math.pow(Math.max(0, Math.sin(t + Math.PI)), 1.3) * 0.85;
      col.set([c.r, c.g, c.b, a], i * 4);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.BufferAttribute(col, 4));
    const m = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false });
    return new THREE.Line(g, m);
  }, [r]);

  const dot = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.25 + Math.PI * 1.1;
    if (dot.current) {
      dot.current.position.set(Math.cos(t) * r, Math.sin(t) * r, 0);
      const front = Math.max(0, Math.sin(t + Math.PI));
      (dot.current.material as THREE.MeshBasicMaterial).opacity = Math.pow(front, 1.5);
    }
  });

  return (
    <group position={[layout.x, layout.y, -0.4]} rotation={[1.32, 0, -0.16]}>
      <group ref={spin}>
        <primitive object={line} />
        <mesh ref={dot}>
          <sphereGeometry args={[0.022, 16, 16]} />
          <meshBasicMaterial color="#fff1c9" transparent />
        </mesh>
      </group>
    </group>
  );
}

function Dust({ count }: { count: number }) {
  const { viewport } = useThree();
  return <Sparkles count={count} scale={[viewport.width * 1.1, viewport.height * 1.1, 3]} size={2} speed={0.3} color="#f6c452" opacity={0.7} />;
}

export default function HeroScene({ onReady }: { onReady: () => void }) {
  const [reduced, setReduced] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [visible, setVisible] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef<Pointer>({ x: 0, y: 0 });

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setMobile(window.matchMedia("(max-width: 768px)").matches);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (wrap.current) io.observe(wrap.current);
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        dpr={mobile ? [1, 1.25] : [1, 1.75]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 6.2], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[3, 4, 5]} intensity={1.6} color="#fff3d6" />
        <Suspense fallback={null}>
          <Float speed={reduced ? 0 : 1.4} rotationIntensity={reduced ? 0 : 0.2} floatIntensity={reduced ? 0 : 0.5}>
            <GoldMark onReady={onReady} reduced={reduced} pointer={pointer} />
          </Float>
          <Environment resolution={256}>
            <Lightformer form="rect" intensity={2.2} position={[-1.5, 1.5, 7]} scale={[7, 5, 1]} color="#ffe2a8" />
            <Lightformer form="rect" intensity={5} position={[0, 4, 3]} scale={[10, 1.5, 1]} color="#fff6e0" />
            <Lightformer form="rect" intensity={2.5} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} color="#ffd38a" />
            <Lightformer form="rect" intensity={2} position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} color="#ffffff" />
            <Lightformer form="ring" intensity={3} position={[0, 0, -6]} scale={5} color="#f6c452" />
            <Lightformer form="rect" intensity={0.6} position={[0, -4, 2]} scale={[10, 1, 1]} color="#1a3a70" />
          </Environment>
        </Suspense>
        <Orbit />
        {!reduced && <Dust count={mobile ? 30 : 60} />}
      </Canvas>
    </div>
  );
}
