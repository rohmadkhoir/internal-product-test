import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ProductCat {
  id: string;
  label: string;
}

const seed: ProductCat[] = [
  { id: "content", label: "Content Services" },
  { id: "creative", label: "Creative Services" },
  { id: "development", label: "Development" },
  { id: "marketing", label: "Digital Marketing" },
  { id: "services", label: "Services" },
];

const slug = (s: string) => s.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

interface ProductCategoryData {
  categories: ProductCat[];
  addCategory: (label: string) => void;
  updateCategory: (id: string, label: string) => void;
  deleteCategory: (id: string) => void;
  resetDemo: () => void;
}

export const useProductCategoryStore = create<ProductCategoryData>()(
  persist(
    (set) => ({
      categories: seed,
      addCategory: (label) =>
        set((s) => {
          const id = slug(label) || `cat_${Date.now().toString(36)}`;
          if (s.categories.some((c) => c.id === id)) return s;
          return { categories: [...s.categories, { id, label: label.trim() }] };
        }),
      updateCategory: (id, label) =>
        set((s) => ({ categories: s.categories.map((c) => (c.id === id ? { ...c, label: label.trim() } : c)) })),
      deleteCategory: (id) => set((s) => ({ categories: s.categories.filter((c) => c.id !== id) })),
      resetDemo: () => set({ categories: seed }),
    }),
    { name: "altab.productcat.data", version: 1 },
  ),
);
