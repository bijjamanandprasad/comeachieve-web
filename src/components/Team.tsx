/* eslint-disable @next/next/no-img-element */
import { team } from "@/content/site";
import { SectionHead } from "./SectionHead";

export function Team() {
  return (
    <section id="team" className="section relative mx-auto max-w-7xl px-6 md:px-8">
      <SectionHead eyebrow="Leadership" title="The team" accent="behind the climb." line="Founders who have built careers in tech, now building yours." center />

      <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
        {team.map((p, i) => (
          <figure key={p.name} className="reveal glass group flex items-center gap-5 rounded-3xl p-4 transition hover:border-gold/40 sm:p-5" data-delay={i * 0.08}>
            <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-gold/30 sm:h-32 sm:w-28">
              <img src={p.photo} alt={p.name} width={720} height={900} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.05]" />
            </div>
            <figcaption className="min-w-0">
              <div className="font-display text-[1.5rem] leading-tight">{p.name}</div>
              <div className="mt-1 text-xs font-semibold tracking-[0.16em] text-accent uppercase">{p.role}</div>
              <div className="mt-4 flex items-center gap-2">
                <a href={`tel:${p.tel}`} aria-label={`Call ${p.name}`} className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:border-gold/50 hover:text-accent">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M5 3h3l1.5 4-2 1.3a10 10 0 0 0 5.2 5.2L14 11.5l4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg>
                </a>
                <a href={`mailto:${p.email}`} aria-label={`Email ${p.name}`} className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:border-gold/50 hover:text-accent">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>
                </a>
                <span className="ml-1 hidden truncate text-xs text-muted sm:inline">{p.email}</span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
