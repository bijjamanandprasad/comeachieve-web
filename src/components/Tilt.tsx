"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

/** 3D tilt card with a gold spotlight that follows the cursor. */
export function Tilt({ children, className = "", max = 8 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [max, -max]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-max, max]), { stiffness: 180, damping: 18 });

  return (
    <div style={{ perspective: 1200 }} className={`min-w-0 ${className}`}>
      <motion.div
        ref={ref}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = ref.current!.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          mx.set(x);
          my.set(y);
          ref.current!.style.setProperty("--sx", `${x * 100}%`);
          ref.current!.style.setProperty("--sy", `${y * 100}%`);
        }}
        onPointerLeave={() => {
          mx.set(0.5);
          my.set(0.5);
        }}
        className="group/tilt relative h-full rounded-[1.75rem]"
      >
        <div className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100 [background:radial-gradient(420px_circle_at_var(--sx,50%)_var(--sy,50%),var(--glow),transparent_60%)]" />
        {children}
      </motion.div>
    </div>
  );
}
