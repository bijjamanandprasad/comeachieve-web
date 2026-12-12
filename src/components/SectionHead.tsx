export function SectionHead({ eyebrow, title, accent, line, center = false }: { eyebrow: string; title: string; accent?: string; line?: string; center?: boolean }) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="reveal eyebrow mb-4">{eyebrow}</p>
      <h2 className="reveal h-section" data-delay="0.05">
        {title} {accent && <em className="text-gold-grad">{accent}</em>}
      </h2>
      {line && (
        <p className={`reveal mt-4 max-w-lg leading-relaxed text-muted ${center ? "mx-auto" : ""}`} data-delay="0.1">
          {line}
        </p>
      )}
    </div>
  );
}
