import { AlertTriangle, Clock } from "lucide-react";
import { Avatar, Badge } from "@/components/ui";
import { CATEGORY_LABEL, checkinHours } from "@/lib/checkin";
import { memberById, workProjectById } from "@/fixtures/odama";
import type { CheckIn } from "@/types/odama";

/** Full-text check-in (PRD 2 §8.5 — no AI summary). */
export function CheckInCard({ checkin }: { checkin: CheckIn }) {
  const member = memberById(checkin.memberId);

  return (
    <div className="rounded-lg border border-border p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {member && <Avatar name={member.name} size="sm" />}
          <div>
            <p className="text-sm font-medium">{member?.name}</p>
            <p className="text-xs text-muted-foreground">{member?.title}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {checkin.type === "lembur" && <Badge variant="warning">Lembur</Badge>}
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" /> {checkinHours(checkin)}h
          </span>
        </div>
      </div>

      <ul className="space-y-1.5">
        {checkin.entries.map((e, i) => (
          <li key={i} className="flex items-center gap-2 text-sm">
            <Badge variant="neutral">{CATEGORY_LABEL[e.category]}</Badge>
            <span className="flex-1">{e.taskName}</span>
            {e.projectId && (
              <span className="text-xs text-muted-foreground">
                {workProjectById(e.projectId)?.name}
              </span>
            )}
            <span className="text-xs font-medium">{e.hours}h</span>
          </li>
        ))}
      </ul>

      {checkin.hasBlocker && checkin.blockerNote && (
        <div className="mt-3 flex items-start gap-2 rounded-md bg-danger/5 p-2 text-sm text-danger">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{checkin.blockerNote}</span>
        </div>
      )}

      {checkin.estimate && (
        <p className="mt-2 text-xs text-muted-foreground">
          Estimasi: {checkin.estimate}
        </p>
      )}
    </div>
  );
}
