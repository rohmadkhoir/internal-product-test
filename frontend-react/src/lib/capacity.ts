import type { WorkProject, WorkProjectType, WorkTask } from "@/types/odama";

/** Workload weight per project type (PRD3 §15.3 / §40). */
export const PROJECT_WEIGHT: Record<WorkProjectType, number> = {
  big_monthly: 25,
  mid: 15,
  low: 10,
  report: 10,
};

export const PROJECT_TYPE_LABEL: Record<WorkProjectType, string> = {
  big_monthly: "Big Monthly",
  mid: "Mid",
  low: "Low",
  report: "Report",
};

/** Hard cap from the agency's workload policy (PRD3 §15.3). */
export const CAPACITY_CAP = 120;

/** Utilization % for one member = sum of weights of projects they're on. */
export function utilizationOf(memberId: string, projects: WorkProject[]): number {
  return projects
    .filter((p) => p.memberIds.includes(memberId))
    .reduce((sum, p) => sum + PROJECT_WEIGHT[p.type], 0);
}

export type CapacityLevel = "free" | "healthy" | "high" | "overloaded";

export function capacityLevel(util: number): CapacityLevel {
  if (util > CAPACITY_CAP) return "overloaded";
  if (util > 100) return "high";
  if (util >= 60) return "healthy";
  return "free";
}

export const isOverloaded = (util: number) => util > CAPACITY_CAP;

/** Would adding a project of `type` push the member past the cap? */
export function wouldExceed(
  memberId: string,
  type: WorkProjectType,
  projects: WorkProject[],
): boolean {
  return utilizationOf(memberId, projects) + PROJECT_WEIGHT[type] > CAPACITY_CAP;
}

/** Members actively working today: have a task in progress or due today. */
export function whoOnToday(tasks: WorkTask[], today: string): Set<string> {
  const ids = new Set<string>();
  for (const t of tasks) {
    if (t.status === "in_progress" || t.deadline === today) {
      t.assigneeIds.forEach((id) => ids.add(id));
    }
  }
  return ids;
}
