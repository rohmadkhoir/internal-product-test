/** Sales lead types (PRD3 §15.1/§17/§25). A separate domain from Altab CRM. */

export type LeadChannel =
  | "dribbble"
  | "web"
  | "linkedin"
  | "instagram"
  | "referral";

/**
 * Lead = top-of-funnel QUALIFICATION only. A lead is never "won" — that's a
 * Deal concept. When a lead is `qualified` it graduates into a `Deal`
 * (commercial close lives there). `disqualified` = not a real opportunity.
 */
export type LeadStatus =
  | "new"
  | "contacted"
  | "qualified" // → graduates into a Deal
  | "disqualified"; // dead lead (needs a reason)

export interface Lead {
  id: string;
  company: string;
  contactName: string;
  channel: LeadChannel;
  status: LeadStatus;
  ownerId: string; // → WorkMember (sales/account)
  service: string; // e.g. "Branding", "UI/UX", "Web"
  budgetUSD: number; // estimated deal value
  theme: string;
  createdAt: string;
  lastActivityAt: string; // drives SLA idle timer
  lostReason?: string; // required when status === "disqualified"
}
