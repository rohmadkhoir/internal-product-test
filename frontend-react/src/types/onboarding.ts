/** Onboarding journeys Day1-90 (PRD3 §9.3 / §15.9 / §35). */

export type OnboardingPhase = "day1" | "week1" | "month1" | "day90";

export interface OnboardingTask {
  id: string;
  label: string;
  phase: OnboardingPhase;
  done: boolean;
}

export interface OnboardingJourney {
  id: string;
  employeeId: string; // → WorkMember
  role: string;
  startDate: string;
  tasks: OnboardingTask[];
  finishedAt?: string; // set when onboarding selesai → pindah ke Activity
}
