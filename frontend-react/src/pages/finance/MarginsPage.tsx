import { PageHeader } from "@/components/PageHeader";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { Card, CardContent } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import { projectMargins } from "@/fixtures/cashbook";
import { formatMoney } from "@/lib/currency";

export function MarginsPage() {
  const role = useWorkspaceStore((s) => s.member.role);
  if (!canView(role, "finance")) return <NoAccessNotice message="Real Margins hanya untuk Finance & Founder." />;

  const projects = projectMargins;
  const sum = (fn: (p: typeof projects[number]) => number) => projects.reduce((s, p) => s + fn(p), 0);

  const costTimesheet = (p: typeof projects[number]) => p.costTimesheet;
  const costOther = (p: typeof projects[number]) => p.costOther;
  const cost = (p: typeof projects[number]) => p.costTimesheet + p.costOther;
  const revFixed = (p: typeof projects[number]) => p.revenueFixed;
  const revOther = (p: typeof projects[number]) => p.revenueOther;
  const rev = (p: typeof projects[number]) => p.revenueFixed + p.revenueOther;
  const margin = (p: typeof projects[number]) => rev(p) - cost(p);

  const rows: { label: string; indent?: boolean; strong?: boolean; fn: (p: typeof projects[number]) => number; neg?: boolean }[] = [
    { label: "Costs", strong: true, fn: cost, neg: true },
    { label: "Timesheets", indent: true, fn: costTimesheet, neg: true },
    { label: "Other Costs", indent: true, fn: costOther, neg: true },
    { label: "Revenues", strong: true, fn: rev },
    { label: "Revenues (Fixed Price)", indent: true, fn: revFixed },
    { label: "Other Revenues", indent: true, fn: revOther },
    { label: "Margin", strong: true, fn: margin },
  ];

  const fmt = (n: number, neg?: boolean) => (neg && n > 0 ? `-${formatMoney(n, "IDR")}` : formatMoney(n, "IDR"));

  return (
    <>
      <PageHeader title="Real Margins" description="Pivot biaya vs pendapatan per proyek (Rupiah). Data agregat — 🔌 backend untuk realtime." />

      <Card>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="p-3 font-medium">Kategori</th>
                {projects.map((p) => <th key={p.projectId} className="p-3 text-right font-medium">{p.label}</th>)}
                <th className="p-3 text-right font-medium">Total</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className={cn("border-b border-border/50 last:border-0", r.strong && "bg-muted/30")}>
                  <td className={cn("p-3", r.indent && "pl-8 text-muted-foreground", r.strong && "font-semibold")}>{r.label}</td>
                  {projects.map((p) => (
                    <td key={p.projectId} className={cn("p-3 text-right tabular-nums", r.strong && "font-semibold", r.label === "Margin" && (margin(p) >= 0 ? "text-success" : "text-danger"))}>
                      {fmt(r.fn(p), r.neg)}
                    </td>
                  ))}
                  <td className={cn("p-3 text-right tabular-nums font-semibold", r.label === "Margin" && (sum(margin) >= 0 ? "text-success" : "text-danger"))}>
                    {fmt(sum(r.fn), r.neg)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </>
  );
}
