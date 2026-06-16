import { create } from "zustand";
import { persist } from "zustand/middleware";
import { contentItems as seed } from "@/fixtures/content";
import type { ContentItem, ContentStatus } from "@/types/content";

const uid = () => `ci_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

export type NewContentItem = Omit<ContentItem, "id">;

interface ContentData {
  items: ContentItem[];
  addItem: (i: NewContentItem) => void;
  updateItem: (id: string, patch: Partial<ContentItem>) => void;
  deleteItem: (id: string) => void;
  setStatus: (id: string, status: ContentStatus) => void;
  /** Reviewer gate: approve or send back for revision (logs a round). */
  review: (id: string, decision: "approved" | "revision") => void;
  resetDemo: () => void;
}

export const useContentStore = create<ContentData>()(
  persist(
    (set) => ({
      items: seed,
      addItem: (i) => set((s) => ({ items: [{ id: uid(), ...i }, ...s.items] })),
      updateItem: (id, patch) => set((s) => ({ items: s.items.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
      deleteItem: (id) => set((s) => ({ items: s.items.filter((x) => x.id !== id) })),
      setStatus: (id, status) => set((s) => ({ items: s.items.map((x) => (x.id === id ? { ...x, status } : x)) })),
      review: (id, decision) =>
        set((s) => ({
          items: s.items.map((x) =>
            x.id === id
              ? decision === "approved"
                ? { ...x, status: "approved" }
                : { ...x, status: "in_progress", revisionRounds: (x.revisionRounds ?? 0) + 1 }
              : x,
          ),
        })),
      resetDemo: () => set({ items: seed }),
    }),
    { name: "altab.content.data", version: 1 },
  ),
);
