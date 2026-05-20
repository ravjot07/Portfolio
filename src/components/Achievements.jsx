import SectionTitle from "./SectionTitle";
import { achievements } from "../data/portfolio";

const rots = [
  "rotate-[-2deg]",
  "rotate-[1deg]",
  "rotate-[-1deg]",
  "rotate-[2deg]",
  "rotate-[-1.5deg]",
  "rotate-[1.5deg]",
];

function LogoBox({ logo }) {
  if (logo.kind === "img") {
    return (
      <div
        className={`shrink-0 w-16 h-16 bg-${logo.bg} border-3 border-brutal-ink shadow-brutal-sm flex items-center justify-center p-2.5`}
      >
        <img
          src={logo.src}
          alt={logo.alt}
          loading="lazy"
          className="w-full h-full object-contain"
          onError={(e) => {
            const fallback = (logo.alt || "·")
              .split(/\s+/)
              .map((w) => w[0])
              .join("")
              .slice(0, 3)
              .toUpperCase();
            e.target.replaceWith(
              Object.assign(document.createElement("span"), {
                className: "font-display font-extrabold text-lg",
                textContent: fallback,
              }),
            );
          }}
        />
      </div>
    );
  }

  // text wordmark
  const textColor = logo.textColor ? `text-${logo.textColor}` : "text-brutal-ink";
  return (
    <div
      className={`shrink-0 w-16 h-16 bg-${logo.bg} border-3 border-brutal-ink shadow-brutal-sm flex items-center justify-center px-1`}
    >
      <span className={`font-display font-extrabold text-[11px] leading-none tracking-tight text-center break-words ${textColor}`}>
        {logo.text}
      </span>
    </div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="border-b-4 border-brutal-ink py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionTitle eyebrow="05 · WINS" title="A few things I'm proud of." accent="brutal-orange" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((a, i) => (
            <div
              key={a.title}
              className={`bg-${a.color} border-4 border-brutal-ink shadow-brutal p-5 flex gap-4 items-start ${rots[i % rots.length]} brutal-press`}
            >
              <LogoBox logo={a.logo} />
              <p className="font-display font-bold text-base leading-snug">{a.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
