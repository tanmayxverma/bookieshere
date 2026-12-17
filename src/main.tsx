import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import App from "./App.tsx";
import { reloadOnceForChunkError } from "./lib/chunkReload";
import "./index.css";
import "sonner/dist/styles.css";

// Apply saved Lite Mode preference before render (avoids flash of heavy UI)
try {
  if (localStorage.getItem("bookie_lite_mode") === "true") {
    document.documentElement.classList.add("lite-mode");
  }
} catch {
  /* ignore */
}

window.addEventListener("vite:preloadError", (event) => {
  event.preventDefault();
  reloadOnceForChunkError();
});

createRoot(document.getElementById("root")!).render(
  <>
    <App />
    <Analytics />
    <SpeedInsights />
  </>
);