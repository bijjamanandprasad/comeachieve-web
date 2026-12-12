"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { programsByTrack, statusLabel, tracks, type Program } from "@/content/programs";
import { SectionHead } from "./SectionHead";
import { ContactButton } from "./ContactContext";
import { Icon } from "./Icon";

const Arrow = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const navyTile = "bg-[linear-gradient(140deg,#0e2a55,#081a38)] text-[#f6c452] shadow-[inset_0_0_0_1px_rgba(246,196,82,0.35)]";

export function Programs() {
  const [active, setActive] = useState(tracks[0].id);
  const track = tracks.find((t) => t.id === active)!;
  const list = programsByTrack(active);

  return (
    <section id="programs" className="section relative mx-auto max-w-7xl px-6 md:px-8">
      <SectionHead eyebrow="Programs" title="Learn what the market" accent="hires for." line="Five career tracks. Pick one to see the roles, skills and programs inside." />

      <div className="reveal mt-12 grid gap-6 lg:grid-cols-[19rem_1fr] lg:items-start">
        {/* Track list */}
        <div role="tablist" aria-label="Career tracks" className="-mx-6 flex gap-2.5 overflow-x-auto px-6 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
          {tracks.map((t) => {
            const on = t.id === active;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={on}
                aria-controls="track-panel"
                onClick={() => setActive(t.id)}
                className={`group flex shrink-0 items-center gap-3.5 rounded-2xl border px-3.5 py-3 text-left transition lg:px-4 lg:py-3.5 ${
                  on ? "border-[#f6c452]/35 bg-[linear-gradient(140deg,#0e2a55,#0a1f44)] text-white shadow-[0_18px_40px_-20px_rgba(11,35,71,0.7)]" : "glass border-line hover:border-gold/40"
                }`}
              >
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition lg:h-10 lg:w-10 ${on ? "bg-white/10 text-[#f6c452]" : "bg-gold/12 text-accent"}`}>
                  <Icon name={t.icon} className="h-[1.15rem] w-[1.15rem]" />
                </span>
                <span className="text-[0.92rem] font-semibold whitespace-nowrap lg:whitespace-normal">{t.title}</span>
                <span className={`ml-auto hidden text-xs lg:block ${on ? "text-[#f6c452]" : "text-muted"}`}>{programsByTrack(t.id).length}</span>
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div id="track-panel" role="tabpanel" className="glass gold-hairline relative min-w-0 overflow-hidden rounded-[1.75rem]">
          <div className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)]" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="relative p-6 sm:p-8 md:p-10"
            >
              <div className="flex flex-wrap items-center gap-4">
                <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${navyTile}`}>
                  <Icon name={track.icon} className="h-6 w-6" />
                </span>
                <h3 className="font-display text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.05]">{track.title}</h3>
              </div>
              <p className="mt-5 max-w-2xl leading-relaxed text-muted">{track.description}</p>

              <div className="mt-7 grid gap-6 md:grid-cols-[1.3fr_1fr]">
                <div>
                  <p className="mb-3 text-[0.7rem] font-semibold tracking-[0.22em] text-accent uppercase">Career roles</p>
                  <ul className="flex flex-wrap gap-2">
                    {track.roles.map((r) => (
                      <li key={r} className="rounded-full border border-line px-3.5 py-1.5 text-[0.84rem]">
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-3 text-[0.7rem] font-semibold tracking-[0.22em] text-accent uppercase">Skills you&apos;ll build</p>
                  <p className="text-[0.92rem] leading-relaxed text-muted">{track.skills.join(" · ")}</p>
                </div>
              </div>

              <div className="mt-9 border-t border-line pt-7">
                <p className="mb-4 text-[0.7rem] font-semibold tracking-[0.22em] text-accent uppercase">Programs in this track</p>
                <div className="grid gap-3 xl:grid-cols-2">
                  {list.map((p) => (
                    <ProgramCard key={p.slug} p={p} wide={list.length === 1} />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function ProgramCard({ p, wide }: { p: Program; wide: boolean }) {
  const open = p.status === "open";
  const meta = [p.duration, p.format, `${p.detail.modules.length} modules`].filter(Boolean).join(" · ");
  return (
    <article
      className={`group relative flex flex-col rounded-2xl border p-5 transition hover:border-gold/50 ${wide ? "xl:col-span-2" : ""} ${
        p.flagship ? "border-gold/40 bg-gold/[0.06]" : "border-line bg-[var(--card-solid)]/40"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h4 className="text-[1.02rem] leading-snug font-semibold">
          <Link href={`/programs/${p.slug}/`} className="after:absolute after:inset-0 after:content-['']">
            {p.title}
          </Link>
        </h4>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[0.6rem] font-semibold tracking-wider whitespace-nowrap uppercase ${
            open ? "bg-gold/15 text-accent" : p.status === "soon" ? "border border-line text-muted" : "border border-line text-fg/70"
          }`}
        >
          {p.flagship ? "Flagship" : statusLabel[p.status]}
        </span>
      </div>
      <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">{p.summary}</p>
      <p className="mt-3 text-[0.72rem] font-medium tracking-wide text-muted/90">{meta}</p>
      <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
        <Link href={`/programs/${p.slug}/`} className={`inline-flex items-center gap-2 text-sm font-semibold ${open ? "btn-gold rounded-full px-4 py-2" : "text-accent"}`}>
          {open ? "Explore program" : "View details"}
          <Arrow className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
        </Link>
        <ContactButton program={p.title} className="text-sm font-medium text-muted transition hover:text-accent">
          {p.status === "soon" ? "Get notified" : open ? "Talk to an advisor" : "Contact us"}
        </ContactButton>
      </div>
    </article>
  );
}
