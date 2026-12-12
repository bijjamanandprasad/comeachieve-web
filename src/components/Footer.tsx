/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { careerNote, contacts, programs, site, tracks } from "@/content/site";

export function Footer() {
  return (
    <footer className="dark relative overflow-hidden bg-[#050d1f] text-fg">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e0a43a]/70 to-transparent" />
      <div className="pointer-events-none absolute top-0 left-1/2 h-40 w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(224,164,58,0.18),transparent_70%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pt-16 pb-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-8 md:pt-20">
        <div>
          <img src="/brand/stacked-dark.webp" alt="ComeAchieve, From Skills to Success." width={750} height={484} className="h-auto w-44" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">{site.description}</p>
        </div>

        <div>
          <h3 className="eyebrow mb-5">Programs</h3>
          <ul className="space-y-3 text-sm">
            {programs.filter((p) => p.status === "open").map((p) => (
              <li key={p.slug}>
                <Link href={`/programs/${p.slug}/`} className="flex items-center gap-2 text-fg/85 transition hover:text-accent">
                  {p.title}
                  <span className="rounded-full border border-gold/40 px-2 py-0.5 text-[0.6rem] tracking-wide text-accent uppercase">Enrolling</span>
                </Link>
              </li>
            ))}
            {tracks.filter((t) => t.id !== "data").map((t) => (
              <li key={t.id}>
                <Link href="/#programs" className="text-fg/85 transition hover:text-accent">{t.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-5">Contact</h3>
          <ul className="space-y-5 text-sm">
            {contacts.map((c) => (
              <li key={c.email}>
                <div className="font-medium text-fg/90">{c.name}</div>
                <a href={`tel:${c.tel}`} className="mt-1 block text-muted transition hover:text-accent">
                  {c.phone}
                </a>
                <a href={`mailto:${c.email}`} className="block text-muted transition hover:text-accent">
                  {c.email}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between md:px-8">
          <span>© {new Date().getFullYear()} ComeAchieve. All rights reserved.</span>
          <span>{careerNote}</span>
        </div>
      </div>
    </footer>
  );
}
