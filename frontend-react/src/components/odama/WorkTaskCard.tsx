import { Link } from "react-router-dom";
import { Lock, AlertTriangle } from "lucide-react";
import { Card, Avatar } from "@/components/ui";
import { StatusBadge } from "@/components/StatusBadge";
import { formatDate } from "@/lib/format";
import { memberById } from "@/fixtures/odama";
import { isPast } from "date-fns";
import type { WorkTask } from "@/types/odama";

export function WorkTaskCard({ task }: { task: WorkTask }) {
  const overdue = task.status !== "done" && isPast(new Date(`${task.deadline}T23:59:59`));

  return (
    <Link to={`/workspace/tasks/${task.id}`} className="block">
      <Card className="space-y-2 p-3 transition-shadow hover:shadow-md">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium leading-snug">{task.title}</p>
          {task.status === "blocked" && (
            <Lock className="h-4 w-4 shrink-0 text-danger" aria-label="Blocked" />
          )}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <StatusBadge status={task.priority} />
          {overdue && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-danger">
              <AlertTriangle className="h-3 w-3" /> overdue
            </span>
          )}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {formatDate(task.deadline, "MMM d")}
          </span>
          <div className="flex -space-x-1.5">
            {task.assigneeIds.map((id) => {
              const m = memberById(id);
              return m ? <Avatar key={id} name={m.name} size="sm" /> : null;
            })}
          </div>
        </div>
      </Card>
    </Link>
  );
}
