import type { IconName } from "@/content/programs";

const paths: Record<IconName, React.ReactNode> = {
  cloud: <path d="M7 18.5h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.2 4.7 4.7 0 0 0 7 18.5z" />,
  terminal: (
    <>
      <rect x="2.5" y="4" width="19" height="16" rx="2" />
      <path d="M2.5 8.5h19M6.5 12.5l2.5 2-2.5 2M11.5 16.5h5" />
    </>
  ),
  signal: (
    <>
      <circle cx="12" cy="12" r="2.2" />
      <path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14" />
    </>
  ),
  chart: <path d="M4 20V10M9 20V5M14 20v-7M19 20V8M2.5 20.5h19" />,
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
    </>
  ),
  flow: (
    <>
      <rect x="2.5" y="3.5" width="6" height="5" rx="1" />
      <rect x="15.5" y="9.5" width="6" height="5" rx="1" />
      <rect x="2.5" y="15.5" width="6" height="5" rx="1" />
      <path d="M8.5 6h3.5v12H8.5M12 12h3.5" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" />
      <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  rocket: (
    <>
      <path d="M12 2.5c3.5 2.5 5 6 4.5 10.5l-2.5 3h-4l-2.5-3C7 8.5 8.5 5 12 2.5z" />
      <circle cx="12" cy="9" r="1.6" />
      <path d="M8 13l-3 3 3.5.5M16 13l3 3-3.5.5M10.5 19l1.5 2.5 1.5-2.5" />
    </>
  ),
  screen: (
    <>
      <rect x="2.5" y="4" width="19" height="12.5" rx="1.6" />
      <path d="M8 20.5h8M12 16.5v4" />
      <path d="M10.2 7.8v5l4.3-2.5z" fill="currentColor" />
    </>
  ),
  chat: (
    <>
      <path d="M4 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
      <path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2.5L16 18h-3" />
    </>
  ),
  briefcase: (
    <>
      <rect x="2.5" y="7" width="19" height="13" rx="1.8" />
      <path d="M8.5 7V5.2A1.7 1.7 0 0 1 10.2 3.5h3.6a1.7 1.7 0 0 1 1.7 1.7V7M2.5 12.5h19M10.5 12.5v2h3v-2" />
    </>
  ),
};

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  );
}
