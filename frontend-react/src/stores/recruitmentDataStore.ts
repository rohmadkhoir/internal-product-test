import { create } from "zustand";
import { persist } from "zustand/middleware";
import { candidates as seed } from "@/fixtures/recruitment";
import type { Candidate, CandidateStage } from "@/types/recruitment";

const uid = (p: string) =>
  `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
const today = () => new Date().toISOString().slice(0, 10);

export interface NewCandidateInput {
  name: string;
  position: string;
  source: string;
  ownerId: string;
}

interface RecruitmentData {
  candidates: Candidate[];
  addCandidate: (input: NewCandidateInput) => void;
  setStage: (id: string, stage: CandidateStage) => void;
  deleteCandidate: (id: string) => void;
  resetDemo: () => void;
}

export const useRecruitmentStore = create<RecruitmentData>()(
  persist(
    (set) => ({
      candidates: seed,
      addCandidate: (input) =>
        set((s) => ({
          candidates: [
            { id: uid("cd"), ...input, stage: "applied", appliedAt: today() },
            ...s.candidates,
          ],
        })),
      setStage: (id, stage) =>
        set((s) => ({
          candidates: s.candidates.map((c) => (c.id === id ? { ...c, stage } : c)),
        })),
      deleteCandidate: (id) =>
        set((s) => ({ candidates: s.candidates.filter((c) => c.id !== id) })),
      resetDemo: () => set({ candidates: seed }),
    }),
    { name: "altab.recruitment.data", version: 1 },
  ),
);
