import { Check, Receipt, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format";
import { milestoneProgress } from "@/lib/lifecycle";
import { todayWIB } from "@/lib/checkin";
import type { Milestone } from "@/types/odama";

export function MilestoneList({
  milestones,
  canManage,
  onToggle,
}: {
  milestones: Milestone[];
  canManage: boolean;
  onToggle: (id: string) => void;
}) {
  const today = todayWIB();
  const progress = milestoneProgress(milestones);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
        </div>
        <span className="text-xs text-muted-foreground">{progress}%</span>
      </div>

      {milestones.length === 0 && (
        <p className="text-sm text-muted-foreground">Belum ada milestone.</p>
      )}

      <ul className="space-y-1.5">
        {milestones.map((m) => {
          const overdue = !m.done && m.dueDate < today;
          return (
            <li key={m.id} className="flex items-center gap-3 rounded-md border border-border px-3 py-2">
              <button
                type="button"
                disabled={!canManage}
                onClick={() => onToggle(m.id)}
                aria-label={m.done ? "Tandai belum selesai" : "Tandai selesai"}
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors disabled:opacity-50",
                  m.done ? "border-success bg-success text-success-foreground" : "border-border hover:bg-muted",
                )}
              >
                {m.done && <Check className="h-3.5 w-3.5" />}
              </button>
              <span className={cn("flex-1 text-sm", m.done && "text-muted-foreground line-through")}>
                {m.name}
              </span>
              {m.invoiceTrigger && (
                <span title="Memicu invoice termin" className="text-muted-foreground">
                  <Receipt className="h-4 w-4" />
                </span>
              )}
              {overdue && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-danger">
                  <AlertTriangle className="h-3 w-3" /> overdue
                </span>
              )}
              <span className={cn("text-xs", overdue ? "text-danger" : "text-muted-foreground")}>
                {formatDate(m.dueDate, "MMM d")}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
