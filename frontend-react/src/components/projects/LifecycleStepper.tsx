import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { STAGES, STAGE_LABEL, stageIndex } from "@/lib/lifecycle";
import type { ProjectStage } from "@/types/odama";

/** Horizontal 7-stage stepper (PRD3 §15.2). Highlights current; ticks passed. */
export function LifecycleStepper({ stage }: { stage: ProjectStage }) {
  const current = stageIndex(stage);

  return (
    <div className="flex items-center gap-1 overflow-x-auto pb-1">
      {STAGES.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={s} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full border text-xs font-medium",
                  done && "border-success bg-success text-success-foreground",
                  active && "border-primary bg-primary text-primary-foreground",
                  !done && !active && "border-border bg-muted text-muted-foreground",
                )}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <span
                className={cn(
                  "whitespace-nowrap text-[10px]",
                  active ? "font-medium text-foreground" : "text-muted-foreground",
                )}
              >
                {STAGE_LABEL[s]}
              </span>
            </div>
            {i < STAGES.length - 1 && (
              <span className={cn("mx-1 h-px w-6 shrink-0", done ? "bg-success" : "bg-border")} />
            )}
          </div>
        );
      })}
    </div>
  );
}
