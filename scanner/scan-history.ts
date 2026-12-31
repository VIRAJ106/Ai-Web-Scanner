/** List newest scans first without mutating the stored insertion order. */
export function newestScansFirst<T extends { created_at: string }>(scans: readonly T[]): T[] {
  return scans
    .map((scan, index) => ({ scan, index, time: Date.parse(scan.created_at) }))
    .sort((a, b) => {
      const aTime = Number.isFinite(a.time) ? a.time : -Infinity;
      const bTime = Number.isFinite(b.time) ? b.time : -Infinity;
      return aTime === bTime ? b.index - a.index : bTime - aTime;
    })
    .map(({ scan }) => scan);
}
