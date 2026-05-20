import { profile, stats } from "../data/portfolio";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b-4 border-brutal-ink">
      {/* Floating sticker decorations */}
      <div className="hidden lg:block absolute top-12 right-10 w-20 h-20 bg-brutal-blue border-4 border-brutal-ink shadow-brutal rotate-12 animate-float" />
      <div className="hidden lg:block absolute bottom-16 left-10 w-16 h-16 bg-brutal-pink border-4 border-brutal-ink rounded-full shadow-brutal-sm -rotate-6" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-20 grid lg:grid-cols-12 gap-8 items-center">
        {/* LEFT — Text */}
        <div className="lg:col-span-7 space-y-6">
          {/* Status pill */}
          <div className="inline-flex items-center gap-2 bg-brutal-green border-3 border-brutal-ink px-4 py-1.5 shadow-brutal-sm font-mono text-sm font-bold">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brutal-ink opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brutal-ink" />
            </span>
            CURRENTLY · CODING FROM BENGALURU
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95]">
            Hey, I'm{" "}
            <span className="inline-block bg-brutal-yellow border-4 border-brutal-ink px-3 -rotate-2 shadow-brutal">
              Ravjot
            </span>
            .
            <br />
            I build{" "}
            <span className="relative inline-block">
              <span className="relative z-10">AI</span>
              <span className="absolute inset-x-0 bottom-1 h-4 bg-brutal-pink -z-0 -rotate-1" />
            </span>{" "}
            that ships.
          </h1>

          <p className="text-lg sm:text-xl leading-relaxed max-w-2xl text-brutal-ink/80">
            SDE Intern @ <b className="text-brutal-ink">Capillary Technologies</b> · LFX Mentee @ <b className="text-brutal-ink">CNCF</b> · CS @ <b className="text-brutal-ink">IIIT Gwalior</b>. Open-source contributor and competitive programmer with 600+ DSA problems solved, LeetCode Knight (1905) and Codeforces Specialist (1479), building scalable AI systems and developer tools.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#experience"
              className="bg-brutal-ink text-brutal-paper px-6 py-3 font-display font-bold border-3 border-brutal-ink shadow-brutal brutal-press"
            >
              SEE MY WORK →
            </a>
            <a
              href="#contact"
              className="bg-brutal-paper px-6 py-3 font-display font-bold border-3 border-brutal-ink shadow-brutal brutal-press"
            >
              GET IN TOUCH
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="bg-brutal-pink px-6 py-3 font-display font-bold border-3 border-brutal-ink shadow-brutal brutal-press"
            >
              GITHUB ↗
            </a>
          </div>
        </div>

        {/* RIGHT — Profile card */}
        <div className="lg:col-span-5 relative">
          {/* AI Terminal floating sticker */}
          <div className="absolute -top-4 -left-2 z-20 bg-brutal-ink text-brutal-green px-3 py-2 border-3 border-brutal-ink shadow-brutal-sm font-mono text-xs rotate-[-4deg] hidden sm:block">
            <span className="text-brutal-pink">$</span> Know me 
            <span className="animate-blink">▌</span>
          </div>

          {/* Token / embedding sticker */}
          <div className="absolute -bottom-4 -right-2 z-20 bg-brutal-yellow px-3 py-2 border-3 border-brutal-ink shadow-brutal-sm font-mono text-xs rotate-[6deg] hidden sm:block">
            <span className="font-bold">[0.72, -0.31, 0.89, ...]</span>
          </div>

          {/* Main profile card */}
          <div className="relative bg-brutal-paper border-4 border-brutal-ink shadow-brutal-xl p-3 rotate-[-2deg]">
            <div className="aspect-[4/5] overflow-hidden border-3 border-brutal-ink bg-brutal-blue relative">
              <img
                src="/profile.jpg"
                alt={profile.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              {/* Fallback initials if image missing */}
              <div
                className="absolute inset-0 hidden items-center justify-center bg-gradient-to-br from-brutal-pink via-brutal-yellow to-brutal-blue"
                style={{ display: "none" }}
              >
                <span className="font-display font-extrabold text-9xl text-brutal-ink">RS</span>
              </div>
            </div>
            <div className="pt-3 pb-1 px-1 flex items-center justify-between">
              <div>
                <p className="font-display font-bold text-lg leading-tight">{profile.name}</p>
                <p className="font-mono text-xs text-brutal-ink/70">IIIT Gwalior · CSE '26</p>
              </div>
              <div className="bg-brutal-pink border-2 border-brutal-ink px-2 py-1 font-mono text-[10px] font-bold rotate-3">
                v4.7
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="border-t-4 border-brutal-ink bg-brutal-ink">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x-0 md:divide-x-4 divide-brutal-ink">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`bg-${s.color} p-5 border-b-4 md:border-b-0 ${i % 2 === 0 ? "border-r-4 md:border-r-0" : ""} border-brutal-ink text-center`}
            >
              <div className="font-display font-extrabold text-3xl sm:text-4xl">{s.value}</div>
              <div className="font-mono text-xs uppercase tracking-wider mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
