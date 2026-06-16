import { useState } from "react";
import { Plus, Check, X, Pencil, Trash2, Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { RequestFormModal } from "@/components/approvals/RequestFormModal";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Button,
  Badge,
  Avatar,
  Input,
  DataTable,
  EmptyState,
  ConfirmDialog,
  type Column,
} from "@/components/ui";
import { useApprovals } from "@/hooks/useApprovals";
import { useApprovalsStore } from "@/stores/approvalsDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import { cn } from "@/lib/cn";
import { approverTier, TYPE_LABEL, TIER_LABEL } from "@/lib/doa";
import { formatMoney } from "@/lib/currency";
import { formatDate } from "@/lib/format";
import { memberById } from "@/fixtures/odama";
import type { ApprovalRequest, ApprovalType } from "@/types/approvals";

const field = "h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const TYPES: ApprovalType[] = ["discount", "reimburse", "freelance", "self_dev"];

export function ApprovalsPage() {
  const me = useWorkspaceStore((s) => s.member);
  const { data: requests } = useApprovals();
  const decide = useApprovalsStore((s) => s.decide);
  const deleteRequest = useApprovalsStore((s) => s.deleteRequest);

  const canApproveRole = canView(me.role, "approvals"); // hr & founder
  const [formFor, setFormFor] = useState<ApprovalRequest | "new" | null>(null);
  const [delFor, setDelFor] = useState<ApprovalRequest | null>(null);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [type, setType] = useState("all");

  const term = q.trim().toLowerCase();
  const rows = requests.filter((r) => {
    if (status !== "all" && r.status !== status) return false;
    if (type !== "all" && r.type !== type) return false;
    if (!term) return true;
    const requester = memberById(r.requesterId)?.name ?? "";
    return r.title.toLowerCase().includes(term) || requester.toLowerCase().includes(term);
  });

  const columns: Column<ApprovalRequest>[] = [
    { key: "type", header: "Tipe", sortable: true, sortValue: (r) => r.type, render: (r) => <Badge variant="neutral">{TYPE_LABEL[r.type]}</Badge> },
    {
      key: "title", header: "Pengajuan", sortable: true, sortValue: (r) => r.title,
      render: (r) => (
        <div>
          <p className="font-medium">{r.title}</p>
          <p className="text-xs text-muted-foreground">{TIER_LABEL[approverTier(r.type, r.amountIDR)]}</p>
        </div>
      ),
    },
    {
      key: "requester", header: "Pemohon",
      render: (r) => {
        const m = memberById(r.requesterId);
        return m ? <span className="flex items-center gap-2"><Avatar name={m.name} size="sm" /> {m.name}</span> : "—";
      },
    },
    { key: "amount", header: "Nominal", sortable: true, sortValue: (r) => r.amountIDR, render: (r) => formatMoney(r.amountIDR, "IDR") },
    { key: "date", header: "Tanggal", sortable: true, sortValue: (r) => r.createdAt, render: (r) => <span className="text-muted-foreground">{formatDate(r.createdAt)}</span> },
    { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
    {
      key: "actions", header: "", className: "text-right",
      render: (r) => {
        const isMine = r.requesterId === me.id;
        const canDecide = canApproveRole && !isMine && r.status === "pending";
        const canEdit = isMine && r.status === "pending";
        return (
          <div className="flex justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
            {canDecide && (
              <>
                <Button size="sm" variant="outline" onClick={() => decide(r.id, false, me.id)}><X className="h-3.5 w-3.5" /> Tolak</Button>
                <Button size="sm" onClick={() => decide(r.id, true, me.id)}><Check className="h-3.5 w-3.5" /> Setujui</Button>
              </>
            )}
            {canEdit && (
              <>
                <Button size="icon" variant="ghost" onClick={() => setFormFor(r)} aria-label="Edit"><Pencil className="h-4 w-4" /></Button>
                <Button size="icon" variant="ghost" onClick={() => setDelFor(r)} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
              </>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <>
      <PageHeader
        title="Approvals"
        description={canApproveRole ? "Ajukan & putuskan (HR/Founder). Routing DOA otomatis." : "Ajukan request — keputusan oleh HR/Founder."}
        actions={<Button onClick={() => setFormFor("new")}><Plus className="h-4 w-4" /> Ajukan</Button>}
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="relative min-w-48 flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari judul / pemohon…" className="pl-8" />
        </div>
        <select className={cn(field)} value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter status">
          <option value="all">Semua status</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
        <select className={cn(field)} value={type} onChange={(e) => setType(e.target.value)} aria-label="Filter tipe">
          <option value="all">Semua tipe</option>
          {TYPES.map((t) => <option key={t} value={t}>{TYPE_LABEL[t]}</option>)}
        </select>
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(r) => r.id}
        empty={<EmptyState title="Tidak ada pengajuan" description="Ubah filter atau buat pengajuan baru." />}
        pageSize={12}
        selectable
        csvFilename="approvals"
        csvColumns={[
          { header: "Tipe", value: (r) => TYPE_LABEL[r.type] },
          { header: "Pengajuan", value: (r) => r.title },
          { header: "Tier", value: (r) => TIER_LABEL[approverTier(r.type, r.amountIDR)] },
          { header: "Pemohon", value: (r) => memberById(r.requesterId)?.name ?? "" },
          { header: "Nominal", value: (r) => r.amountIDR },
          { header: "Tanggal", value: (r) => formatDate(r.createdAt) },
          { header: "Status", value: (r) => r.status },
        ]}
      />

      <RequestFormModal
        open={formFor !== null}
        onClose={() => setFormFor(null)}
        request={formFor && formFor !== "new" ? formFor : undefined}
      />
      <ConfirmDialog
        open={!!delFor}
        onClose={() => setDelFor(null)}
        onConfirm={() => { if (delFor) deleteRequest(delFor.id); setDelFor(null); }}
        title="Hapus pengajuan?"
        message={delFor ? `"${delFor.title}" akan dihapus.` : ""}
      />
    </>
  );
}
