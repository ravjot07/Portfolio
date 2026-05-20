import { useState, useRef, useEffect, useCallback } from "react";
import SectionTitle from "./SectionTitle";

/* ─────────── canned responses ─────────── */
const replies = {
  help: [
    "available commands:",
    "  whoami       — quick intro",
    "  interests    — what I do off the clock",
    "  music        — what's on loop right now",
    "  books        — currently reading",
    "  ai           — my take on AI",
    "  stack        — tools I genuinely enjoy",
    "  design       — how I think about design",
    "  coffee       — fuel of choice",
    "  fun-fact     — random tidbit",
    "  clear        — wipe the screen",
  ],
  whoami: [
    "Ravjot Singh · 22 · final-year CS @ IIIT Gwalior.",
    "currently shipping AI copilots at Capillary in Bengaluru.",
    "happiest at the seam of LLMs, infra, and DX.",
  ],
  interests: [
    "→ open source — Sugar Labs, Veraison, CNCF Kmesh",
    "→ competitive programming — long-rated CP enjoyer",
    "→ UI/UX design — won Akrati, led design for Aurora '24",
    "→ Linux internals — eBPF, syscalls, kernel stuff",
    "→ reading papers when I should be sleeping",
  ],
  music: [
    "rotation right now:",
    "  ♪ AP Dhillon — anything",
    "  ♪ Diljit Dosanjh — Punjabi essentials",
    "  ♪ lo-fi when debugging",
    "  ♪ The Weeknd for late-night deploys",
  ],
  books: [
    "→ Designing Data-Intensive Applications · Kleppmann",
    "→ The Pragmatic Programmer",
    "→ Atomic Habits · Clear",
    "→ random arXiv papers about RAG and agents",
  ],
  ai: [
    "AI is the most interesting thing in tech right now —",
    "but the magic is 10% model, 90% the system around it:",
    "retrieval, evals, guardrails, latency, cost.",
    "I like building the boring 90%.",
  ],
  stack: [
    "the stack I actually reach for:",
    "  · Python + FastAPI for services",
    "  · Postgres + Redis for state",
    "  · Docker + k8s for shipping",
    "  · Claude / GPT for the brain",
    "  · vim + tmux for the soul",
  ],
  design: [
    "design isn't decoration — it's the API humans see.",
    "I keep it: bold, opinionated, fast, accessible.",
    "this whole site is hand-built with that in mind :)",
  ],
  coffee: [
    "filter coffee in the morning ☕",
    "cold brew in the afternoon 🧊",
    "chai if it's raining 🌧",
  ],
  "fun-fact": [
    "I once shipped a Linux-Foundation project from a college hostel room",
    "while running on 3 hours of sleep and a single samosa. would not recommend.",
  ],
  hi: ["hey there 👋  try `help` to see what I can answer."],
  hello: ["hey there 👋  try `help` to see what I can answer."],
  ls: ["interests/  music/  books/  ai/  stack/  design/  coffee/"],
  whoareyou: ["see: `whoami`"],
  sudo: ["nice try. you're not in the sudoers file."],
  exit: ["you can't exit a portfolio. but thanks for visiting :)"],
  "42": ["the answer. but to which question?"],
};

const suggestions = ["whoami", "interests", "music", "ai", "stack", "design"];

const banner = [
  "  ┌──────────────────────────────────────────────┐",
  "  │  ravjot.dev — interactive shell  v1.0        │",
  "  └──────────────────────────────────────────────┘",
  "  type `help` to begin · or click a chip below",
];

/* ─────────── component ─────────── */
export default function AskMe() {
  const [lines, setLines] = useState(() =>
    banner.map((text) => ({ kind: "sys", text })),
  );
  const [input, setInput] = useState("");
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [cmdHistory, setCmdHistory] = useState([]);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);
  const didMountRef = useRef(false);

  const runCommand = useCallback((raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear" || cmd === "cls") {
      setLines([]);
      return;
    }

    const newLines = [{ kind: "prompt", text: raw }];
    const key = cmd.replace(/\s+/g, "-");
    const out = replies[key] || replies[cmd];

    if (out) {
      out.forEach((t) => newLines.push({ kind: "out", text: t }));
    } else {
      newLines.push({
        kind: "err",
        text: `command not found: ${cmd}. try \`help\`.`,
      });
    }

    setLines((prev) => [...prev, ...newLines]);
    setCmdHistory((h) => [raw, ...h]);
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
    setHistoryIdx(-1);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowUp" && cmdHistory.length) {
      e.preventDefault();
      const next = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(next);
      setInput(cmdHistory[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(historyIdx - 1, -1);
      setHistoryIdx(next);
      setInput(next === -1 ? "" : cmdHistory[next]);
    }
  };

  useEffect(() => {
    // Skip the initial mount — otherwise the page jumps down to this section on load.
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  return (
    <section
      id="askme"
      className="border-b-4 border-brutal-ink py-16 lg:py-24 bg-brutal-purple/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionTitle
          eyebrow="EXTRA · ASK ME"
          title="Ask my terminal anything."
          accent="brutal-green"
        />

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Side note card */}
          <aside className="lg:col-span-4 space-y-4 order-2 lg:order-1">
            <div className="bg-brutal-yellow border-4 border-brutal-ink shadow-brutal p-5">
              <p className="font-mono text-xs uppercase tracking-wider opacity-70 mb-2">
                ↳ how it works
              </p>
              <p className="leading-relaxed">
                Tiny shell with canned answers about my interests, music,
                reading list, and how I think about design + AI. No backend,
                no LLM — just me, pre-rendered.
              </p>
            </div>

            <div className="bg-brutal-paper border-4 border-brutal-ink shadow-brutal-sm p-5">
              <p className="font-mono text-xs uppercase tracking-wider opacity-70 mb-3">
                quick prompts
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      runCommand(s);
                      inputRef.current?.focus();
                    }}
                    className="border-2 border-brutal-ink bg-brutal-bg px-2.5 py-1 font-mono text-xs font-bold brutal-press"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Terminal */}
          <div
            className="lg:col-span-8 order-1 lg:order-2 bg-brutal-ink border-4 border-brutal-ink shadow-brutal-lg cursor-text"
            onClick={() => inputRef.current?.focus()}
          >
            {/* chrome */}
            <div className="flex items-center gap-1.5 px-4 py-3 border-b-2 border-brutal-paper/15">
              <span className="w-3 h-3 rounded-full bg-brutal-red border border-brutal-paper/30" />
              <span className="w-3 h-3 rounded-full bg-brutal-yellow border border-brutal-paper/30" />
              <span className="w-3 h-3 rounded-full bg-brutal-green border border-brutal-paper/30" />
              <span className="ml-3 font-mono text-xs text-brutal-paper/60">
                ravjot@portfolio ~
              </span>
            </div>

            {/* scrollback */}
            <div ref={scrollRef} className="p-4 sm:p-5 font-mono text-sm leading-relaxed min-h-[340px] max-h-[440px] overflow-y-auto">
              {lines.map((l, i) => {
                if (l.kind === "sys")
                  return (
                    <p key={i} className="text-brutal-paper/70 whitespace-pre">
                      {l.text}
                    </p>
                  );
                if (l.kind === "prompt")
                  return (
                    <p key={i} className="text-brutal-green">
                      <span className="text-brutal-pink">$</span> {l.text}
                    </p>
                  );
                if (l.kind === "err")
                  return (
                    <p key={i} className="text-brutal-red">
                      {l.text}
                    </p>
                  );
                return (
                  <p
                    key={i}
                    className="text-brutal-paper/90 whitespace-pre-wrap"
                  >
                    {l.text}
                  </p>
                );
              })}
            </div>

            {/* input */}
            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 px-4 sm:px-5 py-3 border-t-2 border-brutal-paper/15 font-mono text-sm"
            >
              <span className="text-brutal-pink shrink-0">$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                spellCheck="false"
                autoComplete="off"
                placeholder="try `help`…"
                className="flex-1 bg-transparent outline-none text-brutal-paper placeholder:text-brutal-paper/30 caret-brutal-green"
              />
              <button
                type="submit"
                className="bg-brutal-yellow text-brutal-ink border-2 border-brutal-yellow px-2 py-0.5 text-xs font-bold hover:brightness-110"
              >
                ↵ run
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
