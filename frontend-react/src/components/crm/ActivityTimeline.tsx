import { Phone, Mail, Users, FileText, CheckSquare, type LucideIcon } from "lucide-react";
import { Avatar, Badge } from "@/components/ui";
import { fromNow } from "@/lib/format";
import { userById } from "@/fixtures";
import type { Activity, ActivityType } from "@/types";

const ICONS: Record<ActivityType, LucideIcon> = {
  call: Phone,
  email: Mail,
  meeting: Users,
  note: FileText,
  task: CheckSquare,
};

/** The universal record timeline (PRD §11). Renders any activities,
 *  newest first; works for a single record or the global feed. */
export function ActivityTimeline({ activities }: { activities: Activity[] }) {
  const sorted = [...activities].sort(
    (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt),
  );

  if (sorted.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        No activity yet.
      </p>
    );
  }

  return (
    <ol className="relative space-y-5 before:absolute before:left-[15px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-border">
      {sorted.map((a) => {
        const Icon = ICONS[a.type];
        const user = userById(a.userId);
        return (
          <li key={a.id} className="relative flex gap-3">
            <span className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground">
              <Icon className="h-4 w-4" aria-hidden />
            </span>
            <div className="min-w-0 flex-1 pt-1">
              <p className="text-sm">{a.summary}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <Badge variant="outline">{a.type}</Badge>
                {user && (
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Avatar name={user.name} size="sm" /> {user.name}
                  </span>
                )}
                <span className="text-xs text-muted-foreground">
                  · {fromNow(a.createdAt)}
                </span>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
