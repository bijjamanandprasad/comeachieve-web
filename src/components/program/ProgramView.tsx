import Link from "next/link";
import { programs, statusLabel, tracks, type Program } from "@/content/programs";
import { Icon } from "../Icon";
import { ContactButton } from "../ContactContext";

export function ProgramView({ program }: { program: Program }) {
  const d = program.detail;
  const track = tracks.find((t) => t.id === program.track)!;
  const siblings = programs.filter((p) => p.track === program.track && p.slug !== program.slug);
  const cta = program.status === "soon" ? "Get notified" : program.status === "enquire" ? "Enquire for next batch" : "Talk to an advisor";
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-14 md:pt-40 md:pb-20">
        <div className="pointer-events-none absolute -top-48 right-[-10%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,var(--glow),transparent_62%)]" />
        <svg className="pointer-events-none absolute right-0 bottom-0 hidden h-full w-[60%] opacity-70 md:block" viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden>
          <path d="M0 380 C 220 370, 420 280, 600 60" fill="none" stroke="url(#arc)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
          <defs>
            <linearGradient id="arc" x1="0" x2="1">
              <stop offset="0" stopColor="#e0a43a" stopOpacity="0" />
              <stop offset="1" stopColor="#f6c452" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative mx-auto max-w-7xl px-6 md:px-8">
          <nav className="reveal mb-8 flex items-center gap-2 text-xs text-muted" aria-label="Breadcrumb">
            <Link href="/" className="transition hover:text-accent">Home</Link>
            <span>/</span>
            <Link href="/#programs" className="transition hover:text-accent">Programs</Link>
            <span>/</span>
            <span className="hidden sm:inline">{track.title}</span>
            <span className="hidden sm:inline">/</span>
            <span className="text-fg">{program.title}</span>
          </nav>

          <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <div className="reveal mb-5 flex flex-wrap items-center gap-3">
                <p className="eyebrow">{d.eyebrow} · {d.audience}</p>
                <span className={`rounded-full border px-3 py-1 text-[0.66rem] font-semibold tracking-wider uppercase ${program.status === "open" ? "border-gold/40 text-accent" : "border-line text-muted"}`}>{statusLabel[program.status]}</span>
              </div>
              <h1 className="reveal font-display text-[clamp(2.6rem,6vw,5rem)] leading-[1] font-medium tracking-[-0.02em]">
                <span className="text-gold-grad">{d.headline.gold}</span> {d.headline.rest}
              </h1>
              <p className="reveal mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tracking-[0.22em] text-fg/80 uppercase">
                {d.pillars.map((p, i) => (
                  <span key={p} className="flex items-center gap-3">
                    {i > 0 && <span className="text-gold">✦</span>}
                    {p}
                  </span>
                ))}
              </p>
              <p className="reveal mt-6 max-w-xl text-[1.05rem] leading-relaxed text-muted">{program.summary}</p>
              <div className="reveal mt-8 flex flex-wrap items-center gap-3">
                <ContactButton program={program.title} className="btn-gold inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold transition hover:brightness-105">
                  {cta}
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </ContactButton>
                {d.brochure && (
                  <a href={d.brochure} target="_blank" rel="noopener" className="inline-flex items-center gap-2.5 rounded-full border border-line px-5 py-3.5 text-sm font-medium transition hover:border-gold/50">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-accent" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19.5h14" /></svg>
                    Download brochure (PDF)
                  </a>
                )}
              </div>
            </div>

            <dl className="reveal glass gold-hairline grid grid-cols-2 overflow-hidden rounded-3xl">
              {d.stats.map((s, i) => (
                <div key={s.label} className={`p-6 ${i % 2 === 0 ? "border-r border-line" : ""} ${i < 2 ? "border-b border-line" : ""}`}>
                  <dd className="font-display text-[2.3rem] leading-none text-accent">{s.value}</dd>
                  <dt className="mt-2 text-xs tracking-[0.18em] text-muted uppercase">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-12 grid gap-3 md:grid-cols-3">
            {d.highlights.map((h) => (
              <div key={h.title} className="reveal flex items-center gap-4 rounded-2xl border border-line px-5 py-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/12 text-accent">
                  <Icon name={h.icon} />
                </span>
                <span>
                  <span className="block font-semibold">{h.title}</span>
                  <span className="block text-sm text-muted">{h.line}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className="section scroll-mt-32">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="reveal eyebrow mb-4">Curriculum</p>
          <h2 className="reveal h-section">
            What you&apos;ll <em className="text-gold-grad">master.</em>
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {d.modules.map((m, i) => (
              <article key={m.title} className="reveal glass group relative flex gap-5 rounded-3xl p-6 transition hover:border-gold/40" data-delay={(i % 2) * 0.06}>
                <div className="relative shrink-0">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[linear-gradient(140deg,#0e2a55,#081a38)] text-[#f6c452] shadow-[inset_0_0_0_1px_rgba(246,196,82,0.35)]">
                    <Icon name={m.icon} className="h-6 w-6" />
                  </span>
                  <span className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-gold text-[0.62rem] font-bold text-[#0b1e3f]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="text-[1.08rem] font-semibold">{m.title}</h3>
                  <ul className="mt-3 space-y-1.5 text-[0.92rem] text-muted">
                    {m.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="reveal mt-10 flex flex-wrap items-center gap-2.5">
            <span className="mr-2 text-xs font-semibold tracking-[0.25em] text-accent uppercase">Tools & tech</span>
            {d.tools.map((t) => (
              <span key={t} className="rounded-full border border-line px-4 py-1.5 text-sm">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      {d.journey ? (
      <section id="schedule" className="section scroll-mt-32 bg-bg-2">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="reveal eyebrow mb-4">Schedule</p>
          <h2 className="reveal h-section">
            Your <em className="text-gold-grad">{program.duration}</em> journey.
          </h2>
          <ol className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
            <span className="absolute top-5 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-gold/20 via-gold to-gold/20 md:block" aria-hidden />
            <span className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-gold via-gold/60 to-gold/10 md:hidden" aria-hidden />
            {d.journey!.map((j, i) => (
              <li key={j.title} className="reveal relative flex gap-5 md:flex-col md:items-center md:text-center" data-delay={i * 0.08}>
                <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0b1e3f] text-sm font-semibold text-[#f6c452] ring-4 ring-bg-2">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-xs font-semibold tracking-[0.22em] text-accent uppercase">{j.weeks}</span>
                  <span className="font-display mt-1 block text-2xl">{j.title}</span>
                  <span className="mt-1 block text-sm text-muted">{j.detail}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      ) : (
        <section className="bg-bg-2 py-12">
          <div className="reveal mx-auto flex max-w-7xl flex-col gap-5 px-6 md:flex-row md:items-center md:justify-between md:px-8">
            <div>
              <p className="eyebrow mb-2">{program.status === "soon" ? "Launching soon" : "Schedule & fees"}</p>
              <p className="font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-tight">
                {program.status === "soon" ? "Be first to hear when the next batch opens." : "Batch dates, duration and fees are shared on enquiry."}
              </p>
            </div>
            <ContactButton program={program.title} className="btn-gold inline-flex shrink-0 items-center gap-3 self-start rounded-full px-6 py-3.5 text-sm font-semibold transition hover:brightness-105 md:self-auto">
              {cta}
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </ContactButton>
          </div>
        </section>
      )}

      {/* Support */}
      <section id="support" className="section scroll-mt-32">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <p className="reveal eyebrow mb-4">Career support</p>
          <h2 className="reveal h-section">
            Interview readiness & <em className="text-gold-grad">placement support.</em>
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {d.support.map((s, i) => (
              <article key={s.title} className="reveal glass rounded-3xl p-7" data-delay={i * 0.06}>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/12 text-accent">
                  <Icon name={s.icon} />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <ul className="mt-3 space-y-2 text-[0.92rem] text-muted">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="reveal mt-10 rounded-3xl border border-line p-6 md:p-8">
            <p className="text-xs font-semibold tracking-[0.25em] text-accent uppercase">Every enrolment includes</p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {d.includes.map((x) => (
                <li key={x} className="inline-flex items-center gap-2 rounded-full bg-[#0b1e3f] px-4 py-2 text-sm text-white">
                  <span className="text-[#f6c452]">✦</span>
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-muted">{d.disclaimer}</p>
          </div>

          {siblings.length > 0 && (
            <div className="mt-16">
              <p className="reveal eyebrow mb-5">More in {track.title}</p>
              <div className="grid gap-4 md:grid-cols-3">
                {siblings.map((p) => (
                  <Link key={p.slug} href={`/programs/${p.slug}/`} className="reveal glass group flex flex-col rounded-3xl p-6 transition hover:border-gold/40">
                    <span className="text-[0.66rem] font-semibold tracking-wider text-muted uppercase">{statusLabel[p.status]}</span>
                    <span className="mt-2 text-[1.05rem] font-semibold">{p.title}</span>
                    <span className="mt-2 text-sm text-muted">{p.summary}</span>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-accent">
                      View details
                      <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
