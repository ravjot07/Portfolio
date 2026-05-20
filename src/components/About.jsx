import SectionTitle from "./SectionTitle";

const facts = [
  { k: "Currently", v: "SWE Intern @ Capillary Technologies, Bengaluru", color: "brutal-yellow" },
  { k: "Education", v: "B.Tech CSE, IIIT Gwalior · Class of 2026", color: "brutal-pink" },
  { k: "Focus", v: "LLM systems, RAG, eBPF observability, system design", color: "brutal-blue" },
  { k: "Hacking on", v: "TraceGuard AI — eBPF + RAG security CLI", color: "brutal-green" },
];

export default function About() {
  return (
    <section id="about" className="border-b-4 border-brutal-ink py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionTitle eyebrow="01 · ABOUT" title="Engineer by trade, builder by instinct." accent="brutal-pink" />

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Left: paragraph card */}
          <div className="lg:col-span-3 bg-brutal-paper border-4 border-brutal-ink shadow-brutal p-6 lg:p-8">
            <p className="text-lg leading-relaxed mb-4">
              I'm a final-year CS undergrad at <b>IIIT Gwalior</b> who likes problems where the answer
              isn't in the docs. Most of my work sits at the seam between <b>AI systems</b> and
              <b> infrastructure</b> — building copilots that read your database, eBPF probes that
              actually catch the bad guy, and pipelines that don't fall over at 3 AM.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              At <b>Capillary</b>, I ship LLM copilots in production — embeddings, vector retrieval,
              SQL generation, structured JSON outputs, the works. As an <b>LFX mentee at CNCF</b>, I
              shipped e2e tests across Kmesh modules running on Istio + Kubernetes.
            </p>
              <p className="text-lg leading-relaxed">
              When I'm not coding I'm grinding DSA (LeetCode Knight @ 1905), leading design at
              college fests, or contributing to Sugar Labs and Veraison.
            </p>
          </div>

          {/* Right: quick-facts grid */}
          <div className="lg:col-span-2 grid gap-4">
            {facts.map((f) => (
              <div
                key={f.k}
                className={`bg-${f.color} border-4 border-brutal-ink shadow-brutal-sm p-4 brutal-press`}
              >
                <div className="font-mono text-xs uppercase tracking-wider font-bold opacity-70 mb-1">
                  {f.k}
                </div>
                <div className="font-display font-bold text-lg leading-snug">{f.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
