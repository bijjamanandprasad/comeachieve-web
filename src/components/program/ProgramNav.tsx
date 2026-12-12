"use client";

import { useEffect, useState } from "react";
import { useContact } from "../ContactContext";

const allLinks = [
  { id: "curriculum", label: "Curriculum" },
  { id: "schedule", label: "Schedule" },
  { id: "support", label: "Career support" },
];

/** In-page tabs, rendered as a second row inside the main navbar. */
export function ProgramNav({ schedule = true }: { schedule?: boolean }) {
  const links = schedule ? allLinks : allLinks.filter((l) => l.id !== "schedule");
  const [active, setActive] = useState("");
  const { openContact } = useContact();
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [schedule]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="-mx-3 flex items-center gap-1 overflow-x-auto [scrollbar-width:none]">
        {links.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            className={`relative shrink-0 px-3 pt-1 pb-3 text-[0.82rem] font-medium transition ${active === l.id ? "text-fg" : "text-muted hover:text-fg"}`}
          >
            {l.label}
            {active === l.id && <span className="absolute right-3 bottom-1.5 left-3 h-px rounded-full bg-gold" />}
          </a>
        ))}
        <button onClick={() => openContact()} className="ml-auto hidden shrink-0 px-3 pt-1 pb-3 text-[0.82rem] font-semibold text-accent sm:block">
          Enquire →
        </button>
    </div>
  );
}
