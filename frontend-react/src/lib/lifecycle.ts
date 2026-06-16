import type { Milestone, ProjectStage, WorkProject } from "@/types/odama";

/** Ordered 7-stage lifecycle + terminal `closed` (PRD3 §17). */
export const STAGES: ProjectStage[] = [
  "kickoff",
  "moodboard",
  "wireframe",
  "hifi",
  "prototype",
  "development",
  "handover",
  "closed",
];

export const STAGE_LABEL: Record<ProjectStage, string> = {
  kickoff: "Kickoff",
  moodboard: "Moodboard",
  wireframe: "Wireframe",
  hifi: "Hi-Fi",
  prototype: "Prototype",
  development: "Development",
  handover: "Handover",
  closed: "Closed",
};

export const stageIndex = (stage: ProjectStage) => STAGES.indexOf(stage);

export function nextStage(stage: ProjectStage): ProjectStage | null {
  const i = stageIndex(stage);
  return i >= 0 && i < STAGES.length - 1 ? STAGES[i + 1] : null;
}

export function prevStage(stage: ProjectStage): ProjectStage | null {
  const i = stageIndex(stage);
  return i > 0 ? STAGES[i - 1] : null;
}

export const isClosed = (stage: ProjectStage) => stage === "closed";

/** Project is at-risk when an open milestone is past due (PRD3 §15.2 auto-flag). */
export function isProjectAtRisk(project: WorkProject, today: string): boolean {
  if (isClosed(project.stage)) return false;
  return project.milestones.some((m) => !m.done && m.dueDate < today);
}

export function milestoneProgress(milestones: Milestone[]): number {
  if (milestones.length === 0) return 0;
  const done = milestones.filter((m) => m.done).length;
  return Math.round((done / milestones.length) * 100);
}
