import { create } from "zustand";
import { persist } from "zustand/middleware";
import { okrs as seedOkrs } from "@/fixtures/performance";
import type { OKR, KeyResult } from "@/types/performance";

const uid = (p: string) => `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

export interface NewObjectiveInput {
  ownerId: string;
  cycle: string;
  objective: string;
  keyResults: Omit<KeyResult, "id">[];
}

interface PerformanceData {
  okrs: OKR[];
  updateKR: (okrId: string, krId: string, current: number) => void;
  addObjective: (input: NewObjectiveInput) => void;
  deleteObjective: (id: string) => void;
  resetDemo: () => void;
}

/** OKR progress is editable (managers/HR); KPI results stay read-only fixtures. */
export const usePerformanceStore = create<PerformanceData>()(
  persist(
    (set) => ({
      okrs: seedOkrs,
      addObjective: (input) =>
        set((s) => ({
          okrs: [
            {
              id: uid("okr"),
              ownerId: input.ownerId,
              cycle: input.cycle,
              objective: input.objective,
              keyResults: input.keyResults.map((kr) => ({ id: uid("kr"), ...kr })),
            },
            ...s.okrs,
          ],
        })),
      deleteObjective: (id) => set((s) => ({ okrs: s.okrs.filter((o) => o.id !== id) })),
      updateKR: (okrId, krId, current) =>
        set((s) => ({
          okrs: s.okrs.map((o) =>
            o.id === okrId
              ? {
                  ...o,
                  keyResults: o.keyResults.map((k) =>
                    k.id === krId ? { ...k, current } : k,
                  ),
                }
              : o,
          ),
        })),
      resetDemo: () => set({ okrs: seedOkrs }),
    }),
    { name: "altab.performance.data", version: 1 },
  ),
);
