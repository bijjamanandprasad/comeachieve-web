import Link from "next/link";
import { programs } from "@/content/site";
import { SectionHead } from "./SectionHead";
import { Tilt } from "./Tilt";
import { ContactButton } from "./ContactContext";

export function Programs() {
  const [flagship, ...rest] = programs;
  return (
    <section id="programs" className="section relative mx-auto max-w-7xl px-6 md:px-8">
      <SectionHead eyebrow="Programs" title="Learn what the market" accent="hires for." line="Focused programs for engineers ready for their next role." />

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Tilt className="reveal lg:col-span-2 lg:row-span-2" max={5}>
          <article className="glass gold-hairline relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 sm:p-8 md:p-10">
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)]" />
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow">{flagship.kicker}</span>
              <span className="rounded-full border border-gold/40 px-3 py-1 text-[0.7rem] font-semibold tracking-wider text-accent">ENROLLING</span>
            </div>
            <h3 className="font-display mt-5 text-[clamp(1.8rem,3.2vw,2.7rem)] leading-[1.02]">{flagship.title}</h3>
            <p className="mt-4 max-w-lg text-muted">{flagship.summary}</p>

            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4 sm:gap-10">
              <div>
                <dt className="text-[0.7rem] tracking-[0.25em] text-muted uppercase">Duration</dt>
                <dd className="font-display mt-1 text-2xl text-accent">{flagship.duration}</dd>
              </div>
              <div>
                <dt className="text-[0.7rem] tracking-[0.25em] text-muted uppercase">Format</dt>
                <dd className="font-display mt-1 text-2xl text-accent">{flagship.format}</dd>
              </div>
              <div>
                <dt className="text-[0.7rem] tracking-[0.25em] text-muted uppercase">Modules</dt>
                <dd className="font-display mt-1 text-2xl text-accent">{flagship.detail?.modules.length}</dd>
              </div>
            </dl>

            <ol className="mt-10 grid gap-x-8 border-t border-line pt-8 sm:grid-cols-2">
              {flagship.detail?.modules.map(({ title: m }, i) => (
                <li key={m} className="flex items-baseline gap-4 border-b border-line py-3 text-[0.95rem]">
                  <span className="text-[0.7rem] font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {m}
                </li>
              ))}
            </ol>

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
              <Link href={`/programs/${flagship.slug}/`} className="btn-gold inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold transition hover:brightness-105">
                Explore the program
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <ContactButton program={flagship.title} className="rounded-full border border-line px-5 py-3.5 text-sm font-medium transition hover:border-gold/50">
                Talk to an advisor
              </ContactButton>
            </div>
          </article>
        </Tilt>

        {rest.map((p, i) => (
          <Tilt key={p.slug} className="reveal" max={7}>
            <article data-delay={0.1 * (i + 1)} className="glass relative flex h-full min-h-[13rem] flex-col rounded-[1.75rem] p-8">
              <span className="eyebrow !text-muted">{p.kicker}</span>
              <h3 className="font-display mt-4 text-2xl leading-tight">{p.title}</h3>
              <p className="mt-3 text-muted">{p.summary}</p>
              <ContactButton program={p.title} className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-accent">
                Get notified
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </ContactButton>
            </article>
          </Tilt>
        ))}
      </div>
    </section>
  );
}
