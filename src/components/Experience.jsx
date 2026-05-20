import SectionTitle from "./SectionTitle";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="border-b-4 border-brutal-ink py-16 lg:py-24 bg-brutal-cream/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionTitle eyebrow="02 · EXPERIENCE" title="Where I've shipped." accent="brutal-blue" />

        <div className="space-y-8">
          {experience.map((job, i) => (
            <article
              key={job.company}
              className={`bg-${job.color} border-4 border-brutal-ink shadow-brutal p-5 sm:p-7 lg:p-8 brutal-press`}
            >
              <div className="grid lg:grid-cols-12 gap-5 lg:gap-7">
                {/* Logo + meta */}
                <div className="lg:col-span-3 flex lg:flex-col gap-4 items-start">
                  <div
                    className={`shrink-0 w-20 h-20 bg-${job.logoBg} border-4 border-brutal-ink shadow-brutal-sm flex items-center justify-center p-2.5 rotate-[-4deg]`}
                  >
                    {typeof job.logo === "string" ? (
                      <span className="font-display font-extrabold text-3xl">{job.logo}</span>
                    ) : (
                      <img
                        src={job.logo.src}
                        alt={job.logo.alt}
                        loading="lazy"
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          e.target.replaceWith(
                            Object.assign(document.createElement("span"), {
                              className: "font-display font-extrabold text-3xl",
                              textContent: job.logo.fallback,
                            }),
                          );
                        }}
                      />
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="bg-brutal-ink text-brutal-paper inline-block px-3 py-1 font-mono text-xs font-bold">
                      {job.period}
                    </div>
                    <div className="font-mono text-xs uppercase tracking-wider opacity-80">
                      📍 {job.location}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-9 space-y-4">
                  <div>
                    <div className="font-mono text-sm uppercase tracking-wider opacity-70 mb-1">
                      {String(i + 1).padStart(2, "0")} / {String(experience.length).padStart(2, "0")}
                    </div>
                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
                      {job.role}
                    </h3>
                    <p className="font-display font-bold text-lg mt-1">{job.company}</p>
                  </div>

                  <ul className="space-y-2.5">
                    {job.highlights.map((h, idx) => (
                      <li key={idx} className="flex gap-3 leading-relaxed">
                        <span className="shrink-0 mt-2 w-2 h-2 bg-brutal-ink" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {job.tags.map((t) => (
                      <span
                        key={t}
                        className="bg-brutal-paper border-2 border-brutal-ink px-3 py-1 font-mono text-xs font-bold shadow-brutal-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
