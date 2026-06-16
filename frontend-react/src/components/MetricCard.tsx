import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui";
import { NumberTicker } from "@/components/ui/number-ticker";
import { cn } from "@/lib/cn";

interface MetricCardProps {
  label: string;
  value: string;
  /** When set, the number animates (Magic UI NumberTicker). prefix/suffix wrap it. */
  animateValue?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delta?: number; // percentage, positive = up
  icon: LucideIcon;
}

export function MetricCard({ label, value, animateValue, prefix, suffix, decimals = 0, delta, icon: Icon }: MetricCardProps) {
  const positive = (delta ?? 0) >= 0;
  return (
    <Card>
      <CardContent className="flex items-start justify-between p-5">
        <div className="space-y-1.5">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-semibold tracking-tight">
            {animateValue !== undefined ? (
              <>{prefix}<NumberTicker value={animateValue} decimalPlaces={decimals} className="text-foreground dark:text-foreground" />{suffix}</>
            ) : (
              value
            )}
          </p>
          {delta !== undefined && (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 text-xs font-medium",
                positive ? "text-success" : "text-danger",
              )}
            >
              {positive ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" />
              )}
              {Math.abs(delta)}%
            </span>
          )}
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </span>
      </CardContent>
    </Card>
  );
}
