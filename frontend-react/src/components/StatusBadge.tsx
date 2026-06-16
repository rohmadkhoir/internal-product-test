import { Badge, type BadgeProps } from "@/components/ui";

type Variant = NonNullable<BadgeProps["variant"]>;

/** Single source of truth for status → {label, color} across every module. */
const MAP: Record<string, { label: string; variant: Variant }> = {
  // Lifecycle stage
  subscriber: { label: "Subscriber", variant: "neutral" },
  lead: { label: "Lead", variant: "neutral" },
  mql: { label: "MQL", variant: "primary" },
  sql: { label: "SQL", variant: "primary" },
  opportunity: { label: "Opportunity", variant: "warning" },
  customer: { label: "Customer", variant: "success" },
  // Quote
  draft: { label: "Draft", variant: "neutral" },
  sent: { label: "Sent", variant: "primary" },
  accepted: { label: "Accepted", variant: "success" },
  declined: { label: "Declined", variant: "danger" },
  expired: { label: "Expired", variant: "neutral" },
  // Order
  open: { label: "Open", variant: "primary" },
  fulfilled: { label: "Fulfilled", variant: "success" },
  cancelled: { label: "Cancelled", variant: "neutral" },
  // Lead pipeline (qualification) + Deal pipeline (closing) share this map
  new: { label: "New", variant: "primary" },
  contacted: { label: "Contacted", variant: "warning" },
  qualified: { label: "Qualified", variant: "success" },
  disqualified: { label: "Disqualified", variant: "danger" },
  proposal: { label: "Proposal", variant: "warning" },
  negotiation: { label: "Negotiation", variant: "warning" },
  won: { label: "Won", variant: "success" },
  lost: { label: "Lost", variant: "danger" },
  // Proposal e-sign
  viewed: { label: "Viewed", variant: "primary" },
  signed: { label: "Signed", variant: "success" },
  // Recruitment (ATS)
  applied: { label: "Applied", variant: "neutral" },
  screened: { label: "Screened", variant: "primary" },
  challenge: { label: "Challenge", variant: "primary" },
  interview: { label: "Interview", variant: "warning" },
  offer: { label: "Offer", variant: "warning" },
  hired: { label: "Hired", variant: "success" },
  // Invoice / payment status
  partial: { label: "Partial", variant: "warning" },
  paid: { label: "Paid", variant: "success" },
  overdue: { label: "Overdue", variant: "danger" },
  // Project
  active: { label: "Active", variant: "primary" },
  on_hold: { label: "On hold", variant: "warning" },
  completed: { label: "Completed", variant: "success" },
  // Task
  todo: { label: "To do", variant: "neutral" },
  in_progress: { label: "In progress", variant: "primary" },
  review: { label: "Review", variant: "warning" },
  done: { label: "Done", variant: "success" },
  blocked: { label: "Blocked", variant: "danger" },
  // Leave request (Odama cuti)
  pending: { label: "Pending", variant: "warning" },
  approved: { label: "Approved", variant: "success" },
  rejected: { label: "Rejected", variant: "danger" },
  // Priority
  low: { label: "Low", variant: "neutral" },
  medium: { label: "Medium", variant: "warning" },
  high: { label: "High", variant: "danger" },
};

export function StatusBadge({ status }: { status: string }) {
  const entry = MAP[status] ?? { label: status, variant: "neutral" as Variant };
  return <Badge variant={entry.variant}>{entry.label}</Badge>;
}
