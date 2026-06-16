import { useEffect, useState } from "react";
import { Pencil, Star, Repeat, ShieldCheck, Heart } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { MetricCard } from "@/components/MetricCard";
import {
  Button, Badge, Input, Modal, DataTable, EmptyState, type Column,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { useClientSuccessStore } from "@/stores/clientSuccessDataStore";
import { useCompanies } from "@/hooks/useCrm";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import { retentionRate, reactivatedCount, retainedWithin, avgReviewScore, clvIDR } from "@/lib/clientSuccess";
import { formatMoney } from "@/lib/currency";
import { formatDate } from "@/lib/format";
import type { ClientSuccess, RenewalStatus } from "@/types/clientSuccess";

const field = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const STATUS_VARIANT: Record<RenewalStatus, "success" | "danger" | "primary"> = { active: "success", churned: "danger", reactivated: "primary" };

export function ClientSuccessPage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const stored = useClientSuccessStore((s) => s.records);
  const { data: companies } = useCompanies();
  const [edit, setEdit] = useState<ClientSuccess | null>(null);

  if (!canView(role, "crm")) return <NoAccessNotice message="Client Success untuk Sales, Lead PM, HR & Founder." />;

  // List terisi otomatis dari setiap Company berkategori "customer" (= client).
  // Company tanpa data success dapat record default (active, belum direview).
  const records: ClientSuccess[] = companies
    .filter((c) => (c.category ?? "customer") === "customer")
    .map((c) => stored.find((r) => r.companyId === c.id) ?? {
      companyId: c.id,
      firstEngaged: c.createdAt,
      renewalStatus: "active" as const,
      totalRevenueIDR: 0,
    });

  const name = (id: string) => companies.find((c) => c.id === id)?.name ?? id;

  const columns: Column<ClientSuccess>[] = [
    { key: "client", header: "Client", sortable: true, sortValue: (r) => name(r.companyId), render: (r) => <span className="font-medium">{name(r.companyId)}</span> },
    { key: "status", header: "Status", render: (r) => <Badge variant={STATUS_VARIANT[r.renewalStatus]}>{r.renewalStatus}</Badge> },
    { key: "review", header: "Review", render: (r) => r.reviewScore ? <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 text-warning" /> {r.reviewScore}/5</span> : "—" },
    { key: "renew", header: "Last renewal", render: (r) => r.lastRenewal ? formatDate(r.lastRenewal) : "—" },
    { key: "rev", header: "Lifetime rev", className: "text-right", sortable: true, sortValue: (r) => r.totalRevenueIDR, render: (r) => formatMoney(r.totalRevenueIDR, "IDR") },
    { key: "actions", header: "", className: "text-right", render: (r) => <Button size="sm" variant="outline" onClick={() => setEdit(r)}><Pencil className="h-3.5 w-3.5" /> Edit</Button> },
  ];

  return (
    <>
      <PageHeader title="Client Success" description="Retensi, reaktivasi, review, & lifetime value client. Memberi data valid ke Owner Dashboard." />

      <div className="mb-6 grid grid-cols-2 gap-3 tablet:grid-cols-3 desktop:grid-cols-5">
        <MetricCard label="Retention Rate" value={`${retentionRate(records)}%`} icon={ShieldCheck} />
        <MetricCard label="Reactivated" value={String(reactivatedCount(records))} icon={Repeat} />
        <MetricCard label="Retained ≤30d" value={String(retainedWithin(records, 30))} icon={Heart} />
        <MetricCard label="Review Score" value={`${avgReviewScore(records)}/5`} icon={Star} />
        <MetricCard label="Avg CLV" value={formatMoney(clvIDR(records), "IDR")} icon={Heart} />
      </div>

      <DataTable columns={columns} rows={records} getRowId={(r) => r.companyId} empty={<EmptyState title="Belum ada client" />} pageSize={12} />

      <EditModal record={edit} clientName={edit ? name(edit.companyId) : ""} onClose={() => setEdit(null)} />
    </>
  );
}

function EditModal({ record, clientName, onClose }: { record: ClientSuccess | null; clientName: string; onClose: () => void }) {
  const addRecord = useClientSuccessStore((s) => s.addRecord); // upsert by companyId
  const [form, setForm] = useState({ renewalStatus: "active" as RenewalStatus, reviewScore: 5, lastRenewal: "", totalRevenueIDR: 0 });

  useEffect(() => {
    if (record) setForm({ renewalStatus: record.renewalStatus, reviewScore: record.reviewScore ?? 5, lastRenewal: record.lastRenewal ?? "", totalRevenueIDR: record.totalRevenueIDR });
  }, [record]);

  if (!record) return null;
  const save = () => {
    addRecord({ ...record, renewalStatus: form.renewalStatus, reviewScore: form.reviewScore, lastRenewal: form.lastRenewal || undefined, totalRevenueIDR: form.totalRevenueIDR });
    onClose();
  };

  return (
    <Modal open={!!record} onClose={onClose} title={`Client Success — ${clientName}`}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Status renewal</label>
            <select className={cn(field)} value={form.renewalStatus} onChange={(e) => setForm((f) => ({ ...f, renewalStatus: e.target.value as RenewalStatus }))}>
              <option value="active">Active</option><option value="reactivated">Reactivated</option><option value="churned">Churned</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Review score (1–5)</label>
            <select className={cn(field)} value={form.reviewScore} onChange={(e) => setForm((f) => ({ ...f, reviewScore: Number(e.target.value) }))}>
              {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>
        <div className="space-y-1.5"><label className="text-sm font-medium">Last renewal</label><Input type="date" value={form.lastRenewal} onChange={(e) => setForm((f) => ({ ...f, lastRenewal: e.target.value }))} /></div>
        <div className="space-y-1.5"><label className="text-sm font-medium">Lifetime revenue (IDR)</label><Input type="number" min={0} value={form.totalRevenueIDR || ""} onChange={(e) => setForm((f) => ({ ...f, totalRevenueIDR: Number(e.target.value) }))} /></div>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={save}>Simpan</Button>
        </div>
      </div>
    </Modal>
  );
}
