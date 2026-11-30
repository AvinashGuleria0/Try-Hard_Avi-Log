import React from "react";
import { renderToString } from "react-dom/server";
import App from "./src/App.jsx";

const html = renderToString(<App />);
if (!html || html.length < 20) {
  throw new Error("SSR smoke check produced empty HTML");
}
console.log(`[ssr-check] Rendered ${html.length} bytes cleanly.`);
