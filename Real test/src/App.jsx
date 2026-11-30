import React, { Component, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Check,
  Copy,
  DatabaseZap,
  FileWarning,
  Layers,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap
} from "lucide-react";

import CrashTest1 from "./crash_test_1.jsx";
import CrashTest2 from "./crash_test_2.jsx";
// Uncomment the line below together with <CrashTest3 /> to test build-time import failures:
// import CrashTest3 from "./crash_test_3.jsx";
import CrashTest4 from "./crash_test_4.jsx";

class FaultErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="glass-panel rounded-3xl border border-rose-400/30 p-6 animate-fade-up">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/30">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-medium uppercase tracking-widest text-rose-300/80">
                  Live Browser Fault Captured
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {this.state.error.name}: {this.state.error.message}
                </h3>
              </div>
            </div>
            <button
              onClick={() => {
                this.setState({ error: null });
                this.props.onReset();
              }}
              className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/90 transition hover:bg-white/15 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Lab
            </button>
          </div>

          <pre className="mt-4 max-h-48 overflow-auto rounded-2xl border border-white/10 bg-black/50 p-4 font-mono text-xs leading-relaxed text-rose-200/90">
            {this.state.error.stack || String(this.state.error)}
          </pre>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-4 py-3 text-xs text-cyan-100">
            <span>
              To compact this crash with <strong>avilog</strong>, uncomment{" "}
              <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-cyan-300">
                &lt;{this.props.activeLabel} /&gt;
              </code>{" "}
              in <code className="font-mono">src/App.jsx</code> and run{" "}
              <code className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-cyan-300">
                bunx avilog@0.1.0 --ui -- bun run check
              </code>
            </span>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const FAULT_MODULES = [
  {
    id: "crash1",
    label: "CrashTest1",
    file: "src/crash_test_1.jsx",
    title: "Null Subscription Dereference",
    category: "Runtime TypeError",
    description:
      "Simulates a trial account missing nested `subscription.tier` metadata during component render.",
    icon: Zap,
    accent: "from-cyan-400/25 to-blue-500/10",
    ring: "group-hover:border-cyan-300/40",
    badge: "bg-cyan-400/15 text-cyan-200 border-cyan-400/25",
    canTriggerInBrowser: true
  },
  {
    id: "crash2",
    label: "CrashTest2",
    file: "src/crash_test_2.jsx",
    title: "250x Retry Storm + Leaked Secrets",
    category: "Noise + Secret Scrub",
    description:
      "Emits 250 ANSI-colored retry lines with embedded API keys & Postgres URIs before throwing ECONNREFUSED.",
    icon: DatabaseZap,
    accent: "from-amber-400/25 to-orange-500/10",
    ring: "group-hover:border-amber-300/40",
    badge: "bg-amber-400/15 text-amber-200 border-amber-400/25",
    canTriggerInBrowser: true
  },
  {
    id: "crash3",
    label: "CrashTest3",
    file: "src/crash_test_3.jsx",
    title: "Broken Module Graph Import",
    category: "Vite Build Failure",
    description:
      "Imports a missing telemetry SDK module so `vite build` fails and avilog pinpoints the exact import line.",
    icon: FileWarning,
    accent: "from-violet-400/25 to-fuchsia-500/10",
    ring: "group-hover:border-violet-300/40",
    badge: "bg-violet-400/15 text-violet-200 border-violet-400/25",
    canTriggerInBrowser: false
  },
  {
    id: "crash4",
    label: "CrashTest4",
    file: "src/crash_test_4.jsx",
    title: "Malformed Billing JSON Payload",
    category: "SyntaxError / SSR",
    description:
      "Attempts to parse corrupted remote billing JSON during render, isolating the exact line in parseBillingConfig.",
    icon: Layers,
    accent: "from-rose-400/25 to-pink-500/10",
    ring: "group-hover:border-rose-300/40",
    badge: "bg-rose-400/15 text-rose-200 border-rose-400/25",
    canTriggerInBrowser: true
  }
];

export default function App() {
  const [activeCrash, setActiveCrash] = useState(null);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const demoCommand = "bunx avilog@0.1.0 --ui -- bun run check";

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(demoCommand);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // Clipboard may be unavailable in non-HTTPS contexts
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06070b] text-white">
      {/* Ambient spatial aurora background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="animate-aurora absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-cyan-500/18 blur-[130px]" />
        <div className="animate-aurora-reverse absolute top-1/3 -right-40 h-[560px] w-[560px] rounded-full bg-indigo-500/20 blur-[140px]" />
        <div className="animate-aurora absolute -bottom-48 left-1/3 h-[460px] w-[460px] rounded-full bg-fuchsia-500/12 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)",
            backgroundSize: "28px 28px"
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-8 space-y-8">
        {/* Top floating glass bar */}
        <header className="glass-panel animate-fade-up flex flex-wrap items-center justify-between gap-4 rounded-full border border-white/12 px-5 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400/30 to-indigo-500/30 ring-1 ring-white/20">
              <Sparkles className="h-4 w-4 text-cyan-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold tracking-tight text-white">
                  Aether Studio
                </span>
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/15 px-2 py-0.5 text-[10px] font-medium text-emerald-200">
                  avilog@0.1.0 live
                </span>
              </div>
              <p className="text-[11px] text-white/55">
                Interactive Chaos Lab &amp; Fault Isolation Sandbox
              </p>
            </div>
          </div>

          <button
            onClick={copyCommand}
            className="glass-pill group flex items-center gap-2.5 rounded-full border border-white/12 px-4 py-2 text-xs font-mono text-white/85 transition hover:border-cyan-300/40 hover:bg-white/10 cursor-pointer"
          >
            <Terminal className="h-3.5 w-3.5 text-cyan-300" />
            <span>{demoCommand}</span>
            {copiedCmd ? (
              <Check className="h-3.5 w-3.5 text-emerald-300" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-white/45 transition group-hover:text-white" />
            )}
          </button>
        </header>

        {/* Hero telemetry overview */}
        <section
          className="glass-panel animate-fade-up rounded-[28px] border border-white/12 p-8"
          style={{ animationDelay: "70ms" }}
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/75">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                Deterministic Log Compaction &amp; Secret Scrubbing
              </div>
              <h1 className="bg-gradient-to-b from-white via-white to-white/60 bg-clip-text text-3xl font-semibold tracking-tight text-transparent sm:text-4xl">
                Break things intentionally. Pinpoint root causes in milliseconds.
              </h1>
              <p className="text-sm leading-relaxed text-white/65">
                Trigger any fault module below in the browser, or uncomment one in{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan-200">
                  src/App.jsx
                </code>{" "}
                to watch <strong className="text-white">avilog</strong> compress noisy logs by 95%+,
                scrub credentials, and launch the Web Inspector.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
                <div className="flex items-center gap-1.5 text-[11px] text-white/55">
                  <Activity className="h-3.5 w-3.5 text-cyan-300" />
                  Reduction
                </div>
                <div className="mt-1 font-mono text-lg font-semibold text-white">95–99%</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
                <div className="flex items-center gap-1.5 text-[11px] text-white/55">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                  Zero-Leak
                </div>
                <div className="mt-1 font-mono text-lg font-semibold text-white">2-Pass</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
                <div className="flex items-center gap-1.5 text-[11px] text-white/55">
                  <Zap className="h-3.5 w-3.5 text-amber-300" />
                  Cache Recall
                </div>
                <div className="mt-1 font-mono text-lg font-semibold text-white">&lt; 3ms</div>
              </div>
            </div>
          </div>
        </section>

        {/* Live browser error boundary area */}
        {activeCrash && (
          <FaultErrorBoundary
            activeLabel={activeCrash}
            onReset={() => setActiveCrash(null)}
          >
            {activeCrash === "CrashTest1" && <CrashTest1 />}
            {activeCrash === "CrashTest2" && <CrashTest2 />}
            {activeCrash === "CrashTest4" && <CrashTest4 />}
          </FaultErrorBoundary>
        )}

        {/* === DEMO TOGGLE: UNCOMMENT ONE MODULE BELOW & RUN `bunx avilog@0.1.0 --ui -- bun run check` === */}
        {/* <CrashTest1 /> */}
        <CrashTest2 />
        {/* <CrashTest3 /> */}
        {/* <CrashTest4 /> */}

        {/* Fault Matrix grid */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {FAULT_MODULES.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <article
                key={mod.id}
                style={{ animationDelay: `${120 + idx * 65}ms` }}
                className={`glass-panel group animate-fade-up relative overflow-hidden rounded-[24px] border border-white/12 p-6 transition-all duration-300 hover:-translate-y-1 ${mod.ring}`}
              >
                <div
                  className={`pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-gradient-to-br ${mod.accent} opacity-60 blur-2xl transition duration-500 group-hover:opacity-100`}
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/8 text-white shadow-inner">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${mod.badge}`}
                      >
                        {mod.category}
                      </span>
                      <h2 className="mt-1 text-base font-semibold tracking-tight text-white">
                        {mod.title}
                      </h2>
                    </div>
                  </div>
                </div>

                <p className="relative mt-3 text-xs leading-relaxed text-white/65">
                  {mod.description}
                </p>

                <div className="relative mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <code className="font-mono text-[11px] text-white/50">{mod.file}</code>

                  {mod.canTriggerInBrowser ? (
                    <button
                      onClick={() => setActiveCrash(mod.label)}
                      className="glass-pill rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-white/30 hover:bg-white/15 active:scale-95 cursor-pointer"
                    >
                      Trigger in UI
                    </button>
                  ) : (
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/45">
                      CLI Build Test Only
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
