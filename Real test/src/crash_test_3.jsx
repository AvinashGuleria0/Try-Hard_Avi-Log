import React from "react";
// Intentional build-time failure: broken module path caught by `vite build`
import { missingTelemetryHook } from "./non_existent_telemetry_sdk.js";

export default function CrashTest3() {
  const status = missingTelemetryHook();
  return <div>{status}</div>;
}
