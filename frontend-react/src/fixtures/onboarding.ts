import type { OnboardingJourney, OnboardingTask } from "@/types/onboarding";
import { wibDateOffset } from "@/lib/checkin";

/** Standard Day1-90 template (PRD3 §7.3). `done` filled per journey below. */
function template(doneIds: string[]): OnboardingTask[] {
  const base: Omit<OnboardingTask, "done">[] = [
    { id: "d1a", phase: "day1", label: "Akun & akses tools (ClickUp/HubSpot/Figma/Discord)" },
    { id: "d1b", phase: "day1", label: "Kenalan tim & assign buddy" },
    { id: "d1c", phase: "day1", label: "Baca SOP Tools & Security" },
    { id: "w1a", phase: "week1", label: "Ikut onboarding daily meeting" },
    { id: "w1b", phase: "week1", label: "Setup environment kerja" },
    { id: "w1c", phase: "week1", label: "Shadow 1 project berjalan" },
    { id: "m1a", phase: "month1", label: "Selesaikan first task / deliverable" },
    { id: "m1b", phase: "month1", label: "Review 1-on-1 dengan Lead/CD" },
    { id: "m1c", phase: "month1", label: "Baca Brand System SOP" },
    { id: "d90a", phase: "day90", label: "Evaluasi probation" },
    { id: "d90b", phase: "day90", label: "Set OKR cycle pertama" },
    { id: "d90c", phase: "day90", label: "360 feedback awal" },
  ];
  return base.map((t) => ({ ...t, done: doneIds.includes(t.id) }));
}

export const onboardingJourneys: OnboardingJourney[] = [
  { id: "ob_1", employeeId: "m_8", role: "UX Researcher", startDate: wibDateOffset(-20), tasks: template(["d1a", "d1b", "d1c", "w1a", "w1b", "w1c", "m1b"]) },
  { id: "ob_2", employeeId: "m_13", role: "Developer", startDate: wibDateOffset(-8), tasks: template(["d1a", "d1b", "d1c", "w1a", "w1b"]) },
  { id: "ob_3", employeeId: "m_6", role: "UI Designer", startDate: wibDateOffset(-2), tasks: template(["d1a", "d1b"]) },
];
