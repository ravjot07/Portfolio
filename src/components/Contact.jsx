import SectionTitle from "./SectionTitle";
import { profile } from "../data/portfolio";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, color: "brutal-yellow", icon: "✉" },
  { label: "GitHub", value: "@ravjot07", href: profile.links.github, color: "brutal-pink", icon: "⌥" },
  { label: "LinkedIn", value: "ravjot-singh", href: profile.links.linkedin, color: "brutal-blue", icon: "in" },
  { label: "LeetCode", value: "Knight 1905", href: profile.links.leetcode, color: "brutal-green", icon: "{}" },
  { label: "Codeforces", value: "Specialist 1479", href: profile.links.codeforces, color: "brutal-orange", icon: "⚔" },
];

export default function Contact() {
  return (
    <section id="contact" className="border-b-4 border-brutal-ink py-16 lg:py-24 bg-brutal-yellow/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionTitle eyebrow="06 · CONTACT" title="Let's build something." accent="brutal-red" />

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left: big CTA card */}
          <div className="lg:col-span-7 bg-brutal-ink text-brutal-paper border-4 border-brutal-ink shadow-brutal-lg p-8 lg:p-10 relative overflow-hidden">
            {/* Decorative grid */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
            </div>

            <div className="relative">
              <p className="font-mono text-brutal-green text-sm mb-3">// open to opportunities</p>
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-[1.05] mb-5">
                Got an idea worth shipping?
                <br />
                <span className="text-brutal-yellow">Let's talk.</span>
              </h3>
              <p className="text-brutal-paper/80 text-lg mb-7 max-w-md">
                I'm finishing up at IIIT Gwalior in May 2026 and looking for full-time roles in AI engineering, backend, or infrastructure.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="bg-brutal-yellow text-brutal-ink px-6 py-3 font-display font-bold border-3 border-brutal-paper shadow-brutal-white brutal-press"
                >
                  EMAIL ME →
                </a>
                <a
                  href={profile.links.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-transparent text-brutal-paper px-6 py-3 font-display font-bold border-3 border-brutal-paper brutal-press"
                >
                  RESUME ↗
                </a>
              </div>
            </div>
          </div>

          {/* Right: channel cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className={`bg-${c.color} border-4 border-brutal-ink shadow-brutal-sm p-4 brutal-press flex items-center gap-3`}
              >
                <div className="w-10 h-10 bg-brutal-ink text-brutal-paper border-2 border-brutal-ink font-mono font-bold flex items-center justify-center shrink-0">
                  {c.icon}
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider opacity-70">{c.label}</p>
                  <p className="font-display font-bold truncate">{c.value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
