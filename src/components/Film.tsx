"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export function Film() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [vertical, setVertical] = useState(false);
  const [withSound, setWithSound] = useState(false);

  useEffect(() => {
    setVertical(window.matchMedia("(max-width: 640px)").matches);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const v = video.current!;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !reduced) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    let ctx: gsap.Context | undefined;
    if (!reduced) {
      ctx = gsap.context(() => {
        gsap.fromTo(".film-frame", { scale: 0.92, borderRadius: "2.5rem" }, {
          scale: 1,
          borderRadius: "2rem",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "center 55%", scrub: true },
        });
      }, root);
    }
    return () => {
      io.disconnect();
      ctx?.revert();
    };
  }, []);

  const playWithSound = () => {
    const v = video.current!;
    v.muted = false;
    v.currentTime = 0;
    v.controls = true;
    v.play();
    setWithSound(true);
  };

  return (
    <section ref={root} id="film" className="relative mx-auto max-w-7xl px-6 py-10 md:px-8 md:py-14">
      <div className={`film-frame gold-hairline relative mx-auto overflow-hidden rounded-[2rem] bg-black shadow-[0_40px_120px_-40px_var(--glow)] ${vertical ? "aspect-[9/16] max-w-sm" : "aspect-video"}`}>
        <video
          ref={video}
          key={vertical ? "v" : "h"}
          className="h-full w-full object-cover"
          src={vertical ? "/video/brand-9x16.mp4" : "/video/brand-16x9.mp4"}
          poster={vertical ? "/video/poster-9x16.jpg" : "/video/poster-16x9.jpg"}
          muted
          loop={!withSound}
          playsInline
          preload="none"
          aria-label="ComeAchieve brand film"
        />
        {!withSound && (
          <button onClick={playWithSound} className="group absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/70 via-black/10 to-transparent p-6 text-left text-white md:p-10">
            <span>
              <span className="eyebrow !text-[#f6c452]">The film</span>
              <span className="font-display mt-2 block text-[clamp(1.6rem,3.4vw,3rem)] leading-tight">From Skills to Success.</span>
            </span>
            <span className="btn-gold grid h-16 w-16 shrink-0 place-items-center rounded-full transition-transform duration-500 group-hover:scale-110 md:h-20 md:w-20">
              <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor"><path d="M7 4.5v15l12-7.5z" /></svg>
              <span className="sr-only">Play with sound</span>
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
