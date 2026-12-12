"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Option = { value: string; hint?: string };

/** Accessible custom dropdown. Submits its value through a hidden input, so it works inside any <form>. */
export function Select({ name, options, defaultValue, className = "" }: { name: string; options: Option[]; defaultValue?: string; className?: string }) {
  const [value, setValue] = useState(defaultValue ?? options[0]?.value ?? "");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => setValue(defaultValue ?? options[0]?.value ?? ""), [defaultValue, options]);

  useEffect(() => {
    if (!open) return;
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, options, value]);

  const choose = (v: string) => {
    setValue(v);
    setOpen(false);
    root.current?.querySelector("button")?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) e.preventDefault();
    if (!open && ["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) return setOpen(true);
    if (!open) return;
    if (e.key === "ArrowDown") setActive((a) => Math.min(options.length - 1, a + 1));
    if (e.key === "ArrowUp") setActive((a) => Math.max(0, a - 1));
    if (e.key === "Enter" || e.key === " ") choose(options[active].value);
    if (e.key === "Escape") {
      e.stopPropagation();
      setOpen(false);
    }
    if (e.key === "Tab") setOpen(false);
  };

  return (
    <div ref={root} className={`relative ${className}`} onKeyDown={onKey}>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border bg-[var(--card-solid)] px-4 py-3 text-left text-[0.92rem] text-fg transition ${
          open ? "border-gold/70 ring-4 ring-gold/10" : "border-line hover:border-gold/40"
        }`}
      >
        <span className="truncate">{value}</span>
        <svg viewBox="0 0 24 24" className={`h-4 w-4 shrink-0 text-muted transition-transform duration-300 ${open ? "rotate-180 text-accent" : ""}`} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={`${id}-list`}
            role="listbox"
            data-lenis-prevent
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute inset-x-0 top-[calc(100%+6px)] z-30 max-h-64 origin-top overflow-auto rounded-xl border border-line bg-[var(--card-solid)] p-1.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.35)]"
          >
            {options.map((o, i) => {
              const selected = o.value === value;
              return (
                <li
                  key={o.value}
                  role="option"
                  aria-selected={selected}
                  onPointerEnter={() => setActive(i)}
                  onClick={() => choose(o.value)}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-[0.9rem] transition-colors ${
                    i === active ? "bg-gold/10 text-fg" : "text-fg/80"
                  }`}
                >
                  <span>
                    {o.value}
                    {o.hint && <span className="ml-2 rounded-full border border-line px-2 py-0.5 text-[0.62rem] tracking-wide text-muted uppercase">{o.hint}</span>}
                  </span>
                  {selected && (
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2.4">
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
