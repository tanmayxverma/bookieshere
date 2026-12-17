// After a new deployment, a tab holding the previous index.html can
// request hashed JS chunks that no longer exist, which surfaces as
// "Failed to fetch dynamically imported module". The fix is one
// automatic reload to pick up the fresh HTML + chunk names, guarded
// so a genuinely broken deploy cannot reload-loop.
const GUARD_KEY = "bookie_chunk_reload_at";
const GUARD_WINDOW_MS = 60_000;

export function isChunkLoadError(error: unknown): boolean {
  const message =
    error instanceof Error ? error.message : String(error ?? "");
  return (
    /failed to fetch dynamically imported module/i.test(message) ||
    /error loading dynamically imported module/i.test(message) ||
    /importing a module script failed/i.test(message) ||
    /chunkloaderror/i.test(message) ||
    /loading chunk [\w-]+ failed/i.test(message)
  );
}

export function reloadOnceForChunkError(): boolean {
  try {
    const last = Number(sessionStorage.getItem(GUARD_KEY) || 0);
    if (Date.now() - last < GUARD_WINDOW_MS) return false;
    sessionStorage.setItem(GUARD_KEY, String(Date.now()));
  } catch {
    // sessionStorage unavailable; still reload once per call site.
  }
  window.location.reload();
  return true;
}
