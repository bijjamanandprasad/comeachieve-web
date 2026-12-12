import { approach } from "@/content/site";
import { SectionHead } from "./SectionHead";
import { Tilt } from "./Tilt";

const icons = [
  <path key="0" d="M3 6.5h12v9H3zM15 10l6-3.5v11L15 14" />,
  <path key="1" d="M12 3v9l5 3M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
  <path key="2" d="M7 18.5h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.2 4.7 4.7 0 0 0 7 18.5z" />,
  <path key="3" d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0" />,
  <path key="4" d="M12 3 3 8l9 5 9-5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
];

export function Approach() {
  return (
    <section id="approach" className="section relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <SectionHead eyebrow="How we teach" title="Hybrid by design." accent="Built around your job." />

        <div className="mt-12 grid auto-rows-[minmax(11rem,auto)] gap-5 md:grid-cols-2 lg:grid-cols-4">
          {approach.map((a, i) => (
            <Tilt key={a.title} className={`reveal ${a.size === "lg" ? "md:col-span-2 lg:row-span-2" : ""}`} max={a.size === "lg" ? 4 : 8}>
              <div className={`glass relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 ${a.size === "lg" ? "md:p-10" : ""}`}>
                {a.size === "lg" && (
                  <div className="hidden md:block">
                    <div className="pointer-events-none absolute -top-20 -right-20 h-80 w-80 rounded-full border border-gold/25" />
                    <div className="pointer-events-none absolute -top-6 -right-6 h-52 w-52 rounded-full border border-gold/35" />
                    <div className="pointer-events-none absolute top-12 right-12 h-24 w-24 rounded-full bg-[radial-gradient(circle,var(--gold-light),var(--gold-dark))] opacity-90 shadow-[0_0_80px_var(--glow)]" />
                  </div>
                )}
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line text-accent">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {icons[i]}
                  </svg>
                </span>
                <h3 className={`font-display mt-auto pt-8 leading-tight ${a.size === "lg" ? "text-[clamp(1.9rem,3vw,2.7rem)]" : "text-xl"}`}>{a.title}</h3>
                <p className={`mt-3 text-muted ${a.size === "lg" ? "max-w-xs text-lg" : ""}`}>{a.line}</p>
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
