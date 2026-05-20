import { useState, useEffect } from "react";
import { navLinks, profile } from "../data/portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled ? "bg-brutal-bg/95 backdrop-blur" : "bg-brutal-bg"
      } border-b-4 border-brutal-ink`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-2 group"
        >
          <span className="bg-brutal-ink text-brutal-yellow font-display font-bold text-xl px-3 py-1 border-3 border-brutal-ink shadow-brutal-sm group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-none transition-all">
            R/
          </span>
          <span className="hidden sm:block font-display font-bold text-lg">
            ravjot.dev
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-4 py-2 font-medium text-sm hover:bg-brutal-yellow border-2 border-transparent hover:border-brutal-ink hover:shadow-brutal-sm transition-all"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-block bg-brutal-ink text-brutal-paper px-4 py-2 font-display font-bold text-sm border-3 border-brutal-ink shadow-brutal-sm brutal-press"
          >
            RESUME ↗
          </a>
          <button
            aria-label="menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden bg-brutal-yellow border-3 border-brutal-ink p-2 shadow-brutal-sm"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              {open ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="7" x2="21" y2="7" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="17" x2="21" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t-4 border-brutal-ink bg-brutal-paper">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-2">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 font-medium border-2 border-brutal-ink bg-brutal-bg shadow-brutal-sm"
              >
                {l.label}
              </a>
            ))}
            <a
              href={profile.links.resume}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-3 font-display font-bold bg-brutal-ink text-brutal-paper border-2 border-brutal-ink shadow-brutal-sm text-center"
            >
              RESUME ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
