import { tools } from "@/content/site";

export function ToolRibbon() {
  const items = [...tools, ...tools];
  return (
    <section aria-label="Tools you will use" className="relative border-y border-line py-7">
      <div className="marquee overflow-hidden">
        <div className="marquee-track flex w-max items-center gap-12 pr-12">
          {items.map((t, i) => (
            <span key={i} className="flex items-center gap-12 text-[clamp(1.1rem,2vw,1.5rem)] font-medium whitespace-nowrap text-fg/70">
              {t}
              <span className="text-[0.7rem] text-gold" aria-hidden>
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
