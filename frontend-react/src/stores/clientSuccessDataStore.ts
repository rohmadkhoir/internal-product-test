import { create } from "zustand";
import { persist } from "zustand/middleware";
import { clientSuccess as seed } from "@/fixtures/clientSuccess";
import type { ClientSuccess } from "@/types/clientSuccess";

interface ClientSuccessData {
  records: ClientSuccess[];
  updateRecord: (companyId: string, patch: Partial<ClientSuccess>) => void;
  addRecord: (r: ClientSuccess) => void;
  resetDemo: () => void;
}

export const useClientSuccessStore = create<ClientSuccessData>()(
  persist(
    (set) => ({
      records: seed,
      updateRecord: (companyId, patch) =>
        set((s) => ({ records: s.records.map((r) => (r.companyId === companyId ? { ...r, ...patch } : r)) })),
      addRecord: (r) => set((s) => ({ records: [...s.records.filter((x) => x.companyId !== r.companyId), r] })),
      resetDemo: () => set({ records: seed }),
    }),
    { name: "altab.clientsuccess.data", version: 1 },
  ),
);
