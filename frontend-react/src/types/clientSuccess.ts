/** Client Success / Retention — enriches CRM customer companies with the data
 *  needed for retention, reactivation, review score, CLV (feeds Owner Dashboard). */

export type RenewalStatus = "active" | "churned" | "reactivated";

export interface ClientSuccess {
  companyId: string; // → Company
  firstEngaged: string; // YYYY-MM-DD
  lastRenewal?: string; // YYYY-MM-DD (last project/contract renewal)
  renewalStatus: RenewalStatus;
  reviewScore?: number; // 1-5
  totalRevenueIDR: number; // lifetime revenue from this client
}
