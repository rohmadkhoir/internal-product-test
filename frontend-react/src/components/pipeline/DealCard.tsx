import { Flame, FileSignature } from "lucide-react";
import { Card, Avatar, Badge } from "@/components/ui";
import { formatCurrency, formatDate } from "@/lib/format";
import { isRotting } from "@/lib/pipeline";
import { companyById, userById } from "@/fixtures";
import { useProposalsStore } from "@/stores/proposalsDataStore";
import type { Deal } from "@/types";

const PROPOSAL_BADGE: Record<string, "neutral" | "primary" | "success" | "danger"> = {
  draft: "neutral", sent: "primary", viewed: "primary", signed: "success", declined: "danger",
};

export function DealCard({ deal }: { deal: Deal }) {
  const owner = userById(deal.ownerId);
  const company = companyById(deal.companyId);
  const rotting = isRotting(deal);
  const proposal = useProposalsStore((s) => s.proposals.find((p) => p.dealId === deal.id));

  return (
    <Card className="cursor-pointer space-y-2 p-3 transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium leading-snug">{deal.name}</p>
        {rotting && (
          <span title="Idle — needs attention" className="shrink-0 text-danger">
            <Flame className="h-4 w-4" />
          </span>
        )}
      </div>
      <p className="text-sm font-semibold">{formatCurrency(deal.amount)}</p>
      <div className="flex flex-wrap items-center gap-1.5">
        {company?.name && <p className="text-xs text-muted-foreground">{company.name}</p>}
        {deal.leadId && (
          <Badge variant="neutral" className="text-[10px]">↗ dari lead</Badge>
        )}
        {proposal && (
          <Badge variant={PROPOSAL_BADGE[proposal.status] ?? "neutral"} className="text-[10px]">
            <FileSignature className="h-2.5 w-2.5" /> {proposal.status}
          </Badge>
        )}
      </div>
      <div className="flex items-center justify-between">
        <Badge variant="outline">{formatDate(deal.closeDate, "MMM d")}</Badge>
        {owner && <Avatar name={owner.name} size="sm" />}
      </div>
    </Card>
  );
}
