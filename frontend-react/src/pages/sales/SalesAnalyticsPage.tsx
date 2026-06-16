import { Target, Percent, Flame, TrendingDown, FileText, ShoppingCart, DollarSign } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { PageHeader } from "@/components/PageHeader";
import { MetricCard } from "@/components/MetricCard";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { useLeads } from "@/hooks/useLeads";
import { useQuotes, useOrders } from "@/hooks/useSales";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import {
  channelConcentration,
  conversionRate,
  isIdle,
  isOpenLead,
  CHANNEL_LABEL,
} from "@/lib/leads";
import { todayWIB } from "@/lib/checkin";
import { formatCurrency } from "@/lib/format";
import { companyById, userById } from "@/fixtures";
import type { Quote, Order } from "@/types";

export function SalesAnalyticsPage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const { data: leads } = useLeads();
  const { data: quotes } = useQuotes();
  const { data: orders } = useOrders();
  if (!canView(role, "sales_analytics")) return <NoAccessNotice />;
  const today = todayWIB();

  // ---- Sales scorecards (quote-to-cash) ----
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const avgOrder = orders.length ? Math.round(revenue / orders.length) : 0;

  // Monthly revenue from confirmed orders.
  const byMonth = new Map<string, number>();
  for (const o of orders) {
    const m = o.createdAt.slice(0, 7);
    byMonth.set(m, (byMonth.get(m) ?? 0) + o.total);
  }
  const monthly = [...byMonth.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, value]) => ({ month, value }));

  const topQuotes = [...quotes].sort((a, b) => b.total - a.total).slice(0, 5);
  const topOrders = [...orders].sort((a, b) => b.total - a.total).slice(0, 5);

  // ---- Lead funnel ----
  const channels = channelConcentration(leads);
  const dominant = channels[0];
  const conversion = conversionRate(leads);
  const idleCount = leads.filter((l) => isIdle(l, today)).length;
  const openValue = leads.filter((l) => isOpenLead(l.status)).reduce((s, l) => s + l.budgetUSD, 0);

  const lostReasons = new Map<string, number>();
  for (const l of leads) {
    if (l.status === "disqualified" && l.lostReason) {
      lostReasons.set(l.lostReason, (lostReasons.get(l.lostReason) ?? 0) + 1);
    }
  }

  return (
    <>
      <PageHeader title="Sales Analytics" description="Quotations, orders, revenue, dan funnel lead." />

      {/* Scorecards */}
      <div className="grid grid-cols-1 gap-4 tablet:grid-cols-2 desktop:grid-cols-4">
        <MetricCard label="Quotations" value={String(quotes.length)} icon={FileText} />
        <MetricCard label="Orders" value={String(orders.length)} icon={ShoppingCart} />
        <MetricCard label="Revenue" value={formatCurrency(revenue)} icon={DollarSign} />
        <MetricCard label="Average Order" value={formatCurrency(avgOrder)} icon={TrendingDown} />
      </div>

      {/* Monthly sales */}
      <Card className="mt-6">
        <CardHeader><CardTitle>Monthly Sales</CardTitle></CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthly} margin={{ left: -10, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} stroke="hsl(var(--muted-foreground))" />
                <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="hsl(var(--muted-foreground))" tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  formatter={(v: number) => formatCurrency(v)}
                  contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }}
                />
                <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Top quotations / orders */}
      <div className="mt-6 grid grid-cols-1 gap-6 desktop:grid-cols-2">
        <TopTable title="Top Quotations" rows={topQuotes} />
        <TopTable title="Top Sales Orders" rows={topOrders} />
      </div>

      {/* Lead funnel */}
      <h2 className="mb-3 mt-8 text-sm font-semibold text-muted-foreground">Lead funnel</h2>
      <div className="grid grid-cols-1 gap-4 tablet:grid-cols-2 desktop:grid-cols-4">
        <MetricCard label="Open pipeline" value={formatCurrency(openValue)} icon={Target} />
        <MetricCard label="Conversion" value={`${conversion}%`} icon={Percent} />
        <MetricCard label="Idle >7d" value={String(idleCount)} icon={Flame} />
        <MetricCard label={`Top channel (${dominant ? CHANNEL_LABEL[dominant.channel] : "—"})`} value={dominant ? `${dominant.pct}%` : "—"} icon={TrendingDown} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 desktop:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Channel concentration</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {channels.map((c) => (
              <div key={c.channel}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span>{CHANNEL_LABEL[c.channel]}</span>
                  <span className="text-muted-foreground">{c.count} lead · {c.pct}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className={c.pct > 60 ? "h-full rounded-full bg-danger" : "h-full rounded-full bg-primary"}
                    style={{ width: `${c.pct}%` }}
                  />
                </div>
              </div>
            ))}
            {dominant && dominant.pct > 60 && (
              <p className="text-xs text-danger">
                Konsentrasi {CHANNEL_LABEL[dominant.channel]} {dominant.pct}% — diversifikasi channel (PRD3 §15.1).
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Disqualify reasons</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {lostReasons.size === 0 ? (
              <p className="text-sm text-muted-foreground">Belum ada lead disqualified.</p>
            ) : (
              [...lostReasons.entries()].map(([reason, count]) => (
                <div key={reason} className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm">
                  <span>{reason}</span>
                  <span className="font-medium text-muted-foreground">{count}</span>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function TopTable({ title, rows }: { title: string; rows: (Quote | Order)[] }) {
  return (
    <Card>
      <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
      <CardContent>
        {rows.length === 0 ? (
          <p className="text-sm text-muted-foreground">Belum ada data.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th className="pb-2 font-medium">Customer</th>
                <th className="pb-2 font-medium">Salesperson</th>
                <th className="pb-2 text-right font-medium">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const company = companyById(r.companyId);
                const sales = company ? userById(company.ownerId) : undefined;
                return (
                  <tr key={r.id} className="border-b border-border/50 last:border-0">
                    <td className="py-2">{company?.name ?? "—"}</td>
                    <td className="py-2 text-muted-foreground">{sales?.name ?? "—"}</td>
                    <td className="py-2 text-right font-medium">{formatCurrency(r.total)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </CardContent>
    </Card>
  );
}
