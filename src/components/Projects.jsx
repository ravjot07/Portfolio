import SectionTitle from "./SectionTitle";
import { projects, openSource } from "../data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="border-b-4 border-brutal-ink py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionTitle eyebrow="03 · PROJECTS & OSS" title="Stuff I've built in the open." accent="brutal-green" />

        {/* Featured Project */}
        {projects.map((p) => (
          <article
            key={p.title}
            className={`bg-${p.color} border-4 border-brutal-ink shadow-brutal-lg p-6 sm:p-8 lg:p-10 mb-10 relative overflow-hidden`}
          >
            {/* Decorative AI element */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border-4 border-brutal-ink rounded-full opacity-30" />
            <div className="absolute top-6 right-6 bg-brutal-ink text-brutal-yellow px-3 py-1 font-mono text-xs font-bold border-3 border-brutal-ink">
              ★ FEATURED
            </div>

            <div className="grid lg:grid-cols-12 gap-8 relative">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="font-display font-extrabold text-4xl lg:text-5xl leading-none">
                  {p.title}
                </h3>
                <p className="text-lg leading-relaxed">{p.description}</p>
                <ul className="space-y-2">
                  {p.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="font-mono font-bold">→</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className={`bg-${p.accent} border-2 border-brutal-ink px-3 py-1 font-mono text-xs font-bold shadow-brutal-sm`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Mock terminal card */}
              <div className="lg:col-span-5">
                <div className="bg-brutal-ink text-brutal-green border-4 border-brutal-ink shadow-brutal p-4 font-mono text-xs sm:text-sm rotate-2">
                  <div className="flex gap-1.5 mb-3">
                    <span className="w-3 h-3 rounded-full bg-brutal-red border border-brutal-paper/30" />
                    <span className="w-3 h-3 rounded-full bg-brutal-yellow border border-brutal-paper/30" />
                    <span className="w-3 h-3 rounded-full bg-brutal-green border border-brutal-paper/30" />
                    <span className="ml-2 text-brutal-paper/60">traceguard ~ root</span>
                  </div>
                  <div className="space-y-1.5">
                    <p><span className="text-brutal-pink">$</span> traceguard scan --pid 1337</p>
                    <p className="text-brutal-paper/70">[INFO] Loading eBPF probe...</p>
                    <p className="text-brutal-paper/70">[INFO] Embedding syscalls via RAG</p>
                    <p className="text-brutal-yellow">[WARN] execve("/bin/sh") detected</p>
                    <p className="text-brutal-red">[ALERT] privilege escalation pattern</p>
                    <p>
                      <span className="text-brutal-pink">$</span>
                      <span className="animate-blink ml-1">▌</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* Open Source cards */}
        <div className="mb-6 flex items-center gap-3">
          <span className="bg-brutal-orange border-3 border-brutal-ink px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider shadow-brutal-sm">
            Open Source
          </span>
          <div className="h-1 flex-1 bg-brutal-ink" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {openSource.map((o) => (
            <div
              key={o.org}
              className={`bg-${o.color} border-4 border-brutal-ink shadow-brutal p-6 brutal-press`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider opacity-70">{o.org}</p>
                  <h4 className="font-display font-extrabold text-2xl">{o.project}</h4>
                </div>
                <span className="bg-brutal-ink text-brutal-paper px-3 py-1 font-mono text-[10px] font-bold border-3 border-brutal-ink">
                  {o.badge}
                </span>
              </div>
              <ul className="space-y-2">
                {o.highlights.map((h, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <span className="font-mono font-bold">▸</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
