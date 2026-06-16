import { useNavigate } from "react-router-dom";
import { AlertTriangle, AlertOctagon, ChevronRight, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Alarm } from "@/lib/alarms";

export function AlarmList({ alarms }: { alarms: Alarm[] }) {
  const navigate = useNavigate();

  if (alarms.length === 0) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-success/30 bg-success/5 p-4 text-sm text-success">
        <ShieldCheck className="h-4 w-4" /> Tidak ada alarm aktif.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {alarms.map((a) => {
        const Icon = a.severity === "danger" ? AlertOctagon : AlertTriangle;
        const color = a.severity === "danger" ? "text-danger" : "text-warning";
        const border = a.severity === "danger" ? "border-danger/30 bg-danger/5" : "border-warning/30 bg-warning/5";
        return (
          <button
            key={a.id}
            onClick={() => a.to && navigate(a.to)}
            disabled={!a.to}
            className={cn(
              "flex w-full items-start gap-3 rounded-lg border p-3 text-left",
              border,
              a.to && "hover:brightness-95",
            )}
          >
            <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", color)} />
            <div className="min-w-0 flex-1">
              <p className={cn("text-sm font-medium", color)}>{a.title}</p>
              <p className="text-xs text-muted-foreground">{a.detail}</p>
            </div>
            {a.to && <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />}
          </button>
        );
      })}
    </div>
  );
}
