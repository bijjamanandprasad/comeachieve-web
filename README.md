# ComeAchieve website

Premium landing page for ComeAchieve. Built with Next.js so the e-learning platform from the PRD can grow inside the same app later.

## Requirements

Node.js 22 (see `.nvmrc`; run `nvm use` if you use nvm).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

## Publish it

```bash
npm run build      # writes a static site to ./out
```

Upload the contents of `out/` to any static host (Hostinger, Netlify, Vercel, S3). No server is needed for this version.

## Edit content

Programs live in `src/content/programs.ts`. Each program with `status: "open"` and a `detail` block gets its own page at `/programs/<slug>/` automatically (curriculum, schedule, career support, brochure download). To launch a new program, copy the GCP entry, change the content, and drop its brochure PDF in `public/brochures/`.

Other text lives in `src/content/site.ts`: courses, journey steps, team, testimonials, contacts and the WhatsApp number the enquiry form uses. Add a course by adding an entry to `programs`.

Testimonials: while the `testimonials` list is empty, the Stories section shows the outcomes message. Add real student quotes (with permission) to switch it to quote cards. Team photos are in `public/team/`.

## Structure

- `src/app/` page layout, global styles and theme tokens (`globals.css`)
- `src/components/` one file per section: Hero, Journey, Programs, Approach, Careers, Film, Testimonials, Team, Enquire, Footer
- `src/components/ContactDrawer.tsx` the Talk to us slide-over panel (opened from the navbar and program cards)
- `src/components/HeroScene.tsx` the 3D gold CA mark, extruded from `public/brand/ca-mark.svg`
- `public/brand/` logos, `public/video/` brand film and posters

## Tech

Next.js 16, React 19, TypeScript, Tailwind CSS 4, React Three Fiber + drei (3D), GSAP ScrollTrigger + Lenis (scroll and parallax), Motion (tilt and magnetic buttons), next-themes (dark and light).

Dark theme (Midnight & Gold) is the default; light theme is pure white with navy type. Animations are reduced automatically for visitors who turn on "reduce motion".

## Git

This folder is the repository root. Build output (`.next/`, `out/`), `node_modules/`, environment files and OS files are ignored (see `.gitignore`).

```bash
git remote add origin <your-repo-url>
git push -u origin main
```
