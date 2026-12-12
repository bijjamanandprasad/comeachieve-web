import { contacts, enquiryEmail, enquiryWhatsApp } from "@/content/site";
import { WhatsAppIcon } from "./ContactForm";

export function ContactChannels() {
  const tiles = [
    { label: "WhatsApp", value: "Chat with us", href: `https://wa.me/${enquiryWhatsApp}`, icon: <WhatsAppIcon className="h-5 w-5" /> },
    {
      label: "Call",
      value: contacts[0].phone,
      href: `tel:${contacts[0].tel}`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M5 3h3l1.5 4-2 1.3a10 10 0 0 0 5.2 5.2L14 11.5l4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 3 5a2 2 0 0 1 2-2z" />
        </svg>
      ),
    },
    {
      label: "Email",
      value: enquiryEmail,
      href: `mailto:${enquiryEmail}`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
        </svg>
      ),
    },
  ];
  return (
    <div className="grid gap-2.5">
      {tiles.map((t) => (
        <a
          key={t.label}
          href={t.href}
          target={t.href.startsWith("http") ? "_blank" : undefined}
          rel="noopener"
          className="group flex items-center gap-4 rounded-2xl border border-line px-4 py-3.5 transition hover:border-gold/50 hover:bg-gold/5"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold/12 text-accent">{t.icon}</span>
          <span className="min-w-0">
            <span className="block text-xs text-muted">{t.label}</span>
            <span className="block truncate text-sm font-medium">{t.value}</span>
          </span>
          <svg viewBox="0 0 24 24" className="ml-auto h-4 w-4 text-muted transition group-hover:translate-x-1 group-hover:text-accent" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      ))}
    </div>
  );
}
