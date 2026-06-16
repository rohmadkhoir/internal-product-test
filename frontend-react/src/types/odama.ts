/**
 * Odama Internal Tool — types (PRD 2). Namespaced (`Work*`) to coexist with the
 * Altab ERP/CRM types in `./index.ts` without collision.
 */

/**
 * Org roles (PRD3 §22/§23). Granular per person; the permission matrix in
 * `lib/permissions.ts` maps each to a §22 access column.
 */
export type WorkRole =
  | "founder"
  | "coo"
  | "vp"
  | "lead_pm"
  | "pm"
  | "cd"
  | "ad"
  | "designer"
  | "developer"
  | "hr"
  | "finance"
  | "sales"
  | "client";

export interface WorkMember {
  id: string;
  name: string;
  email: string;
  role: WorkRole;
  title: string;
  avatarUrl?: string;
}

/* --------------------------- Daily check-in -------------------------- */

/** Standup categories (PRD 2 §8.2). Labels are best-effort — flagged as
 *  assumption in PLATFORM-STATUS until confirmed. */
export type CheckInCategory = "TS" | "P" | "O" | "PS";

export type CheckInTab = "standup" | "lembur" | "cuti";

/** One reported line within a standup/overtime check-in. */
export interface CheckInEntry {
  category: CheckInCategory;
  taskName: string;
  projectId?: string; // optional; usually empty for category "O" (internal)
  hours: number; // availability hours logged
}

export interface CheckIn {
  id: string;
  memberId: string; // → WorkMember
  date: string; // YYYY-MM-DD (WIB)
  type: "standup" | "lembur";
  entries: CheckInEntry[];
  hasBlocker: boolean;
  blockerNote?: string; // required (≥10 chars) when hasBlocker
  estimate?: string; // developer-only optional field
  status?: LeaveStatus; // lembur needs HR approval (pending/approved/rejected)
  createdAt: string;
}

export type LeaveStatus = "pending" | "approved" | "rejected";

export interface LeaveRequest {
  id: string;
  memberId: string; // → WorkMember
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
  createdAt: string;
}

/* ------------------------------- Tasks ------------------------------- */

export type WorkTaskStatus = "todo" | "in_progress" | "done" | "blocked";
export type WorkPriority = "low" | "medium" | "high";

export interface TaskNote {
  id: string;
  memberId: string;
  text: string;
  createdAt: string;
}

export interface StatusChange {
  id: string;
  from: WorkTaskStatus | null;
  to: WorkTaskStatus;
  memberId: string;
  note?: string;
  at: string;
}

export interface WorkTask {
  id: string;
  title: string;
  brief: string;
  technicalSpec?: string; // visible to developers & PM only (PRD 2 DV-01)
  assigneeIds: string[]; // → WorkMember (one or more)
  projectId: string; // → WorkProject
  startDate: string;
  deadline: string;
  priority: WorkPriority;
  status: WorkTaskStatus;
  blockedReason?: string; // required when status === "blocked"
  links: string[]; // Figma / repo / PR (nice-to-have field)
  notes: TaskNote[];
  history: StatusChange[];
  createdAt: string;
}

/* ------------------------------ Projects ----------------------------- */

/** Project type drives capacity weight (PRD3 §40: 25/15/10/10). */
export type WorkProjectType = "big_monthly" | "mid" | "low" | "report";

/** 7-stage delivery lifecycle (PRD3 §15.2/§17/§7.2). `closed` is terminal. */
export type ProjectStage =
  | "kickoff"
  | "moodboard"
  | "wireframe"
  | "hifi"
  | "prototype"
  | "development"
  | "handover"
  | "closed";

export interface Milestone {
  id: string;
  name: string;
  dueDate: string;
  done: boolean;
  /** Completing this milestone triggers a termin invoice (PRD3 §15.2/§18). */
  invoiceTrigger: boolean;
}

export interface Deliverable {
  name: string;
  url: string;
}

export interface WorkProject {
  id: string;
  name: string;
  description: string;
  type: WorkProjectType;
  stage: ProjectStage;
  deadline: string;
  milestones: Milestone[];
  /** Handover sign-off + testimonial (PRD3 §15.2 acceptance). */
  signedOff?: boolean;
  testimonialRequested?: boolean;
  /** Client Portal (PRD3 §15.8) — external client + deliverables + feedback. */
  clientId?: string; // → WorkMember (role: client)
  deliverables?: Deliverable[];
  clientFeedback?: string;
  ownerId: string; // → WorkMember (PM)
  memberIds: string[]; // → WorkMember
  createdAt: string;
}

/* --------------------------- Notifications --------------------------- */

export type WorkNotificationType = "blocked" | "overdue";

export interface WorkNotification {
  id: string;
  memberId: string; // recipient
  type: WorkNotificationType;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}
