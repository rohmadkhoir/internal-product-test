/** Proposal management + e-sign tracking (PRD3 §15.9 / §35). */

export type ProposalStatus = "draft" | "sent" | "viewed" | "signed" | "declined";

export interface Proposal {
  id: string;
  company: string;
  title: string;
  amountUSD: number;
  status: ProposalStatus;
  ownerId: string; // → WorkMember
  createdAt: string;
  sentAt?: string;
  signedAt?: string;
  dealId?: string; // → Deal (pipeline sync): signed proposal closes the deal
}
