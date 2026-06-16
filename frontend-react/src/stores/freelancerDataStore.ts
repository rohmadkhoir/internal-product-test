import { create } from "zustand";
import { persist } from "zustand/middleware";
import { freelancers as seed } from "@/fixtures/freelancers";
import type { Freelancer } from "@/types/freelancers";

const uid = () => `fl_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

export type NewFreelancer = Omit<Freelancer, "id">;

interface FreelancerData {
  freelancers: Freelancer[];
  addFreelancer: (f: NewFreelancer) => void;
  updateFreelancer: (id: string, patch: Partial<Freelancer>) => void;
  deleteFreelancer: (id: string) => void;
  resetDemo: () => void;
}

export const useFreelancerStore = create<FreelancerData>()(
  persist(
    (set) => ({
      freelancers: seed,
      addFreelancer: (f) => set((s) => ({ freelancers: [{ id: uid(), ...f }, ...s.freelancers] })),
      updateFreelancer: (id, patch) =>
        set((s) => ({ freelancers: s.freelancers.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
      deleteFreelancer: (id) => set((s) => ({ freelancers: s.freelancers.filter((x) => x.id !== id) })),
      resetDemo: () => set({ freelancers: seed }),
    }),
    { name: "altab.freelancers.data", version: 1 },
  ),
);
