import { useState } from "react";
import {
  Globe, Users, Target, TrendingUp, Percent, DollarSign, UserPlus, FolderKanban,
  Gauge, ShieldCheck, Repeat, Heart, Star, Wallet, Receipt, PhoneCall, Coins, Medal,
} from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell, LabelList,
} from "recharts";
import { PageHeader } from "@/components/PageHeader";
import { MetricCard } from "@/components/MetricCard";
import { AlarmList } from "@/components/dashboard/AlarmList";
import { Card, CardContent, LoadingState } from "@/components/ui";
import { NumberTicker } from "@/components/ui/number-ticker";
import { BlurFade } from "@/components/ui/blur-fade";
import { cn } from "@/lib/cn";
import { useDeals, usePipelines, useCompanies } from "@/hooks/useCrm";
import { useLeads } from "@/hooks/useLeads";
import { useInvoices, usePayments } from "@/hooks/useSales";
import { useMembers, useWorkProjects } from "@/hooks/useOdama";
import { useAppointmentsStore } from "@/stores/appointmentsDataStore";
import { useAnalyticsStore } from "@/stores/analyticsDataStore";
import { useClientSuccessStore } from "@/stores/clientSuccessDataStore";
import { useCashbookStore } from "@/stores/cashbookDataStore";
import { projectMargins } from "@/fixtures/cashbook";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView, isDeliveryRole } from "@/lib/permissions";
import { buildAlarms } from "@/lib/alarms";
import { isProjectAtRisk } from "@/lib/lifecycle";
import { channelConcentration, CHANNEL_LABEL } from "@/lib/leads";
import { utilizationOf, CAPACITY_CAP } from "@/lib/capacity";
import { openPipeline, weightedForecast } from "@/lib/pipeline";
import { accountBalances, totalsByCurrency, accountCurrency } from "@/lib/cashbook";
import { retentionRate, reactivatedCount, retainedWithin, avgReviewScore, clvIDR } from "@/lib/clientSuccess";
import { formatMoney, toIDR } from "@/lib/currency";
import { formatCurrency } from "@/lib/format";
import { todayWIB } from "@/lib/checkin";
import type { LucideIcon } from "lucide-react";

const monthOf = (d: string) => d.slice(0, 7);
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const field = "h-9 rounded-md border border-input bg-background px-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function ExecutiveDashboardPage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const { data: deals, loading: l1 } = useDeals();
  const { loading: l2 } = usePipelines();
  const { data: leads } = useLeads();
  const { data: companies } = useCompanies();
  const { data: invoices } = useInvoices();
  const { data: payments } = usePayments();
  const { data: members } = useMembers();
  const { data: projects } = useWorkProjects();
  const appts = useAppointmentsStore((s) => s.appointments);
  const apptTypes = useAppointmentsStore((s) => s.types);
  const traffic = useAnalyticsStore((s) => s.entries);
  const clients = useClientSuccessStore((s) => s.records);
  const cashEntries = useCashbookStore((s) => s.entries);
  const cashOpening = useCashbookStore((s) => s.opening);

  const nowMonth = todayWIB().slice(0, 7);
  const [period, setPeriod] = useState(nowMonth);
  const [py, pm] = period.split("-").map(Number);

  if (l1 || l2) return <LoadingState />;
  if (!canView(role, "exec")) {
    return <Card><CardContent className="p-8 text-center text-sm text-muted-foreground">Owner Dashboard hanya untuk Founder.</CardContent></Card>;
  }

  const inPeriod = (d: string) => monthOf(d) === period;

  /* ---- Acquisition (period-scoped) ---- */
  const sortedTraffic = [...traffic].sort((a, b) => a.month.localeCompare(b.month));
  const periodTraffic = sortedTraffic.find((t) => t.month === period) ?? sortedTraffic[sortedTraffic.length - 1];
  const prevTraffic = sortedTraffic[sortedTraffic.indexOf(periodTraffic) - 1];
  const dribbbleInq = leads.filter((l) => l.channel === "dribbble" && inPeriod(l.createdAt)).length;
  const webInq = leads.filter((l) => l.channel === "web" && inPeriod(l.createdAt)).length;
  const discoveryType = apptTypes.find((t) => /discovery/i.test(t.name));
  const discoveryCalls = appts.filter((a) => a.typeId === discoveryType?.id && inPeriod(a.startAt)).length;
  const newInquiries = leads.filter((l) => inPeriod(l.createdAt)).length;

  /* ---- Sales ---- */
  const wonDeals = deals.filter((d) => d.stageId === "s_won");
  const lostDeals = deals.filter((d) => d.stageId === "s_lost");
  const dealsWon = wonDeals.length;
  const dealsWonPeriod = wonDeals.filter((d) => inPeriod(d.closeDate)).length;
  const winRate = wonDeals.length + lostDeals.length > 0 ? Math.round((wonDeals.length / (wonDeals.length + lostDeals.length)) * 100) : 0;
  const avgProjectValue = wonDeals.length ? Math.round(wonDeals.reduce((s, d) => s + d.amount, 0) / wonDeals.length) : 0;
  const newClients = companies.filter((c) => c.category === "customer" && inPeriod(c.createdAt)).length;

  /* ---- Forecast ---- */
  const wonValue = wonDeals.reduce((s, d) => s + d.amount, 0);
  const weighted = weightedForecast(deals);
  const openPipe = openPipeline(deals);

  /* ---- Delivery ---- */
  const activeProjects = projects.filter((p) => p.stage !== "closed").length;
  const deliveryMembers = members.filter((m) => isDeliveryRole(m.role));
  const teamUtil = deliveryMembers.length ? Math.round(deliveryMembers.reduce((s, m) => s + utilizationOf(m.id, projects), 0) / deliveryMembers.length) : 0;

  /* ---- Finance ---- */
  const monthlyRevenue = payments.filter((p) => inPeriod(p.date)).reduce((s, p) => s + toIDR(p.amount, p.currency), 0);
  const marginRev = projectMargins.reduce((s, p) => s + p.revenueFixed + p.revenueOther, 0);
  const marginCost = projectMargins.reduce((s, p) => s + p.costTimesheet + p.costOther, 0);
  const operatingMargin = marginRev ? Math.round(((marginRev - marginCost) / marginRev) * 100) : 0;
  const balances = accountBalances(cashEntries, cashOpening);
  const totals = totalsByCurrency(balances);
  const totalCashIDR = totals.idr + toIDR(totals.usd, "USD");
  const outIDR = cashEntries.filter((e) => e.direction === "out").reduce((s, e) => s + toIDR(e.amount, accountCurrency(e.account)), 0);
  const burnMonths = new Set(cashEntries.map((e) => monthOf(e.date))).size || 1;
  const cashRunway = outIDR > 0 ? Math.round((totalCashIDR / (outIDR / burnMonths)) * 10) / 10 : 0;

  /* ---- Clients ---- */
  const retention = retentionRate(clients);
  const reactivated = reactivatedCount(clients);
  const retained30 = retainedWithin(clients, 30);
  const reviewScore = avgReviewScore(clients);
  const clv = clvIDR(clients);

  /* ---- Funnel chart (horizontal) ---- */
  const funnel = [
    { name: "Inquiries", value: newInquiries, fill: "hsl(var(--primary))" },
    { name: "Discovery", value: discoveryCalls, fill: "hsl(var(--warning))" },
    { name: "Deals Won", value: dealsWonPeriod, fill: "hsl(var(--success))" },
  ];
  const channelData = channelConcentration(leads).map((c) => ({ name: CHANNEL_LABEL[c.channel], value: c.count }));

  /* ---- Alarms ---- */
  const today = todayWIB();
  const overdue = invoices.filter((i) => i.paymentStatus === "overdue");
  const overdueIDR = overdue.reduce((s, i) => s + toIDR(i.total - i.amountPaid, i.currency), 0);
  const overloaded = members.filter((m) => utilizationOf(m.id, projects) > CAPACITY_CAP);
  const atRiskCount = projects.filter((p) => isProjectAtRisk(p, today)).length;
  const alarms = buildAlarms({ overdueArCount: overdue.length, overdueArIDR: overdueIDR, overloadCount: overloaded.length, overloadNames: overloaded.map((m) => m.name), atRiskCount });

  const delta = (a?: number, b?: number) => (a && b ? Math.round(((a - b) / b) * 100) : undefined);

  return (
    <>
      <PageHeader
        title="Owner Dashboard"
        description="Health bisnis end-to-end — semua angka diturunkan dari data Altab."
        actions={
          <div className="flex items-center gap-2">
            <select className={cn(field)} value={pm} onChange={(e) => setPeriod(`${py}-${String(Number(e.target.value)).padStart(2, "0")}`)} aria-label="Bulan">
              {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
            </select>
            <select className={cn(field)} value={py} onChange={(e) => setPeriod(`${e.target.value}-${String(pm).padStart(2, "0")}`)} aria-label="Tahun">
              {[py - 1, py, py + 1].map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
        }
      />

      <AlarmList alarms={alarms} />

      {/* Acquisition KPI row (fills width) */}
      <H>Acquisition & Marketing</H>
      <BlurFade delay={0.05}>
        <div className="grid grid-cols-2 gap-4 tablet:grid-cols-3 desktop:grid-cols-5">
          <MetricCard label="Website Visits" value="" animateValue={periodTraffic?.visits ?? 0} icon={Globe} delta={delta(periodTraffic?.visits, prevTraffic?.visits)} />
          <MetricCard label="Unique Users" value="" animateValue={periodTraffic?.uniqueUsers ?? 0} icon={Users} delta={delta(periodTraffic?.uniqueUsers, prevTraffic?.uniqueUsers)} />
          <MetricCard label="Dribbble Inquiries" value="" animateValue={dribbbleInq} icon={Target} />
          <MetricCard label="Website Inquiries" value="" animateValue={webInq} icon={Globe} />
          <MetricCard label="Discovery Calls" value="" animateValue={discoveryCalls} icon={PhoneCall} />
        </div>
      </BlurFade>

      {/* Sales KPI row (fills width: 4 cols, no gap) */}
      <H>Sales</H>
      <BlurFade delay={0.1}>
        <div className="grid grid-cols-2 gap-4 desktop:grid-cols-4">
          <MetricCard label="Deals Won" value="" animateValue={dealsWon} icon={TrendingUp} />
          <MetricCard label="Win Rate" value="" animateValue={winRate} suffix="%" icon={Percent} />
          <MetricCard label="Average Project Value" value={formatCurrency(avgProjectValue)} icon={DollarSign} />
          <MetricCard label="New Clients" value="" animateValue={newClients} icon={UserPlus} />
        </div>
      </BlurFade>

      {/* Two-column: Acquisition Funnel (45%) + Forecast/Key Performance (55%) */}
      <BlurFade delay={0.15}>
        <div className="mt-6 grid grid-cols-1 gap-5 desktop:grid-cols-12">
          {/* Left: Acquisition Funnel */}
          <Accent color="primary" className="desktop:col-span-5">
            <p className="mb-3 text-sm font-semibold">Acquisition Funnel · {MONTHS[pm - 1]} {py}</p>
            <div className="mb-4 grid grid-cols-3 gap-3">
              <Mini icon={Target} value={newInquiries} label="New Inquiries" />
              <Mini icon={PhoneCall} value={discoveryCalls} label="New Discovery" />
              <Mini icon={Medal} value={dealsWonPeriod} label="New Deals Won" />
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={funnel} layout="vertical" margin={{ left: 16, right: 28 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} width={72} fontSize={12} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip cursor={{ fill: "hsl(var(--muted))" }} contentStyle={tooltipStyle} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {funnel.map((f, i) => <Cell key={i} fill={f.fill} />)}
                    <LabelList dataKey="value" position="right" fontSize={12} fill="hsl(var(--foreground))" />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
              {funnel.map((f) => <span key={f.name} className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: f.fill }} /> {f.name}</span>)}
              <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm bg-primary/40" /> per channel: {channelData[0]?.name} {channelData[0]?.value}</span>
            </div>
          </Accent>

          {/* Right column */}
          <div className="space-y-5 desktop:col-span-7">
            {/* Forecast */}
            <Accent color="warning">
              <p className="mb-3 text-sm font-semibold">Forecast · Next 30 Days</p>
              <div className="grid grid-cols-3 gap-3 text-center">
                <Forecast label="Won" value={formatCurrency(wonValue)} />
                <Forecast label="Weighted forecast" value={formatCurrency(weighted)} />
                <Forecast label="Open pipeline" value={formatCurrency(openPipe)} />
              </div>
            </Accent>

            {/* Key Business Performance */}
            <Accent color="foreground">
              <p className="mb-3 text-sm font-semibold">Key Business Performance</p>
              <p className="mb-2 text-xs font-medium text-muted-foreground">Clients & Retention</p>
              <div className="mb-4 grid grid-cols-2 gap-3 tablet:grid-cols-5">
                <Mini icon={ShieldCheck} value={retention} suffix="%" label="Retention" />
                <Mini icon={Repeat} value={reactivated} label="Reactivated" />
                <Mini icon={Heart} value={retained30} label="Retained ≤30d" />
                <Mini icon={Star} value={reviewScore} suffix="/5" decimals={1} label="Review" />
                <MiniText icon={Coins} value={formatMoney(clv, "IDR")} label="CLV" />
              </div>
              <p className="mb-2 text-xs font-medium text-muted-foreground">Delivery & Finance</p>
              <div className="grid grid-cols-2 gap-3 tablet:grid-cols-5">
                <Mini icon={FolderKanban} value={activeProjects} label="Active Proj" />
                <Mini icon={Gauge} value={teamUtil} suffix="%" label="Utilization" />
                <MiniText icon={Receipt} value={formatMoney(monthlyRevenue, "IDR")} label="Revenue" />
                <Mini icon={Percent} value={operatingMargin} suffix="%" label="Op. Margin" />
                <Mini icon={Wallet} value={cashRunway} suffix=" bln" decimals={1} label="Runway" />
              </div>
            </Accent>
          </div>
        </div>
      </BlurFade>
    </>
  );
}

const tooltipStyle = { background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 };
const ACCENT: Record<string, string> = { primary: "border-t-primary", warning: "border-t-warning", foreground: "border-t-foreground/70", success: "border-t-success" };

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-2 mt-6 text-sm font-semibold text-muted-foreground">{children}</h2>;
}
function Accent({ color, className, children }: { color: keyof typeof ACCENT | string; className?: string; children: React.ReactNode }) {
  return (
    <Card className={cn("border-t-4", ACCENT[color] ?? "border-t-primary", className)}>
      <CardContent className="p-5">{children}</CardContent>
    </Card>
  );
}
function Mini({ icon: Icon, value, suffix, decimals = 0, label }: { icon: LucideIcon; value: number; suffix?: string; decimals?: number; label: string }) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-border p-3 text-center">
      <Icon className="mb-1 h-4 w-4 text-muted-foreground" />
      <p className="text-xl font-bold leading-none">
        <NumberTicker value={value} decimalPlaces={decimals} className="text-foreground dark:text-foreground" />{suffix}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
function MiniText({ icon: Icon, value, label }: { icon: LucideIcon; value: string; label: string }) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-border p-3 text-center">
      <Icon className="mb-1 h-4 w-4 text-muted-foreground" />
      <p className="text-sm font-bold leading-tight">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
function Forecast({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border p-4">
      <p className="text-lg font-bold">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
