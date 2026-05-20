import SectionTitle from "./SectionTitle";
import { skills } from "../data/portfolio";

const groupColors = {
  Languages: "brutal-yellow",
  Backend: "brutal-pink",
  "AI / ML": "brutal-purple",
  "Cloud & DevOps": "brutal-blue",
  Databases: "brutal-green",
  Tools: "brutal-orange",
};

const rotations = ["rotate-[-1deg]", "rotate-[1deg]", "rotate-[-0.5deg]", "rotate-[0.7deg]", "rotate-[-1.2deg]", "rotate-[0.4deg]"];

export default function Skills() {
  return (
    <section id="skills" className="border-b-4 border-brutal-ink py-16 lg:py-24 bg-brutal-mint/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionTitle eyebrow="04 · STACK" title="The tools I actually use." accent="brutal-purple" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([group, items], i) => (
            <div
              key={group}
              className={`bg-brutal-paper border-4 border-brutal-ink shadow-brutal p-5 ${rotations[i % rotations.length]} brutal-press`}
            >
              <div className={`bg-${groupColors[group]} border-3 border-brutal-ink inline-block px-3 py-1 font-display font-bold mb-4 shadow-brutal-sm`}>
                {group}
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <span
                    key={s}
                    className="border-2 border-brutal-ink bg-brutal-bg px-2.5 py-1 font-mono text-xs font-bold"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
