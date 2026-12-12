"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useContact } from "./ContactContext";
import { ContactForm } from "./ContactForm";
import { ContactChannels } from "./ContactChannels";

type LenisLike = { stop: () => void; start: () => void };

export function ContactDrawer() {
  const { open, close, program } = useContact();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      setTimeout(() => panel.current?.querySelector<HTMLButtonElement>("button[aria-label=Close]")?.focus({ preventScroll: true }), 350);
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Talk to us">
          <motion.div
            className="absolute inset-0 bg-[#030a18]/55 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.div
            ref={panel}
            className="absolute inset-y-0 right-0 flex w-full flex-col border-l border-line bg-bg shadow-[-30px_0_80px_-20px_rgba(0,0,0,0.35)] sm:w-[460px]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
          >
            {/* Fixed head */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-6 pt-6 pb-5 sm:px-8">
              <div>
                <span className="eyebrow">Talk to us</span>
                <h2 className="font-display mt-3 text-[1.75rem] leading-tight">
                  Let&apos;s plan your <em className="text-gold-grad">next step.</em>
                </h2>
                <p className="mt-1.5 text-sm text-muted">A short call to match you with the right program.</p>
              </div>
              <button onClick={close} aria-label="Close" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition hover:border-gold/50">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            {/* Scrolling body */}
            <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8">
              <ContactChannels />
              <div className="my-6 flex items-center gap-4 text-xs text-muted">
                <span className="h-px flex-1 bg-line" />
                or request a callback
                <span className="h-px flex-1 bg-line" />
              </div>
              <ContactForm program={program} compact />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
