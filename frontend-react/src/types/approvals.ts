/** Polymorphic approval requests + DOA routing (PRD3 §15.6/§24/§28). */

export type ApprovalType = "discount" | "reimburse" | "freelance" | "self_dev";
export type ApprovalStatus = "pending" | "approved" | "rejected";

export interface AuditEntry {
  id: string;
  action: string;
  byId: string; // → WorkMember
  at: string;
}

export interface ApprovalRequest {
  id: string;
  type: ApprovalType;
  requesterId: string; // → WorkMember
  title: string;
  amountIDR: number;
  status: ApprovalStatus;
  createdAt: string;
  audit: AuditEntry[];
}
