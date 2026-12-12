"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type W = Window & { __lenis?: Lenis };

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Smooth scrolling + anchor links (once)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    (window as W).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href*='#']");
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || url.hash.length < 2) return;
      const target = document.querySelector<HTMLElement>(url.hash);
      if (!target) return;
      e.preventDefault();
      const head = document.querySelector("header")?.getBoundingClientRect().height ?? 64;
      lenis.scrollTo(target, { offset: -(head + (target.id === "top" ? 0 : 36)) });
      history.replaceState(null, "", url.hash);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete (window as W).__lenis;
    };
  }, []);

  // Reveal-on-scroll, re-run on every page
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const reveals = gsap.utils.toArray<HTMLElement>(".reveal");
      if (reduced) return gsap.set(reveals, { opacity: 1, y: 0 });
      reveals.forEach((el) =>
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "expo.out",
          delay: Number(el.dataset.delay ?? 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        }),
      );
    });
    (window as W).__lenis?.scrollTo(0, { immediate: true });
    if (location.hash) {
      const t = document.querySelector<HTMLElement>(location.hash);
      if (t) setTimeout(() => ((window as W).__lenis ? (window as W).__lenis!.scrollTo(t, { offset: -72, immediate: true }) : t.scrollIntoView()), 50);
    }
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, [pathname]);

  return <>{children}</>;
}
