const keyFor = (slug: string) => `ss-afterplay-reading-${slug}`;

export function readReadingProgress(slug: string): number {
  try {
    const value = Number(localStorage.getItem(keyFor(slug)) ?? 0);
    return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
  } catch { return 0; }
}

export function saveReadingProgress(slug: string, progress: number) {
  try {
    if (progress >= 0.97) localStorage.removeItem(keyFor(slug));
    else localStorage.setItem(keyFor(slug), String(Math.max(0, Math.min(1, progress))));
  } catch { /* Reading position is an optional convenience. */ }
}
