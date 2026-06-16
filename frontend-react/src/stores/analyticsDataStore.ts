import { create } from "zustand";
import { persist } from "zustand/middleware";
import { trafficEntries as seed } from "@/fixtures/analytics";
import type { TrafficEntry } from "@/types/analytics";

const uid = () => `tr_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

export type NewTraffic = Omit<TrafficEntry, "id">;

interface AnalyticsData {
  entries: TrafficEntry[];
  addEntry: (e: NewTraffic) => void;
  updateEntry: (id: string, patch: Partial<TrafficEntry>) => void;
  deleteEntry: (id: string) => void;
  resetDemo: () => void;
}

export const useAnalyticsStore = create<AnalyticsData>()(
  persist(
    (set) => ({
      entries: seed,
      addEntry: (e) => set((s) => ({ entries: [...s.entries.filter((x) => x.month !== e.month), { id: uid(), ...e }] })),
      updateEntry: (id, patch) => set((s) => ({ entries: s.entries.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
      deleteEntry: (id) => set((s) => ({ entries: s.entries.filter((x) => x.id !== id) })),
      resetDemo: () => set({ entries: seed }),
    }),
    { name: "altab.analytics.data", version: 1 },
  ),
);
