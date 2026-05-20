export default function SectionTitle({ eyebrow, title, accent = "brutal-yellow" }) {
  return (
    <div className="mb-10 lg:mb-14">
      <div className="flex items-center gap-3 mb-4">
        <span className={`bg-${accent} border-3 border-brutal-ink px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider shadow-brutal-sm`}>
          {eyebrow}
        </span>
        <div className="h-1 flex-1 bg-brutal-ink" />
      </div>
      <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.0]">
        {title}
      </h2>
    </div>
  );
}
