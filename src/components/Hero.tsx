"use client";
/* eslint-disable @next/next/no-img-element */

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Magnetic } from "./Magnetic";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      // Intro
      gsap.from(".hero-line > span", {
        yPercent: 110,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.12,
        delay: 0.15,
      });
      gsap.from(".hero-fade", { opacity: 0, y: 24, duration: 1.2, ease: "expo.out", stagger: 0.1, delay: 0.6 });
      if (reduced) return;
      // Parallax layers, each at its own speed
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-copy", { yPercent: -35, opacity: 0, ease: "none", scrollTrigger: st });
      gsap.to(".hero-stage", { yPercent: 18, ease: "none", scrollTrigger: st });
      gsap.to(".hero-glow-a", { yPercent: 40, ease: "none", scrollTrigger: st });
      gsap.to(".hero-glow-b", { yPercent: -25, ease: "none", scrollTrigger: st });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-20">
            <div className="hero-glow-a pointer-events-none absolute -top-40 right-[-10%] h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle,var(--glow),transparent_62%)] blur-2xl" />
      <div className="hero-glow-b pointer-events-none absolute bottom-[-20rem] left-[-12rem] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(11,35,71,0.10),transparent_65%)] dark:bg-[radial-gradient(circle,rgba(30,70,140,0.35),transparent_65%)] blur-2xl" />

      {/* Full-bleed 3D layer: the mark, orbits and dust span the whole hero */}
      <div className="hero-stage absolute inset-0">
        <img
          src="/brand/mark-gold.webp"
          alt=""
          aria-hidden
          className={`absolute top-[22%] left-1/2 w-[58vw] max-w-[340px] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-1000 lg:top-1/2 lg:left-[72%] lg:w-[30vw] lg:max-w-[520px] ${
            ready ? "opacity-0" : "opacity-90"
          }`}
        />
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
          <HeroScene onReady={onReady} />
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 md:px-8">
        <div className="hero-copy relative z-10 max-w-xl pt-[34svh] lg:pt-0">
          <p className="hero-fade eyebrow mb-5">Upskilling for working engineers</p>
          <h1 className="font-display text-[clamp(2.7rem,6.2vw,5.4rem)] leading-[1] font-medium tracking-[-0.02em]">
            <span className="hero-line block overflow-hidden pb-1">
              <span className="block">From Skills</span>
            </span>
            <span className="hero-line block overflow-hidden pb-3">
              <span className="text-gold-grad block italic">to Success.</span>
            </span>
          </h1>
          <p className="hero-fade mt-5 max-w-md leading-relaxed text-muted">Hybrid programs in cloud, data and AI. Live mentors, real labs, career-ready.</p>
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#programs" className="btn-gold inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide">
                Explore programs
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#film" className="glass inline-flex items-center gap-3 rounded-full px-5 py-3.5 text-sm font-medium">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-gold/15 text-accent">
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-3 w-3" fill="currentColor">
                    <path d="M7 4.5v15l12-7.5z" />
                  </svg>
                </span>
                Watch the film
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      <a href="#journey" className="hero-fade absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.65rem] tracking-[0.35em] text-muted uppercase md:flex">
        Scroll
        <span className="relative h-12 w-px overflow-hidden bg-line">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2s_ease-in-out_infinite] bg-gold" />
        </span>
      </a>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
