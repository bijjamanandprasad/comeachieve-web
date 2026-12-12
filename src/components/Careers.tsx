import { careerNote, careers } from "@/content/site";
import { SectionHead } from "./SectionHead";

const icons = [
  <path key="0" d="M4 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2.5L16 18h-3" />,
  <path key="1" d="M2.5 3.5h6v5h-6zM15.5 9.5h6v5h-6zM2.5 15.5h6v5h-6zM8.5 6h3.5v12H8.5M12 12h3.5" />,
  <path key="2" d="M6 3h9l4 4v14H6zM14.5 3v4.5H19M9 12h7M9 16h5" />,
  <path key="3" d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-5 8a5 5 0 0 1 10 0M16 11l2 2 4-4" />,
];

export function Careers() {
  return (
    <section id="careers" className="section relative mx-auto grid max-w-7xl gap-12 px-6 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
      <div>
        <SectionHead eyebrow="Career support" title="Interview-ready," accent="not just certified." line="Practice the rounds that decide senior offers." />
        <p className="reveal mt-8 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          {careerNote}
        </p>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {careers.map((c, i) => (
          <li
            key={c.title}
            className="reveal glass group relative overflow-hidden rounded-3xl p-6 transition-colors duration-300 hover:border-gold/45"
            data-delay={i * 0.06}
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="flex items-center justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/12 text-accent">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {icons[i % icons.length]}
                </svg>
              </span>
              <span className="font-display text-lg text-muted/60 italic">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mt-5 text-lg font-semibold">{c.title}</h3>
            <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">{c.line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
