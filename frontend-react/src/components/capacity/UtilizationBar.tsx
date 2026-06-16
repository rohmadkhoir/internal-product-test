import { cn } from "@/lib/cn";
import { CAPACITY_CAP, capacityLevel, type CapacityLevel } from "@/lib/capacity";

const COLOR: Record<CapacityLevel, string> = {
  free: "bg-muted-foreground/40",
  healthy: "bg-success",
  high: "bg-warning",
  overloaded: "bg-danger",
};

/** Horizontal utilization bar with the 120% cap marker (PRD3 §15.3). */
export function UtilizationBar({ util }: { util: number }) {
  const level = capacityLevel(util);
  // Scale so the cap (120%) sits at ~83% of the track, leaving headroom.
  const pct = Math.min((util / 144) * 100, 100);
  const capPct = (CAPACITY_CAP / 144) * 100;

  return (
    <div className="flex items-center gap-2">
      <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-muted">
        <div className={cn("h-full rounded-full", COLOR[level])} style={{ width: `${pct}%` }} />
        <div
          className="absolute top-0 h-full w-px bg-foreground/40"
          style={{ left: `${capPct}%` }}
          title="Cap 120%"
        />
      </div>
      <span
        className={cn(
          "w-12 shrink-0 text-right text-xs font-medium tabular-nums",
          level === "overloaded" && "text-danger",
          level === "high" && "text-warning",
        )}
      >
        {util}%
      </span>
    </div>
  );
}
