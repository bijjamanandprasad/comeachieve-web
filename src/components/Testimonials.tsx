import { outcomes, testimonials } from "@/content/site";
import { SectionHead } from "./SectionHead";

export function Testimonials() {
  if (!testimonials.length) {
    return (
      <section id="stories" className="section relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="reveal glass gold-hairline relative overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-12 md:py-16">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,var(--glow),transparent_70%)]" />
            <p className="eyebrow relative">Student outcomes</p>
            <h2 className="h-section relative mx-auto mt-4 max-w-3xl">
              {outcomes.title} <em className="text-gold-grad">{outcomes.accent}</em>
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl leading-relaxed text-muted">{outcomes.line}</p>
            <ul className="relative mt-8 flex flex-wrap justify-center gap-2.5">
              {outcomes.points.map((p) => (
                <li key={p} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 text-accent" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id="stories" className="section relative overflow-hidden bg-bg-2">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionHead eyebrow="Student stories" title="In their" accent="own words." />
        <div
          data-lenis-prevent-wheel
          className="-mx-6 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0"
        >
          {testimonials.map((t, i) => (
            <figure key={i} className="reveal glass relative flex w-[85%] shrink-0 snap-center flex-col rounded-3xl p-7 md:w-auto" data-delay={i * 0.08}>
              <svg viewBox="0 0 32 24" className="h-6 w-8 text-gold" fill="currentColor" aria-hidden>
                <path d="M0 24V14C0 6.3 4.4 1.6 12 0l1.5 3.3C8.6 5 6.6 7.8 6.4 12H12v12H0Zm19 0V14c0-7.7 4.4-12.4 12-14l1.5 3.3c-4.9 1.7-6.9 4.5-7.1 8.7H31v12H19Z" />
              </svg>
              <blockquote className="mt-5 flex-1 leading-relaxed text-fg/85">{t.quote}</blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gold/15 text-sm font-semibold text-accent">
                  {t.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-xs text-muted">
                    {t.role} · {t.program}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
