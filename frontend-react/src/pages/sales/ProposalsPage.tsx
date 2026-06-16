import { useState } from "react";
import { Plus, Send, PenLine, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Modal,
  Input,
  Button,
  DataTable,
  EmptyState,
  ConfirmDialog,
  type Column,
} from "@/components/ui";
import { useProposals } from "@/hooks/useProposals";
import { useProposalsStore } from "@/stores/proposalsDataStore";
import { useDeals } from "@/hooks/useCrm";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import { cn } from "@/lib/cn";
import { formatCurrency, formatDate } from "@/lib/format";
import { memberById } from "@/fixtures/odama";
import type { Proposal } from "@/types/proposals";

const fieldClass = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const OPEN_DEAL = (stageId: string) => stageId !== "s_won" && stageId !== "s_lost";

export function ProposalsPage() {
  const me = useWorkspaceStore((s) => s.member);
  const { data: proposals } = useProposals();
  const { data: deals } = useDeals();
  const addProposal = useProposalsStore((s) => s.addProposal);
  const setStatus = useProposalsStore((s) => s.setStatus);
  const deleteProposal = useProposalsStore((s) => s.deleteProposal);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ company: "", title: "", amountUSD: 0, dealId: "" });
  const [error, setError] = useState<string | null>(null);
  const [delTarget, setDelTarget] = useState<Proposal | null>(null);

  if (!canView(me.role, "proposals")) return <NoAccessNotice />;

  const openDeals = deals.filter((d) => OPEN_DEAL(d.stageId));
  const dealName = (id?: string) => deals.find((d) => d.id === id)?.name;

  const linkDeal = (dealId: string) => {
    const d = deals.find((x) => x.id === dealId);
    setForm((f) => ({
      ...f,
      dealId,
      // prefill from deal when linking
      company: d ? d.name.split(" — ")[0] : f.company,
      amountUSD: d ? d.amount : f.amountUSD,
      title: f.title || (d ? `Proposal — ${d.name}` : f.title),
    }));
  };

  const submit = () => {
    if (form.company.trim().length < 2 || form.title.trim().length < 2 || form.amountUSD <= 0) {
      setError("Lengkapi company, judul, dan nilai (>0).");
      return;
    }
    addProposal({ company: form.company, title: form.title, amountUSD: form.amountUSD, ownerId: me.id, dealId: form.dealId || undefined });
    setForm({ company: "", title: "", amountUSD: 0, dealId: "" });
    setError(null);
    setOpen(false);
  };

  const columns: Column<Proposal>[] = [
    {
      key: "title",
      header: "Proposal",
      render: (p) => (
        <div>
          <p className="font-medium">{p.title}</p>
          <p className="text-xs text-muted-foreground">{p.company}</p>
        </div>
      ),
    },
    { key: "amount", header: "Nilai", render: (p) => formatCurrency(p.amountUSD) },
    { key: "status", header: "Status", render: (p) => <StatusBadge status={p.status} /> },
    {
      key: "esign",
      header: "E-sign",
      render: (p) =>
        p.signedAt ? (
          <span className="text-success">Signed {formatDate(p.signedAt, "MMM d")}</span>
        ) : p.sentAt ? (
          <span className="text-muted-foreground">Sent {formatDate(p.sentAt, "MMM d")}</span>
        ) : (
          <span className="text-muted-foreground">—</span>
        ),
    },
    {
      key: "deal", header: "Deal",
      render: (p) => p.dealId ? <span className="text-xs text-muted-foreground">{dealName(p.dealId) ?? "—"}</span> : <span className="text-muted-foreground">—</span>,
    },
    { key: "owner", header: "Owner", render: (p) => memberById(p.ownerId)?.name ?? "—" },
    {
      key: "actions",
      header: "",
      render: (p) => (
        <div className="flex justify-end gap-1.5">
          {p.status === "draft" && (
            <Button size="sm" variant="outline" onClick={() => setStatus(p.id, "sent")}>
              <Send className="h-3.5 w-3.5" /> Kirim
            </Button>
          )}
          {(p.status === "sent" || p.status === "viewed") && (
            <>
              <Button size="sm" variant="outline" onClick={() => setStatus(p.id, "declined")}>Tolak</Button>
              <Button size="sm" onClick={() => setStatus(p.id, "signed")}>
                <PenLine className="h-3.5 w-3.5" /> Tandai signed
              </Button>
            </>
          )}
          <Button size="sm" variant="ghost" onClick={() => setDelTarget(p)} aria-label="Hapus proposal">
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Proposals"
        description="Template, kirim, dan lacak e-sign."
        actions={<Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" /> Proposal baru</Button>}
      />

      <DataTable columns={columns} rows={proposals} getRowId={(p) => p.id} empty={<EmptyState title="Belum ada proposal" />} />

      <Modal open={open} onClose={() => setOpen(false)} title="Proposal baru">
        <div className="space-y-3">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Link ke deal (opsional)</label>
            <select className={cn(fieldClass)} value={form.dealId} onChange={(e) => linkDeal(e.target.value)}>
              <option value="">— tidak ditautkan —</option>
              {openDeals.map((d) => (
                <option key={d.id} value={d.id}>{d.name} · {formatCurrency(d.amount)}</option>
              ))}
            </select>
            {form.dealId && (
              <p className="text-xs text-muted-foreground">Saat proposal di-<span className="font-medium">signed</span>, deal ini otomatis <span className="font-medium">Closed Won</span> (memicu project + DP invoice).</p>
            )}
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Company</label>
            <Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Nama klien" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Judul</label>
            <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Scope proposal" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Nilai (USD)</label>
            <Input type="number" min={0} value={form.amountUSD || ""} onChange={(e) => setForm({ ...form, amountUSD: Number(e.target.value) })} />
          </div>
          {error && <p className="text-sm text-danger">{error}</p>}
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setOpen(false)}>Batal</Button>
            <Button onClick={submit}>Simpan draft</Button>
          </div>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!delTarget}
        onClose={() => setDelTarget(null)}
        onConfirm={() => delTarget && deleteProposal(delTarget.id)}
        title="Hapus proposal?"
        message={delTarget ? `"${delTarget.title}" akan dihapus.` : ""}
      />
    </>
  );
}
