import { differenceInCalendarDays } from "date-fns";
import type { ClientSuccess } from "@/types/clientSuccess";

/** % clients still active (active or reactivated) of total tracked. */
export function retentionRate(records: ClientSuccess[]): number {
  if (records.length === 0) return 0;
  const retained = records.filter((r) => r.renewalStatus !== "churned").length;
  return Math.round((retained / records.length) * 100);
}

export const reactivatedCount = (records: ClientSuccess[]) =>
  records.filter((r) => r.renewalStatus === "reactivated").length;

/** Clients renewed within the last `days` (default 30). */
export function retainedWithin(records: ClientSuccess[], days = 30): number {
  const today = new Date();
  return records.filter(
    (r) => r.lastRenewal && differenceInCalendarDays(today, new Date(r.lastRenewal)) <= days,
  ).length;
}

/** Average review score (only clients with a score). */
export function avgReviewScore(records: ClientSuccess[]): number {
  const scored = records.filter((r) => r.reviewScore !== undefined);
  if (scored.length === 0) return 0;
  return Math.round((scored.reduce((s, r) => s + (r.reviewScore ?? 0), 0) / scored.length) * 10) / 10;
}

/** Client lifetime value = avg lifetime revenue per client (IDR). */
export function clvIDR(records: ClientSuccess[]): number {
  if (records.length === 0) return 0;
  return Math.round(records.reduce((s, r) => s + r.totalRevenueIDR, 0) / records.length);
}
