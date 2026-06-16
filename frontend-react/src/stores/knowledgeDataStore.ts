import { create } from "zustand";
import { persist } from "zustand/middleware";
import { sopDocs as seed } from "@/fixtures/knowledge";
import type { SOPDoc } from "@/types/knowledge";

const uid = () => `sop_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
const today = () => new Date().toISOString().slice(0, 10);

export type NewSOP = Omit<SOPDoc, "id" | "updatedAt">;

interface KnowledgeData {
  docs: SOPDoc[];
  addDoc: (d: NewSOP) => void;
  updateDoc: (id: string, patch: Partial<SOPDoc>) => void;
  deleteDoc: (id: string) => void;
  resetDemo: () => void;
}

export const useKnowledgeStore = create<KnowledgeData>()(
  persist(
    (set) => ({
      docs: seed,
      addDoc: (d) => set((s) => ({ docs: [{ id: uid(), updatedAt: today(), ...d }, ...s.docs] })),
      updateDoc: (id, patch) =>
        set((s) => ({ docs: s.docs.map((x) => (x.id === id ? { ...x, ...patch, updatedAt: today() } : x)) })),
      deleteDoc: (id) => set((s) => ({ docs: s.docs.filter((x) => x.id !== id) })),
      resetDemo: () => set({ docs: seed }),
    }),
    { name: "altab.knowledge.data", version: 1 },
  ),
);
