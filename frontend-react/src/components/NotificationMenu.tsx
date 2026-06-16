import { useState } from "react";
import { Bell, Lock, AlertTriangle } from "lucide-react";
import { fromNow } from "@/lib/format";
import { useWorkNotifications } from "@/hooks/useOdama";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import type { WorkNotificationType } from "@/types/odama";

const ICON: Record<WorkNotificationType, typeof Lock> = {
  blocked: Lock,
  overdue: AlertTriangle,
};

/** In-app notifications for the current member (PRD 2 §5.1 / §10). */
export function NotificationMenu() {
  const member = useWorkspaceStore((s) => s.member);
  const { data: all } = useWorkNotifications();
  const [open, setOpen] = useState(false);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  const mine = all.filter((n) => n.memberId === member.id);
  const unread = mine.filter((n) => !n.read && !readIds.has(n.id)).length;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
        aria-label={`Notifikasi (${unread} belum dibaca)`}
      >
        <Bell className="h-5 w-5" />
        {unread > 0 && (
          <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-medium text-danger-foreground">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-50 mt-2 w-80 rounded-lg border border-border bg-popover shadow-lg">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <span className="text-sm font-medium">Notifikasi</span>
              {mine.length > 0 && (
                <button
                  className="text-xs text-primary hover:underline"
                  onClick={() => setReadIds(new Set(mine.map((n) => n.id)))}
                >
                  Tandai dibaca
                </button>
              )}
            </div>
            <ul className="max-h-80 overflow-y-auto py-1">
              {mine.length === 0 && (
                <li className="px-4 py-8 text-center text-sm text-muted-foreground">
                  Tidak ada notifikasi
                </li>
              )}
              {mine.map((n) => {
                const Icon = ICON[n.type];
                const isUnread = !n.read && !readIds.has(n.id);
                return (
                  <li
                    key={n.id}
                    className={`flex gap-3 px-4 py-2.5 ${isUnread ? "bg-muted/40" : ""}`}
                  >
                    <Icon
                      className={`mt-0.5 h-4 w-4 shrink-0 ${n.type === "blocked" ? "text-danger" : "text-warning"}`}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{n.title}</p>
                      <p className="text-xs text-muted-foreground">{n.body}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {fromNow(n.createdAt)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
