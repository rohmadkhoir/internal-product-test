import { differenceInCalendarDays } from "date-fns";
import type { Lead, LeadChannel, LeadStatus } from "@/types/leads";

export const LEAD_STATUSES: LeadStatus[] = [
  "new",
  "contacted",
  "qualified",
  "disqualified",
];

export const LEAD_STATUS_LABEL: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  qualified: "Qualified",
  disqualified: "Disqualified",
};

export const CHANNEL_LABEL: Record<LeadChannel, string> = {
  dribbble: "Dribbble",
  web: "Website",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  referral: "Referral",
};

/** SLA: a lead idle longer than this triggers an alarm (PRD3 §15.1/§32). */
export const SLA_IDLE_DAYS = 7;

/** Open = still being worked. Qualified (converted) & disqualified are terminal. */
export const isOpenLead = (s: LeadStatus) => s === "new" || s === "contacted";

export function idleDays(lead: Lead, today: string): number {
  return differenceInCalendarDays(new Date(today), new Date(lead.lastActivityAt));
}

export function isIdle(lead: Lead, today: string): boolean {
  return isOpenLead(lead.status) && idleDays(lead, today) > SLA_IDLE_DAYS;
}

export interface ChannelShare {
  channel: LeadChannel;
  count: number;
  pct: number;
}

/** Lead distribution per channel — surfaces concentration risk (§15.1). */
export function channelConcentration(leads: Lead[]): ChannelShare[] {
  const total = leads.length || 1;
  const counts = new Map<LeadChannel, number>();
  for (const l of leads) counts.set(l.channel, (counts.get(l.channel) ?? 0) + 1);
  return [...counts.entries()]
    .map(([channel, count]) => ({ channel, count, pct: Math.round((count / total) * 100) }))
    .sort((a, b) => b.count - a.count);
}

/** Of leads that reached a decision, how many qualified (graduated to a Deal). */
export function conversionRate(leads: Lead[]): number {
  const decided = leads.filter(
    (l) => l.status === "qualified" || l.status === "disqualified",
  ).length;
  const qualified = leads.filter((l) => l.status === "qualified").length;
  return decided ? Math.round((qualified / decided) * 100) : 0;
}
