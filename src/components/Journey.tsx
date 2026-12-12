"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { journey } from "@/content/site";

/** Builds a smooth path through every step's node, in track pixels. */
function buildPath(track: HTMLElement, horizontal: boolean) {
  const nodes = Array.from(track.querySelectorAll<HTMLElement>(".j-node"));
  const tr = track.getBoundingClientRect();
  const pts = nodes.map((n) => {
    const r = n.getBoundingClientRect();
    return [r.left - tr.left + r.width / 2, r.top - tr.top + r.height / 2] as const;
  });
  if (!pts.length) return "";
  let d = `M${pts[0][0]} ${horizontal ? pts[0][1] : 0} L${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    d += horizontal ? ` C ${x0 + (x1 - x0) / 2} ${y0}, ${x0 + (x1 - x0) / 2} ${y1}, ${x1} ${y1}` : ` L${x1} ${y1}`;
  }
  return d;
}

export function Journey() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        still: "(prefers-reduced-motion: reduce)",
      },
      (c) => {
        const { desktop, still } = c.conditions as { desktop: boolean; still: boolean };
        const track = root.current!.querySelector<HTMLElement>(".j-track")!;
        const svg = track.querySelector<SVGSVGElement>(".j-svg")!;
        const paths = svg.querySelectorAll<SVGPathElement>("path");
        const horizontal = window.matchMedia("(min-width: 1024px)").matches;

        const draw = () => {
          svg.setAttribute("width", String(track.scrollWidth));
          svg.setAttribute("height", String(track.scrollHeight));
          const d = buildPath(track, horizontal);
          paths.forEach((p) => p.setAttribute("d", d));
          const len = paths[1].getTotalLength();
          paths[1].style.strokeDasharray = `${len}`;
          if (still) paths[1].style.strokeDashoffset = "0";
          return len;
        };
        let len = draw();
        const onRefresh = () => (len = draw());
        ScrollTrigger.addEventListener("refreshInit", onRefresh);

        if (still) return () => ScrollTrigger.removeEventListener("refreshInit", onRefresh);

        const progress = (p: number) => (paths[1].style.strokeDashoffset = String(len * (1 - p)));
        progress(0);

        ScrollTrigger.create({
          trigger: track,
          start: desktop ? "top 80%" : "top 75%",
          end: desktop ? "bottom 45%" : "bottom 55%",
          scrub: 0.6,
          onUpdate: (s) => progress(s.progress),
        });
        if (desktop) {
          gsap.from(track.querySelectorAll(".j-copy"), {
            opacity: 0,
            y: 24,
            stagger: 0.12,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: track, start: "top 75%", once: true },
          });
        }
        return () => ScrollTrigger.removeEventListener("refreshInit", onRefresh);
      },
    );
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="journey" className="section relative">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
        <p className="eyebrow mb-4">The Ascent</p>
        <h2 className="h-section max-w-2xl">
          Six steps. <em className="text-gold-grad">One climb.</em>
        </h2>

        <div className="j-track relative mt-12 flex flex-col gap-10 lg:mt-14 lg:grid lg:grid-cols-[repeat(6,minmax(0,1fr))_auto] lg:items-end lg:gap-6">
          <svg className="j-svg pointer-events-none absolute top-0 left-0 overflow-visible" aria-hidden>
            <path fill="none" stroke="var(--line)" strokeWidth="1.5" />
            <path fill="none" stroke="#e0a43a" strokeWidth="2.5" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 6px rgba(246,196,82,.5))" }} />
          </svg>

          {journey.map((j, i) => (
            <div key={j.step} className="j-step relative flex items-center gap-5 lg:flex-col lg:items-start lg:gap-5" style={{ ["--rise" as string]: `${i * 1.6}rem` }}>
              <div className="j-copy order-2 lg:order-1">
                <h3 className="font-display text-[1.7rem] leading-none xl:text-[1.9rem]">{j.step}</h3>
                <p className="mt-2 text-sm text-muted">{j.line}</p>
              </div>
              <div className="j-node relative z-10 order-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/60 bg-bg text-[0.68rem] font-semibold text-accent lg:order-2 lg:mb-[var(--rise)]">
                {String(i + 1).padStart(2, "0")}
              </div>
            </div>
          ))}

          <div className="j-step relative flex items-center gap-5 lg:flex-col lg:items-start lg:gap-3">
            <div className="j-copy order-2 lg:order-1">
              <svg viewBox="0 0 64 48" className="h-9 w-12 text-gold" fill="currentColor" aria-label="Success">
                <path d="M32 2 2 15l30 13 30-13L32 2Z" />
                <path d="M14 22v11c0 4 8 8 18 8s18-4 18-8V22L32 30 14 22Z" opacity=".85" />
                <path d="M57 17v15" stroke="currentColor" strokeWidth="2" />
                <circle cx="57" cy="34" r="2.6" />
              </svg>
              <span className="font-display text-xl text-accent italic lg:hidden">Success.</span>
            </div>
            <div className="j-node order-1 grid h-9 w-9 place-items-center lg:order-2 lg:mb-[10.6rem]">
              <span className="h-3 w-3 rounded-full bg-gold shadow-[0_0_24px_6px_var(--glow)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
