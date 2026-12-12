"use client";

import { useState } from "react";
import { enquiryEmail, enquiryWhatsApp, programs } from "@/content/site";
import { Select } from "./Select";

const programOptions = [...programs.map((p) => ({ value: p.title, hint: p.status === "soon" ? "Soon" : undefined })), { value: "Not sure yet" }];
const experienceOptions = ["0–2 years", "3–5 years", "6–10 years", "10+ years"].map((value) => ({ value }));

const field =
  "w-full rounded-xl border border-line bg-[var(--card-solid)] px-4 py-3 text-[0.92rem] text-fg outline-none transition placeholder:text-muted/70 focus:border-gold/70 focus:ring-4 focus:ring-gold/10";

export function ContactForm({ program, compact = false }: { program?: string; compact?: boolean }) {
  const [sent, setSent] = useState(false);

  const message = (f: FormData) =>
    [
      "Hello ComeAchieve, I'd like to know more.",
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      f.get("email") ? `Email: ${f.get("email")}` : "",
      `Program: ${f.get("program")}`,
      f.get("experience") ? `Experience: ${f.get("experience")}` : "",
      f.get("note") ? `Note: ${f.get("note")}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const text = message(new FormData(e.currentTarget));
    window.open(`https://wa.me/${enquiryWhatsApp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  };

  const emailInstead = (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.form!;
    if (!form.reportValidity()) return;
    window.location.href = `mailto:${enquiryEmail}?subject=${encodeURIComponent("Program enquiry")}&body=${encodeURIComponent(message(new FormData(form)))}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-3 sm:grid-cols-2">
      <label className="sm:col-span-2">
        <span className="mb-1.5 block text-xs font-medium text-muted">Full name</span>
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label>
        <span className="mb-1.5 block text-xs font-medium text-muted">Phone</span>
        <input name="phone" required type="tel" autoComplete="tel" className={field} />
      </label>
      <label>
        <span className="mb-1.5 block text-xs font-medium text-muted">Email</span>
        <input name="email" type="email" autoComplete="email" className={field} />
      </label>
      <div>
        <span className="mb-1.5 block text-xs font-medium text-muted">Program</span>
<Select name="program" options={programOptions} defaultValue={program ?? programs[0].title} />
      </div>
      <div>
        <span className="mb-1.5 block text-xs font-medium text-muted">Experience</span>
<Select name="experience" options={experienceOptions} defaultValue="3–5 years" />
      </div>
      {!compact && (
        <label className="sm:col-span-2">
          <span className="mb-1.5 block text-xs font-medium text-muted">Anything we should know? (optional)</span>
          <textarea name="note" rows={3} className={`${field} resize-none`} />
        </label>
      )}
      <div className="mt-2 flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn-gold inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold transition hover:brightness-105">
          <WhatsAppIcon className="h-4 w-4" />
          Send on WhatsApp
        </button>
        <button type="button" onClick={emailInstead} className="text-sm font-medium text-muted underline-offset-4 transition hover:text-accent hover:underline">
          Email instead
        </button>
      </div>
      <p className="text-xs text-muted sm:col-span-2" aria-live="polite">
        {sent ? "Thanks. We'll get back to you within one working day." : "We reply within one working day."}
      </p>
    </form>
  );
}

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.2 21.8l4.9-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.8a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.2l-.5-.4Z" />
    </svg>
  );
}
