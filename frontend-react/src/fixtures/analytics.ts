import type { TrafficEntry } from "@/types/analytics";

/** Last 6 months of traffic, ending current month (relative so dashboard is live). */
function seed(): TrafficEntry[] {
  const base = [
    { visits: 4200, uniqueUsers: 2850 },
    { visits: 5100, uniqueUsers: 3300 },
    { visits: 6800, uniqueUsers: 4200 },
    { visits: 6200, uniqueUsers: 3950 },
    { visits: 7400, uniqueUsers: 4600 },
    { visits: 8100, uniqueUsers: 5050 },
  ];
  const out: TrafficEntry[] = [];
  const now = new Date();
  for (let i = 0; i < base.length; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - (base.length - 1 - i), 1);
    const month = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    out.push({ id: `tr_${month}`, month, ...base[i] });
  }
  return out;
}

export const trafficEntries: TrafficEntry[] = seed();
