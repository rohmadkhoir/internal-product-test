import { create } from "zustand";
import { persist } from "zustand/middleware";
import { cashEntries as seed, openingBalances as seedOpening } from "@/fixtures/cashbook";
import type { CashAccountId, CashEntry } from "@/types/finance";

const uid = () => `ce_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

export type NewCashEntry = Omit<CashEntry, "id">;

interface CashbookData {
  entries: CashEntry[];
  opening: Record<CashAccountId, number>;
  addEntry: (e: NewCashEntry) => void;
  updateEntry: (id: string, patch: Partial<CashEntry>) => void;
  deleteEntry: (id: string) => void;
  resetDemo: () => void;
}

export const useCashbookStore = create<CashbookData>()(
  persist(
    (set) => ({
      entries: seed,
      opening: seedOpening,
      addEntry: (e) => set((s) => ({ entries: [{ id: uid(), ...e }, ...s.entries] })),
      updateEntry: (id, patch) =>
        set((s) => ({ entries: s.entries.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
      deleteEntry: (id) => set((s) => ({ entries: s.entries.filter((x) => x.id !== id) })),
      resetDemo: () => set({ entries: seed, opening: seedOpening }),
    }),
    { name: "altab.cashbook.data", version: 1 },
  ),
);
