import { create } from "zustand";
import { persist } from "zustand/middleware";
import { onboardingJourneys as seed } from "@/fixtures/onboarding";
import type { OnboardingJourney, OnboardingTask } from "@/types/onboarding";

const uid = (p: string) => `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

/** Default Day1–90 checklist applied to every new hire. */
const defaultTasks = (): OnboardingTask[] => {
  const t: { label: string; phase: OnboardingTask["phase"] }[] = [
    { label: "Akun email & tools", phase: "day1" },
    { label: "Akses workspace & SOP", phase: "day1" },
    { label: "Kenalan tim & buddy", phase: "week1" },
    { label: "Project pertama (shadow)", phase: "week1" },
    { label: "Review 1-bulan dgn PM", phase: "month1" },
    { label: "Evaluasi probation Day 90", phase: "day90" },
  ];
  return t.map((x) => ({ id: uid("ot"), label: x.label, phase: x.phase, done: false }));
};

export interface NewJourneyInput {
  employeeId: string;
  role: string;
  startDate: string;
  /** Optional extra tasks added on create, on top of the standard checklist. */
  extraTasks?: { label: string; phase: OnboardingTask["phase"] }[];
}

interface OnboardingData {
  journeys: OnboardingJourney[];
  toggleTask: (journeyId: string, taskId: string) => void;
  addJourney: (input: NewJourneyInput) => void;
  updateJourney: (id: string, patch: { role?: string; startDate?: string }) => void;
  deleteJourney: (id: string) => void;
  addTask: (journeyId: string, label: string, phase: OnboardingTask["phase"]) => void;
  updateTask: (journeyId: string, taskId: string, label: string) => void;
  deleteTask: (journeyId: string, taskId: string) => void;
  finishJourney: (id: string) => void;
  reopenJourney: (id: string) => void;
  resetDemo: () => void;
}

const mapJourney = (s: { journeys: OnboardingJourney[] }, id: string, fn: (j: OnboardingJourney) => OnboardingJourney) => ({
  journeys: s.journeys.map((j) => (j.id === id ? fn(j) : j)),
});

export const useOnboardingStore = create<OnboardingData>()(
  persist(
    (set) => ({
      journeys: seed,
      addJourney: (input) =>
        set((s) => ({
          journeys: [
            {
              id: uid("oj"),
              employeeId: input.employeeId,
              role: input.role,
              startDate: input.startDate,
              tasks: [
                ...defaultTasks(),
                ...(input.extraTasks ?? []).map((x) => ({ id: uid("ot"), label: x.label, phase: x.phase, done: false })),
              ],
            },
            ...s.journeys,
          ],
        })),
      updateJourney: (id, patch) => set((s) => mapJourney(s, id, (j) => ({ ...j, ...patch }))),
      deleteJourney: (id) => set((s) => ({ journeys: s.journeys.filter((j) => j.id !== id) })),
      toggleTask: (journeyId, taskId) =>
        set((s) => mapJourney(s, journeyId, (j) => ({ ...j, tasks: j.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)) }))),
      addTask: (journeyId, label, phase) =>
        set((s) => mapJourney(s, journeyId, (j) => ({ ...j, tasks: [...j.tasks, { id: uid("ot"), label, phase, done: false }] }))),
      updateTask: (journeyId, taskId, label) =>
        set((s) => mapJourney(s, journeyId, (j) => ({ ...j, tasks: j.tasks.map((t) => (t.id === taskId ? { ...t, label } : t)) }))),
      deleteTask: (journeyId, taskId) =>
        set((s) => mapJourney(s, journeyId, (j) => ({ ...j, tasks: j.tasks.filter((t) => t.id !== taskId) }))),
      finishJourney: (id) => set((s) => mapJourney(s, id, (j) => ({ ...j, finishedAt: new Date().toISOString() }))),
      reopenJourney: (id) => set((s) => mapJourney(s, id, (j) => ({ ...j, finishedAt: undefined }))),
      resetDemo: () => set({ journeys: seed }),
    }),
    { name: "altab.onboarding.data", version: 1 },
  ),
);
