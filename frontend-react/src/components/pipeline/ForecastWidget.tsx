import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
import { formatCurrency } from "@/lib/format";
import { openPipeline, weightedForecast, wonTotal } from "@/lib/pipeline";
import type { Deal } from "@/types";

export function ForecastWidget({ deals }: { deals: Deal[] }) {
  const rows = [
    { label: "Won", value: wonTotal(deals), accent: "text-success" },
    { label: "Weighted forecast", value: weightedForecast(deals), accent: "text-foreground" },
    { label: "Open pipeline", value: openPipeline(deals), accent: "text-muted-foreground" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Forecast</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{r.label}</span>
            <span className={`text-sm font-semibold ${r.accent}`}>
              {formatCurrency(r.value)}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
