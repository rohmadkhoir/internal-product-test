import { Flame } from "lucide-react";
import { Card, Avatar, Badge } from "@/components/ui";
import { formatCurrency } from "@/lib/format";
import { CHANNEL_LABEL, idleDays, isIdle } from "@/lib/leads";
import { todayWIB } from "@/lib/checkin";
import { memberById } from "@/fixtures/odama";
import type { Lead } from "@/types/leads";

export function LeadCard({ lead }: { lead: Lead }) {
  const today = todayWIB();
  const idle = isIdle(lead, today);
  const owner = memberById(lead.ownerId);

  return (
    <Card className="space-y-2 p-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{lead.company}</p>
          <p className="truncate text-xs text-muted-foreground">{lead.contactName}</p>
        </div>
        {idle && (
          <span title={`Idle ${idleDays(lead, today)} hari — SLA breach`} className="shrink-0 text-danger">
            <Flame className="h-4 w-4" />
          </span>
        )}
      </div>
      <p className="text-sm font-semibold">{formatCurrency(lead.budgetUSD)}</p>
      <div className="flex flex-wrap items-center gap-1.5">
        <Badge variant="primary">{CHANNEL_LABEL[lead.channel]}</Badge>
        <Badge variant="neutral">{lead.service}</Badge>
      </div>
      {lead.lostReason && (
        <p className="text-xs italic text-danger">“{lead.lostReason}”</p>
      )}
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{lead.theme}</span>
        {owner && <Avatar name={owner.name} size="sm" />}
      </div>
    </Card>
  );
}
