import { useState } from "react";
import { Flame, Search } from "lucide-react";
import { LeadCard } from "@/components/sales/LeadCard";
import { LeadFormModal } from "@/components/sales/LeadFormModal";
import {
  Modal,
  Input,
  Button,
  Avatar,
  DataTable,
  EmptyState,
  type Column,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { StatusBadge } from "@/components/StatusBadge";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { useLeads } from "@/hooks/useLeads";
import { useLeadsStore } from "@/stores/leadsDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import {
  LEAD_STATUSES,
  LEAD_STATUS_LABEL,
  CHANNEL_LABEL,
  isIdle,
  idleDays,
} from "@/lib/leads";
import { todayWIB } from "@/lib/checkin";
import { formatCurrency } from "@/lib/format";
import { memberById } from "@/fixtures/odama";
import type { Lead, LeadStatus } from "@/types/leads";
import type { PipelineView } from "@/pages/PipelinePage";

export function LeadInboxPage({ view = "board" }: { view?: PipelineView }) {
  const role = useWorkspaceStore((s) => s.member.role);
  const { data: leads } = useLeads();
  const setLeadStatus = useLeadsStore((s) => s.setLeadStatus);
  const [dragId, setDragId] = useState<string | null>(null);
  const [lostFor, setLostFor] = useState<string | null>(null);
  const [lostReason, setLostReason] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [editLead, setEditLead] = useState<Lead | null>(null);

  if (!canView(role, "pipeline")) return <NoAccessNotice />;

  const today = todayWIB();
  const idleCount = leads.filter((l) => isIdle(l, today)).length;

  const move = (id: string, status: LeadStatus) => {
    if (status === "disqualified") {
      setLostFor(id);
      return;
    }
    setLeadStatus(id, status);
    if (status === "qualified") {
      const lead = leads.find((l) => l.id === id);
      setToast(
        `✅ ${lead?.company} qualified — Deal otomatis dibuat. Lanjutkan di tab Deals (proposal → negosiasi → Closed Won).`,
      );
    }
  };

  const confirmLost = () => {
    if (!lostFor || lostReason.trim().length < 3) return;
    setLeadStatus(lostFor, "disqualified", lostReason.trim());
    setLostFor(null);
    setLostReason("");
  };

  return (
    <>
      {idleCount > 0 && (
        <div className="mb-4 flex items-center gap-2 rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
          <Flame className="h-4 w-4" />
          {idleCount} lead idle &gt;7 hari — follow-up & reassign (PRD3 §15.1).
        </div>
      )}

      {view === "board" ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {LEAD_STATUSES.map((status) => {
            const col = leads.filter((l) => l.status === status);
            const total = col.reduce((s, l) => s + l.budgetUSD, 0);
            return (
              <div
                key={status}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragId) move(dragId, status);
                  setDragId(null);
                }}
                className="w-64 shrink-0"
              >
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-sm font-medium">{LEAD_STATUS_LABEL[status]}</span>
                  <span className="text-xs text-muted-foreground">{formatCurrency(total)}</span>
                </div>
                <div className="min-h-24 space-y-2 rounded-lg bg-muted/40 p-2">
                  {col.length === 0 && (
                    <p className="px-2 py-6 text-center text-xs text-muted-foreground">Drop here</p>
                  )}
                  {col.map((lead) => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={() => setDragId(lead.id)}
                      onDragEnd={() => setDragId(null)}
                    >
                      <div className="cursor-pointer" onClick={() => setEditLead(lead)}>
                        <LeadCard lead={lead} />
                      </div>
                      {/* Keyboard-accessible alternative to drag (WCAG 2.1.1) */}
                      <select
                        aria-label={`Pindahkan ${lead.company} ke tahap lain`}
                        value={lead.status}
                        onChange={(e) => move(lead.id, e.target.value as LeadStatus)}
                        className="mt-1 h-7 w-full rounded-md border border-input bg-background px-2 text-xs text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {LEAD_STATUSES.map((s) => (
                          <option key={s} value={s}>↦ {LEAD_STATUS_LABEL[s]}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <ListView leads={leads} today={today} onOpen={setEditLead} />
      )}

      <Modal
        open={!!lostFor}
        onClose={() => setLostFor(null)}
        title="Disqualify lead"
        description="Disqualify wajib menyertakan alasan (PRD3 §15.1)."
      >
        <div className="space-y-3">
          <Input
            placeholder="Alasan disqualify (mis. budget, bukan target, timing)…"
            value={lostReason}
            onChange={(e) => setLostReason(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setLostFor(null)}>Batal</Button>
            <Button variant="danger" onClick={confirmLost}>Disqualify</Button>
          </div>
        </div>
      </Modal>

      <Modal open={!!toast} onClose={() => setToast(null)} title="Lead Qualified">
        <p className="text-sm">{toast}</p>
        <Button className="mt-4 w-full" onClick={() => setToast(null)}>Oke</Button>
      </Modal>

      <LeadFormModal open={!!editLead} onClose={() => setEditLead(null)} lead={editLead ?? undefined} />
    </>
  );
}

const fieldCls = "h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function ListView({ leads, today, onOpen }: { leads: Lead[]; today: string; onOpen: (l: Lead) => void }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");

  const term = q.trim().toLowerCase();
  const rows = leads.filter((l) => {
    if (status !== "all" && l.status !== status) return false;
    if (!term) return true;
    return l.company.toLowerCase().includes(term) || (l.contactName ?? "").toLowerCase().includes(term);
  });

  const columns: Column<Lead>[] = [
    {
      key: "company",
      header: "Lead",
      sortable: true,
      sortValue: (l) => l.company,
      render: (l) => (
        <div className="flex items-center gap-2">
          {isIdle(l, today) && <span title={`Idle ${idleDays(l, today)}h`}>🔥</span>}
          <div>
            <p className="font-medium">{l.company}</p>
            <p className="text-xs text-muted-foreground">{l.contactName}</p>
          </div>
        </div>
      ),
    },
    { key: "channel", header: "Channel", sortable: true, sortValue: (l) => CHANNEL_LABEL[l.channel], render: (l) => CHANNEL_LABEL[l.channel] },
    { key: "budget", header: "Budget", sortable: true, sortValue: (l) => l.budgetUSD, render: (l) => formatCurrency(l.budgetUSD) },
    { key: "status", header: "Status", sortable: true, sortValue: (l) => l.status, render: (l) => <StatusBadge status={l.status} /> },
    {
      key: "owner",
      header: "Owner",
      sortable: true,
      sortValue: (l) => memberById(l.ownerId)?.name ?? "",
      render: (l) => {
        const m = memberById(l.ownerId);
        return m ? (
          <span className="flex items-center gap-2">
            <Avatar name={m.name} size="sm" /> {m.name}
          </span>
        ) : null;
      },
    },
  ];

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative min-w-48 flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari lead / kontak…" className="pl-8" />
        </div>
        <select className={cn(fieldCls)} value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter status">
          <option value="all">Semua status</option>
          {LEAD_STATUSES.map((s) => <option key={s} value={s}>{LEAD_STATUS_LABEL[s]}</option>)}
        </select>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(l) => l.id}
        onRowClick={onOpen}
        empty={<EmptyState title="Tidak ada lead" description="Ubah filter atau pencarian." />}
        pageSize={12}
        selectable
        csvFilename="leads"
        csvColumns={[
          { header: "Lead", value: (l) => l.company },
          { header: "Contact", value: (l) => l.contactName ?? "" },
          { header: "Channel", value: (l) => CHANNEL_LABEL[l.channel] },
          { header: "Budget", value: (l) => l.budgetUSD },
          { header: "Status", value: (l) => LEAD_STATUS_LABEL[l.status] },
          { header: "Owner", value: (l) => memberById(l.ownerId)?.name ?? "" },
        ]}
      />
    </>
  );
}
