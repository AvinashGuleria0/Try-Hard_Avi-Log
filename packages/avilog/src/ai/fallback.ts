import { generateTargetPrompt } from "../core/promptGen.js";
import type { CompactedLog, DiagnosisResult, HydratedContext, PromptTarget } from "../types/core.js";

function inferHeuristicHints(fullText: string, header: string, location: string): { title: string; fixSteps: string[] } {
  const importMatch =
    /(?:Could not resolve|Failed to resolve import|Rollup failed to resolve import)\s+"([^"]+)"\s+from\s+"([^"]+)"/i.exec(
      fullText
    );
  if (importMatch) {
    const [, missingMod, sourceFile] = importMatch;
    return {
      title: `Unresolved import "${missingMod}" in ${sourceFile}`,
      fixSteps: [
        `Open ${sourceFile} and fix or remove the broken import "${missingMod}" (check spelling, relative path, or file extension).`,
        `If "${missingMod}" is an npm package, install it with \`bun add ${missingMod}\` (or \`npm install ${missingMod}\`).`
      ]
    };
  }
  if (/PrismaClient\w*Error/i.test(header) || /does not exist in the current database/i.test(header)) {
    return {
      title: "Database schema / Prisma client mismatch",
      fixSteps: [
        "Verify your Prisma schema matches the target database columns.",
        "Run `bunx prisma migrate dev` or `bunx prisma db push` and regenerate the client with `bunx prisma generate`."
      ]
    };
  }
  if (/ECONNREFUSED/i.test(header)) {
    return {
      title: "Connection refused to downstream service",
      fixSteps: [
        `Inspect ${location} and verify the target database or service is running and listening on the expected host/port.`,
        "Check `.env` connection strings and retry/healthcheck configuration."
      ]
    };
  }
  if (/\b(?:ERESOLVE|peer dependency|peerDependencies)\b/i.test(header)) {
    return {
      title: "Package peer-dependency resolution conflict",
      fixSteps: [
        "Align the conflicting package versions in `package.json`.",
        "Check if an override/resolution or compatible library version resolves the peer constraint."
      ]
    };
  }
  if (/KeyError:/i.test(header)) {
    return {
      title: "Missing dictionary key lookup (KeyError)",
      fixSteps: [
        `At ${location}, use \`.get(key, default)\` or validate the key exists before indexing.`,
        "Verify upstream payload or configuration includes the missing key."
      ]
    };
  }
  if (/SyntaxError:|JSON\.parse|Unexpected identifier|JSON Parse error/i.test(header)) {
    return {
      title: "Syntax / JSON parsing error",
      fixSteps: [
        `Open ${location} and check for malformed JSON (missing quotes, trailing commas) or syntax errors.`,
        "Wrap `JSON.parse()` in a `try/catch` block and validate external payloads before parsing."
      ]
    };
  }
  if (/TypeError: (?:Cannot read properties of (?:undefined|null)|undefined is not an object|null is not an object)/i.test(header)) {
    return {
      title: "Null or undefined property dereference",
      fixSteps: [
        `Open ${location} and add a null/undefined guard or optional chaining (\`?.\`) on the dereferenced object.`,
        "Trace why the upstream caller passed `undefined` or `null`."
      ]
    };
  }

  return {
    title: header.slice(0, 72) || "Unhandled runtime failure",
    fixSteps: [
      `Inspect ${location} and the surrounding local code window for the root cause.`,
      "Review any recent `git diff` changes in the implicated file."
    ]
  };
}

export function buildDeterministicDiagnosis(
  compacted: CompactedLog,
  contexts: HydratedContext[],
  target: PromptTarget
): DiagnosisResult {
  const start = performance.now();
  const header = compacted.primaryCluster.header;
  const fullText = compacted.primaryCluster.rawSnippet.join("\n");
  const topFrame = compacted.primaryCluster.frames.find((f) => f.isUserLand) ?? compacted.primaryCluster.frames[0];
  const location = topFrame ? `${topFrame.file}:${topFrame.line}` : "unknown location";
  const hints = inferHeuristicHints(fullText, header, location);
  const explanation = `Deterministic analysis (${compacted.runtime}) isolated "${header}" at ${location} after compacting ${compacted.totalRawLines} lines to ${compacted.compactedLines} (${compacted.reductionPercent}% reduction).`;

  const causalChain = [
    `Primary trigger: ${header}`,
    ...(topFrame ? [`First implicated frame: ${location}`] : []),
    ...compacted.cascadeClusters.slice(0, 2).map((c) => `Cascade: ${c.header} (${c.repeatCount}x)`)
  ];

  const targetPrompt = generateTargetPrompt(target, compacted, contexts, {
    rootCauseTitle: hints.title,
    explanation,
    fixSteps: hints.fixSteps
  });

  return {
    source: "deterministic-fallback",
    confidence: topFrame?.isUserLand ? 75 : 55,
    rootCauseTitle: hints.title,
    explanation,
    causalChain,
    fixSteps: hints.fixSteps,
    targetPrompt,
    inferenceTimeMs: Number((performance.now() - start).toFixed(2))
  };
}
