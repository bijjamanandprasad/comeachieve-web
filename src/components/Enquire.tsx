import { ContactChannels } from "./ContactChannels";
import { ContactForm } from "./ContactForm";

export function Enquire({ program }: { program?: string } = {}) {
  return (
    <section id="enquire" className="section relative px-3 md:px-6">
      {/* Always navy: a deliberate high-contrast moment in both themes */}
      <div className="dark relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#071530] text-fg">
        <div className="pointer-events-none absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(224,164,58,0.22),transparent_62%)]" />
        <div className="pointer-events-none absolute -right-32 -bottom-48 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(40,90,170,0.35),transparent_65%)]" />
        <div className="pointer-events-none absolute inset-0 rounded-[2rem] border border-[rgba(246,196,82,0.18)]" />

        <div className="relative grid gap-12 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:p-14">
          <div className="flex flex-col">
            <p className="reveal eyebrow mb-4">Talk to us</p>
            <h2 className="reveal h-section">
              Your next role starts with <em className="text-gold-grad">one conversation.</em>
            </h2>
            <p className="reveal mt-4 max-w-md text-muted">Tell us where you are and where you want to be. We&apos;ll suggest the right program.</p>
            <div className="reveal mt-8 lg:mt-auto lg:pt-10">
              <ContactChannels />
            </div>
          </div>
          <div className="reveal rounded-3xl border border-line bg-white/[0.03] p-5 backdrop-blur-sm sm:p-8">
            <h3 className="font-display text-2xl">Request a callback</h3>
            <p className="mt-1 mb-6 text-sm text-muted">Takes under a minute.</p>
            <ContactForm program={program} />
          </div>
        </div>
      </div>
    </section>
  );
}
