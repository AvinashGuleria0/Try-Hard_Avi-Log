import React from "react";

function resolveSubscriptionTier(account) {
  // Intentional bug: account.subscription is undefined for trial users
  return account.subscription.tier.toUpperCase();
}

export default function CrashTest1() {
  const trialAccount = { id: "acct_902", email: "demo@aether.dev" };
  const tier = resolveSubscriptionTier(trialAccount);

  return <div className="p-4 text-sm">Active Tier: {tier}</div>;
}
