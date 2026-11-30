import React from "react";

export default function CrashTest2() {
  const fakeApiKey = "OPENAI_API_KEY=sk-proj1234567890abcdefghijklmnop";
  const fakeDbUrl = "DATABASE_URL=postgresql://admin:SuperSecretPass99@db.internal:5432/prod";

  console.log(`\x1b[36m[telemetry]\x1b[0m Booting with ${fakeApiKey}`);
  console.log(`\x1b[36m[telemetry]\x1b[0m Pool target: ${fakeDbUrl}`);

  for (let i = 1; i <= 250; i++) {
    console.error(
      `\x1b[33m2026-11-30T09:40:0${i % 10}.120Z ERROR Connection retry #${i} failed for req_id=req-${i}\x1b[0m`
    );
  }

  throw new Error("ECONNREFUSED 127.0.0.1:5432 — Primary Postgres cluster unreachable");
}
