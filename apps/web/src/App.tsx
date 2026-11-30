import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Pause,
  Play,
  RotateCcw,
  Terminal
} from "lucide-react";

const NPM_URL = "https://www.npmjs.com/package/avilog";
const GITHUB_URL = "https://github.com/AvinashGuleria0/Try-Hard_Avi-Log";

interface DemoScene {
  id: number;
  label: string;
  durationMs: number;
  caption: string;
}

const SCENES: DemoScene[] = [
  {
    id: 0,
    label: "01 · Capture",
    durationMs: 3600,
    caption: "Wrap any failing command. Raw noisy logs & leaked secrets stay local."
  },
  {
    id: 1,
    label: "02 · Compact & Scrub",
    durationMs: 3800,
    caption: "Streaming compactor collapses 284 lines to 7 and masks credentials."
  },
  {
    id: 2,
    label: "03 · Diagnose & Fix",
    durationMs: 4200,
    caption: "Pinpoints the exact file & line, prints fix steps, and copies the AI prompt."
  }
];

const RAW_LOG_LINES = [
  "$ avilog -- bun run check",
  "[telemetry] Booting with OPENAI_API_KEY=sk-proj1234567890abcdef...",
  "[telemetry] DATABASE_URL=postgresql://admin:SuperSecretPass99@db:5432/prod",
  "2026-11-30T09:40:01Z ERROR Connection retry #1 failed (req_id=req-1)",
  "2026-11-30T09:40:02Z ERROR Connection retry #2 failed (req_id=req-2)",
  "2026-11-30T09:40:03Z ERROR Connection retry #3 failed (req_id=req-3)",
  "... (276 more repeated retry lines) ...",
  "Could not resolve \"./non_existent_telemetry_sdk.js\" from \"src/crash_test_3.jsx\"",
  "  at getRollupError (node_modules/rollup/dist/es/shared/parseAst.js:355:41)"
];

export default function App() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const installCmd = "bunx avilog -- bun run dev";

  useEffect(() => {
    if (!playing) return;
    const duration = SCENES[sceneIdx]?.durationMs ?? 3800;
    const tick = 50;
    let elapsed = 0;

    setProgress(0);
    const timer = setInterval(() => {
      elapsed += tick;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (elapsed >= duration) {
        clearInterval(timer);
        setSceneIdx((prev) => (prev + 1) % SCENES.length);
      }
    }, tick);

    return () => clearInterval(timer);
  }, [sceneIdx, playing]);

  const handleCopyInstall = async () => {
    try {
      await navigator.clipboard.writeText(installCmd);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-[#111113]">
      {/* Minimal Header */}
      <header className="mx-auto flex max-w-4xl items-center justify-between px-6 py-7">
        <div className="flex items-center gap-2.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#111113]" />
          <span className="font-mono text-sm font-semibold tracking-tight">avilog</span>
          <span className="rounded-full border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-500">
            v0.1.x
          </span>
        </div>

        <nav className="flex items-center gap-5 text-sm text-zinc-600">
          <a
            href={NPM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition hover:text-[#111113]"
          >
            npm
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition hover:text-[#111113]"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-6 pb-24 pt-6 space-y-16">
        {/* Hero */}
        <section className="animate-slide-in space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Local-first CLI &amp; Runtime SDK
          </p>
          <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-[#111113] sm:text-5xl sm:leading-[1.12]">
            Turn thousands of noisy crash lines into one clear fix.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-zinc-600">
            avilog deterministically compacts logs by 95%+, scrubs secrets locally,
            hydrates your source code and git diff, and copies a surgical AI fix
            prompt to your clipboard.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              onClick={handleCopyInstall}
              className="inline-flex items-center gap-2.5 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 font-mono text-xs text-[#111113] shadow-xs transition hover:border-zinc-400 cursor-pointer"
            >
              <Terminal className="h-3.5 w-3.5 text-zinc-500" />
              <span>{installCmd}</span>
              {copiedCmd ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-zinc-400" />
              )}
            </button>

            <a
              href={NPM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#111113] px-4 py-2.5 text-xs font-medium text-white transition hover:bg-zinc-800"
            >
              View on npm
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-xs font-medium text-zinc-700 transition hover:border-zinc-400 hover:text-[#111113]"
            >
              GitHub Repo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* Video-like Animated Walkthrough Player */}
        <section
          className="animate-slide-in space-y-4"
          style={{ animationDelay: "90ms" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {SCENES.map((scene, idx) => (
                <button
                  key={scene.id}
                  onClick={() => {
                    setSceneIdx(idx);
                    setProgress(0);
                  }}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs transition cursor-pointer ${
                    sceneIdx === idx
                      ? "bg-[#111113] text-white"
                      : "bg-white text-zinc-500 border border-zinc-200 hover:text-[#111113]"
                  }`}
                >
                  {scene.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause demo" : "Play demo"}
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-700 transition hover:border-zinc-400 cursor-pointer"
              >
                {playing ? (
                  <>
                    <Pause className="h-3 w-3" /> Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3" /> Play
                  </>
                )}
              </button>
              <button
                onClick={() => {
                  setSceneIdx(0);
                  setProgress(0);
                  setPlaying(true);
                }}
                aria-label="Restart demo"
                className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 text-xs text-zinc-700 transition hover:border-zinc-400 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Player Frame */}
          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#111113] text-zinc-100 shadow-sm">
            {/* Window Top Bar */}
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              </div>
              <span className="font-mono text-[11px] text-zinc-400">
                {SCENES[sceneIdx]?.caption}
              </span>
              <span className="font-mono text-[11px] text-zinc-500">
                {sceneIdx + 1} / {SCENES.length}
              </span>
            </div>

            {/* Progress bar */}
            <div className="h-[2px] w-full bg-zinc-800">
              <div
                className="h-full bg-zinc-200 transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Scene Body */}
            <div className="min-h-[300px] p-6 font-mono text-xs leading-relaxed">
              {sceneIdx === 0 && (
                <div className="space-y-1.5">
                  {RAW_LOG_LINES.map((line, i) => (
                    <div
                      key={i}
                      style={{ animationDelay: `${i * 90}ms` }}
                      className={`animate-line ${
                        line.includes("sk-proj") || line.includes("SuperSecret")
                          ? "text-amber-300"
                          : line.startsWith("Could not resolve")
                            ? "text-rose-300 font-semibold"
                            : line.startsWith("$")
                              ? "text-white font-semibold"
                              : "text-zinc-400"
                      }`}
                    >
                      {line}
                    </div>
                  ))}
                </div>
              )}

              {sceneIdx === 1 && (
                <div className="space-y-4">
                  <div className="animate-line rounded-lg border border-zinc-800 bg-zinc-900/70 p-4">
                    <div className="text-[11px] uppercase tracking-wider text-zinc-400">
                      1. Streaming Compactor
                    </div>
                    <div className="mt-1 flex items-baseline justify-between">
                      <span className="text-zinc-200">
                        Collapsed 250x retry loop &amp; stripped ANSI sequences
                      </span>
                      <span className="text-emerald-400 font-semibold">
                        284 → 7 lines (97.5%)
                      </span>
                    </div>
                  </div>

                  <div
                    className="animate-line rounded-lg border border-zinc-800 bg-zinc-900/70 p-4"
                    style={{ animationDelay: "180ms" }}
                  >
                    <div className="text-[11px] uppercase tracking-wider text-zinc-400">
                      2. Two-Pass Secret Scrubber
                    </div>
                    <div className="mt-1 text-zinc-300">
                      OPENAI_API_KEY=<span className="text-emerald-400">[SECRET_KEY_1]</span>{" "}
                      · DATABASE_URL=<span className="text-emerald-400">[SECRET_URI_2]</span>
                    </div>
                  </div>

                  <div
                    className="animate-line rounded-lg border border-zinc-800 bg-zinc-900/70 p-4"
                    style={{ animationDelay: "360ms" }}
                  >
                    <div className="text-[11px] uppercase tracking-wider text-zinc-400">
                      3. Local Code &amp; Git Hydrator
                    </div>
                    <div className="mt-1 text-zinc-300">
                      Attached ±20 lines around{" "}
                      <span className="text-white">src/crash_test_3.jsx:3</span> + recent{" "}
                      <span className="text-zinc-400">git diff HEAD~1</span>
                    </div>
                  </div>
                </div>
              )}

              {sceneIdx === 2 && (
                <div className="animate-line space-y-4">
                  <div className="rounded-lg border border-zinc-800 bg-zinc-900/80 p-4 space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-zinc-400">
                      <span>avilog diagnosis (cloud · 1.8s)</span>
                      <span className="text-emerald-400">Prompt copied to clipboard</span>
                    </div>
                    <div className="text-sm font-semibold text-white">
                      Missing module import causes Vite build failure
                    </div>
                    <div className="text-zinc-300">
                      src/crash_test_3.jsx imports{" "}
                      <span className="text-rose-300">./non_existent_telemetry_sdk.js</span>,
                      which does not exist on disk.
                    </div>
                    <div className="pt-2 text-zinc-400">
                      <div>Fix Steps:</div>
                      <div>• Open src/crash_test_3.jsx:3 and fix or remove the broken import.</div>
                      <div>• Or run `avilog --ui` to inspect in localhost:4321.</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Minimal 4-cell Capability Grid */}
        <section
          className="animate-slide-in grid grid-cols-1 gap-4 sm:grid-cols-2"
          style={{ animationDelay: "160ms" }}
        >
          {[
            {
              title: "95%+ Deterministic Compaction",
              desc: "Streams logs via ReadableStream, strips ANSI codes, and collapses repeated error loops before any LLM call."
            },
            {
              title: "Zero-Leak Secret Scrubbing",
              desc: "Masks API keys, JWTs, database URIs, and high-entropy tokens locally with reversible placeholders."
            },
            {
              title: "Local Code & Git Context",
              desc: "Hydrates ±20 lines around implicated user-land frames and attaches recent git diff metadata."
            },
            {
              title: "Offline Ollama, Cloud, or Zero-API",
              desc: "Works offline with Ollama or deterministic heuristics, or with Gemini, Groq, and OpenAI."
            }
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-zinc-300"
            >
              <h2 className="text-sm font-semibold text-[#111113]">{item.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{item.desc}</p>
            </div>
          ))}
        </section>

        {/* Minimal Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-6 text-xs text-zinc-500">
          <span>avilog · MIT License</span>
          <div className="flex items-center gap-4">
            <a href={NPM_URL} target="_blank" rel="noreferrer" className="hover:text-[#111113]">
              npmjs.com/package/avilog
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="hover:text-[#111113]">
              github.com/AvinashGuleria0/Try-Hard_Avi-Log
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
