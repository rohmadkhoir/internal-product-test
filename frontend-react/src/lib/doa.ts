import { isManagerRole } from "./permissions";
import type { ApprovalType } from "@/types/approvals";
import type { WorkRole } from "@/types/odama";

export const TYPE_LABEL: Record<ApprovalType, string> = {
  discount: "Diskon",
  reimburse: "Reimburse",
  freelance: "Freelance hiring",
  self_dev: "Self-development",
};

/**
 * DOA thresholds (IDR). Di bawah threshold → selesai di level divisi (manager);
 * di atas → naik ke C-Level (Founder). PRD3 §15.6 "kecil→divisi, besar→C-Level".
 */
export const DOA_THRESHOLD_IDR: Record<ApprovalType, number> = {
  discount: 5_000_000,
  reimburse: 2_000_000,
  freelance: 10_000_000,
  self_dev: 3_000_000,
};

export type ApproverTier = "division" | "clevel";

export const TIER_LABEL: Record<ApproverTier, string> = {
  division: "Divisi (Manager)",
  clevel: "C-Level (Founder)",
};

export function approverTier(type: ApprovalType, amountIDR: number): ApproverTier {
  return amountIDR > DOA_THRESHOLD_IDR[type] ? "clevel" : "division";
}

/** Can this role approve a request at the given tier? */
export function canApprove(role: WorkRole, tier: ApproverTier): boolean {
  return tier === "clevel" ? role === "founder" : isManagerRole(role);
}
