import React from "react";

function parseBillingConfig(rawJson) {
  const parsed = JSON.parse(rawJson);
  return parsed.plan.monthlyLimitCents;
}

export default function CrashTest4() {
  // Intentional malformed config payload
  const limit = parseBillingConfig('{"plan": "enterprise", invalid_json}');
  return <div>Monthly limit: {limit}</div>;
}
