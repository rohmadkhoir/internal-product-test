import { useState } from "react";
import { Trash2, Globe, Users } from "lucide-react";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend,
} from "recharts";
import { PageHeader } from "@/components/PageHeader";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { MetricCard } from "@/components/MetricCard";
import {
  Card, CardHeader, CardTitle, CardContent, Button, Input, DataTable, EmptyState, type Column,
} from "@/components/ui";
import { useAnalyticsStore } from "@/stores/analyticsDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import type { TrafficEntry } from "@/types/analytics";

const thisMonth = () => new Date().toISOString().slice(0, 7);

export function WebAnalyticsPage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const { entries, addEntry, deleteEntry } = useAnalyticsStore();
  const [form, setForm] = useState({ month: thisMonth(), visits: 0, uniqueUsers: 0 });

  if (!canView(role, "sales_analytics")) return <NoAccessNotice />;

  const sorted = [...entries].sort((a, b) => a.month.localeCompare(b.month));
  const current = sorted[sorted.length - 1];
  const prev = sorted[sorted.length - 2];
  const delta = (a?: number, b?: number) => (a && b ? Math.round(((a - b) / b) * 100) : undefined);

  const save = () => {
    if (!form.month || form.visits <= 0) return;
    addEntry(form);
    setForm({ month: thisMonth(), visits: 0, uniqueUsers: 0 });
  };

  const columns: Column<TrafficEntry>[] = [
    { key: "month", header: "Bulan", sortable: true, sortValue: (e) => e.month, render: (e) => e.month },
    { key: "visits", header: "Visits", className: "text-right", render: (e) => e.visits.toLocaleString("id-ID") },
    { key: "unique", header: "Unique users", className: "text-right", render: (e) => e.uniqueUsers.toLocaleString("id-ID") },
    { key: "actions", header: "", className: "text-right", render: (e) => <Button size="icon" variant="ghost" onClick={() => deleteEntry(e.id)} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button> },
  ];

  return (
    <>
      <PageHeader title="Web Analytics" description="Traffic situs (visits & unique users) per bulan. Sumber nyata = Google Analytics (🔌 backend); di sini entry manual." />

      <div className="mb-4 grid grid-cols-1 gap-4 tablet:grid-cols-2">
        <MetricCard label="Website Visits (bln ini)" value={(current?.visits ?? 0).toLocaleString("id-ID")} icon={Globe} delta={delta(current?.visits, prev?.visits)} />
        <MetricCard label="Unique Users (bln ini)" value={(current?.uniqueUsers ?? 0).toLocaleString("id-ID")} icon={Users} delta={delta(current?.uniqueUsers, prev?.uniqueUsers)} />
      </div>

      <Card className="mb-4">
        <CardHeader><CardTitle>Traffic trend</CardTitle></CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={sorted} margin={{ left: -10, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} stroke="hsl(var(--muted-foreground))" />
                <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--popover))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }} />
                <Legend />
                <Line type="monotone" dataKey="visits" name="Visits" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="uniqueUsers" name="Unique" stroke="hsl(var(--warning))" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-4">
        <CardContent className="flex flex-wrap items-end gap-3 p-4">
          <div className="space-y-1.5"><label className="text-xs text-muted-foreground">Bulan</label><Input type="month" value={form.month} onChange={(e) => setForm((f) => ({ ...f, month: e.target.value }))} /></div>
          <div className="space-y-1.5"><label className="text-xs text-muted-foreground">Visits</label><Input type="number" min={0} value={form.visits || ""} onChange={(e) => setForm((f) => ({ ...f, visits: Number(e.target.value) }))} /></div>
          <div className="space-y-1.5"><label className="text-xs text-muted-foreground">Unique users</label><Input type="number" min={0} value={form.uniqueUsers || ""} onChange={(e) => setForm((f) => ({ ...f, uniqueUsers: Number(e.target.value) }))} /></div>
          <Button onClick={save}>Simpan bulan</Button>
        </CardContent>
      </Card>

      <DataTable columns={columns} rows={sorted} getRowId={(e) => e.id} empty={<EmptyState title="Belum ada data traffic" />} pageSize={12} />
    </>
  );
}
