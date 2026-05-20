const items = [
  "✦ PYTHON",
  "▲ GO",
  "● TYPESCRIPT",
  "◆ FASTAPI",
  "✦ DOCKER",
  "▲ KUBERNETES",
  "● POSTGRESQL",
  "◆ REDIS",
  "✦ LLMs + RAG",
  "▲ eBPF",
  "● LINUX",
  "◆ GIT",
];

export default function Marquee() {
  return (
    <div className="bg-brutal-ink text-brutal-yellow border-y-4 border-brutal-ink overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee py-4 font-display font-bold text-2xl">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="mx-8 inline-flex items-center">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
