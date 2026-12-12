"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { nav } from "@/content/site";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { useContact } from "./ContactContext";

export function Header({ sub }: { sub?: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [showSub, setShowSub] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [hover, setHover] = useState<string | null>(null);
  const { openContact } = useContact();
  const home = usePathname() === "/";
  const to = (h: string) => (home ? h : `/${h}`);

  // Always visible; gains a frosted background once the page scrolls
  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setShowSub(y > window.innerHeight * 0.55);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Track which section is on screen
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const highlight = hover ?? active;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open ? "border-line bg-bg/80 backdrop-blur-xl backdrop-saturate-150" : "border-transparent bg-transparent"
        }`}
      >
        <div className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-[padding] duration-500 md:px-8 ${scrolled ? "py-3" : "py-5"}`}>
          <a href={home ? "#top" : "/"} aria-label="ComeAchieve home" className="shrink-0">
            <Logo className={`transition-all duration-500 ${scrolled ? "h-6 md:h-7" : "h-7 md:h-8"}`} />
          </a>

          <nav className="hidden items-center lg:flex" aria-label="Main" onMouseLeave={() => setHover(null)}>
            {nav.map((n) => (
              <a
                key={n.href}
                href={to(n.href)}
                onMouseEnter={() => setHover(n.href)}
                className={`relative px-4 py-2 text-[0.82rem] font-medium transition-colors ${highlight === n.href ? "text-fg" : "text-fg/65"}`}
              >
                <span className="relative">{n.label}</span>
                {highlight === n.href && (
                  <motion.span layoutId="nav-line" className="absolute right-4 -bottom-0.5 left-4 h-px bg-gold" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => openContact()}
              className="btn-gold hidden items-center gap-2 rounded-xl px-4 py-2.5 text-[0.8rem] font-semibold transition hover:brightness-105 sm:inline-flex"
            >
              Talk to us
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            <button
              className="grid h-10 w-10 place-items-center lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 h-px w-4 bg-fg transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-px w-4 bg-fg transition ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-px w-4 bg-fg transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
        {sub && (
          <div
            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${showSub ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            aria-hidden={!showSub}
          >
            <div className="overflow-hidden">
              <div className="mx-auto max-w-7xl px-6 md:px-8">{sub}</div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile menu sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-bg/95 px-6 pt-28 pb-10 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {nav.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={to(n.href)}
                  onClick={() => setOpen(false)}
                  className="font-display flex items-baseline justify-between border-b border-line py-4 text-3xl"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  {n.label}
                  <span className="text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                </motion.a>
              ))}
            </nav>
            <button
              onClick={() => {
                setOpen(false);
                openContact();
              }}
              className="btn-gold mt-auto rounded-2xl py-4 text-sm font-semibold"
            >
              Talk to us
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
