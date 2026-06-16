/** Performance: OKR + KPI (PRD3 §15.7 / §25). */

export interface KeyResult {
  id: string;
  name: string;
  target: number;
  current: number;
  unit: string; // %, lead, day, etc.
  lowerIsBetter?: boolean;
}

export interface OKR {
  id: string;
  ownerId: string; // → WorkMember
  cycle: string; // e.g. "Q2 2026"
  objective: string;
  keyResults: KeyResult[];
}

export interface KPIResult {
  id: string;
  employeeId: string; // → WorkMember
  metric: string;
  period: string;
  value: number;
  unit: string;
}
