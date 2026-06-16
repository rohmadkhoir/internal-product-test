import { useEffect, useState } from "react";
import { Check, X, Pencil, Trash2, Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Button,
  Badge,
  Avatar,
  Input,
  Modal,
  Tabs,
  DataTable,
  EmptyState,
  ConfirmDialog,
  type Column,
  type TabItem,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { useCheckins, useLeaveRequests, useMembers } from "@/hooks/useOdama";
import { useOdamaStore } from "@/stores/odamaDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import { checkinHours, todayWIB } from "@/lib/checkin";
import { formatDate } from "@/lib/format";
import { memberById } from "@/fixtures/odama";
import type { CheckIn, LeaveRequest } from "@/types/odama";

const field = "h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const TABS: TabItem[] = [
  { value: "lembur", label: "Lembur" },
  { value: "cuti", label: "Cuti" },
  { value: "activity", label: "Activity" },
];
const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const lemburNote = (c: CheckIn) => c.blockerNote ?? c.entries[0]?.taskName ?? "—";

export function HRAttendancePage() {
  const me = useWorkspaceStore((s) => s.member);
  const { data: checkins } = useCheckins();
  const { data: leaves } = useLeaveRequests();
  const { data: members } = useMembers();
  const { setCheckinStatus, setLeaveStatus, addCheckin, updateCheckin, deleteCheckin, addLeave, updateLeave, deleteLeave } = useOdamaStore();

  const [tab, setTab] = useState("lembur");
  const [lemburFor, setLemburFor] = useState<CheckIn | "new" | null>(null);
  const [cutiFor, setCutiFor] = useState<LeaveRequest | "new" | null>(null);
  const [del, setDel] = useState<{ kind: "lembur" | "cuti"; id: string; label: string } | null>(null);

  if (!canView(me.role, "people")) return <NoAccessNotice message="HR Attendance hanya untuk HR & Founder." />;

  const canApprove = canView(me.role, "people"); // hr & founder
  const isFounder = me.role === "founder"; // CRUD penuh

  const lemburRows = checkins.filter((c) => c.type === "lembur" && c.status !== "approved");
  const cutiRows = leaves.filter((l) => l.status !== "approved");

  return (
    <>
      <PageHeader
        title="HR — Attendance"
        description="Lembur & Cuti diajukan member, di-approve HR. Yang sudah disetujui pindah ke Activity."
        actions={
          isFounder
            ? tab === "cuti"
              ? <Button onClick={() => setCutiFor("new")}><Plus className="h-4 w-4" /> Cuti baru</Button>
              : tab === "lembur"
                ? <Button onClick={() => setLemburFor("new")}><Plus className="h-4 w-4" /> Lembur baru</Button>
                : undefined
            : undefined
        }
      />

      <Tabs items={TABS} value={tab} onChange={setTab} className="mb-4" />

      {tab === "lembur" && (
        <LemburTab
          rows={lemburRows}
          members={members}
          canApprove={canApprove}
          isFounder={isFounder}
          onApprove={(id) => setCheckinStatus(id, "approved")}
          onReject={(id) => setCheckinStatus(id, "rejected")}
          onEdit={(c) => setLemburFor(c)}
          onDelete={(c) => setDel({ kind: "lembur", id: c.id, label: `Lembur ${memberById(c.memberId)?.name ?? ""} ${formatDate(c.date)}` })}
        />
      )}

      {tab === "cuti" && (
        <CutiTab
          rows={cutiRows}
          members={members}
          canApprove={canApprove}
          isFounder={isFounder}
          onApprove={(id) => setLeaveStatus(id, "approved")}
          onReject={(id) => setLeaveStatus(id, "rejected")}
          onEdit={(l) => setCutiFor(l)}
          onDelete={(l) => setDel({ kind: "cuti", id: l.id, label: `Cuti ${memberById(l.memberId)?.name ?? ""}` })}
        />
      )}

      {tab === "activity" && <ActivityTab checkins={checkins} leaves={leaves} members={members} />}

      <LemburFormModal
        open={lemburFor !== null}
        onClose={() => setLemburFor(null)}
        members={members}
        checkin={lemburFor && lemburFor !== "new" ? lemburFor : undefined}
        onAdd={addCheckin}
        onUpdate={updateCheckin}
      />
      <CutiFormModal
        open={cutiFor !== null}
        onClose={() => setCutiFor(null)}
        members={members}
        leave={cutiFor && cutiFor !== "new" ? cutiFor : undefined}
        onAdd={addLeave}
        onUpdate={updateLeave}
      />
      <ConfirmDialog
        open={!!del}
        onClose={() => setDel(null)}
        onConfirm={() => { if (del) { if (del.kind === "lembur") deleteCheckin(del.id); else deleteLeave(del.id); } setDel(null); }}
        title="Hapus pengajuan?"
        message={del ? `"${del.label}" akan dihapus.` : ""}
      />
    </>
  );
}

type Member = { id: string; name: string };

function Filters({ q, setQ, member, setMember, month, setMonth, members, placeholder }: {
  q: string; setQ: (v: string) => void;
  member: string; setMember: (v: string) => void;
  month: string; setMonth: (v: string) => void;
  members: Member[]; placeholder: string;
}) {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2">
      <div className="relative min-w-44 flex-1">
        <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} className="pl-8" />
      </div>
      <select className={cn(field)} value={member} onChange={(e) => setMember(e.target.value)} aria-label="Filter member">
        <option value="all">Semua member</option>
        {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
      </select>
      <input type="month" className={cn(field)} value={month} onChange={(e) => setMonth(e.target.value)} aria-label="Filter bulan" />
    </div>
  );
}

function ApprovalActions({ canApprove, isFounder, pending, onApprove, onReject, onEdit, onDelete }: {
  canApprove: boolean; isFounder: boolean; pending: boolean;
  onApprove: () => void; onReject: () => void; onEdit: () => void; onDelete: () => void;
}) {
  return (
    <div className="flex justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
      {canApprove && pending && (
        <>
          <Button size="sm" variant="outline" onClick={onReject}><X className="h-3.5 w-3.5" /> Tolak</Button>
          <Button size="sm" onClick={onApprove}><Check className="h-3.5 w-3.5" /> Setujui</Button>
        </>
      )}
      {isFounder && (
        <>
          <Button size="icon" variant="ghost" onClick={onEdit} aria-label="Edit"><Pencil className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" onClick={onDelete} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
        </>
      )}
    </div>
  );
}

function memberCell(id: string) {
  const m = memberById(id);
  return m ? <span className="flex items-center gap-2"><Avatar name={m.name} size="sm" /> {m.name}</span> : id;
}

function LemburTab({ rows, members, canApprove, isFounder, onApprove, onReject, onEdit, onDelete }: {
  rows: CheckIn[]; members: Member[]; canApprove: boolean; isFounder: boolean;
  onApprove: (id: string) => void; onReject: (id: string) => void; onEdit: (c: CheckIn) => void; onDelete: (c: CheckIn) => void;
}) {
  const [q, setQ] = useState("");
  const [member, setMember] = useState("all");
  const [month, setMonth] = useState("");
  const term = q.trim().toLowerCase();
  const filtered = rows.filter((c) => {
    if (member !== "all" && c.memberId !== member) return false;
    if (month && c.date.slice(0, 7) !== month) return false;
    if (!term) return true;
    return (memberById(c.memberId)?.name ?? "").toLowerCase().includes(term) || lemburNote(c).toLowerCase().includes(term);
  });

  const columns: Column<CheckIn>[] = [
    { key: "date", header: "Tanggal", sortable: true, sortValue: (c) => c.date, render: (c) => <span className="whitespace-nowrap">{formatDate(c.date)}</span> },
    { key: "member", header: "Member", sortable: true, sortValue: (c) => memberById(c.memberId)?.name ?? "", render: (c) => memberCell(c.memberId) },
    { key: "hours", header: "Jam", sortable: true, sortValue: (c) => checkinHours(c), render: (c) => `${checkinHours(c)}j` },
    { key: "note", header: "Keterangan", render: (c) => <span className="text-muted-foreground">{lemburNote(c)}</span> },
    { key: "status", header: "Status", sortable: true, sortValue: (c) => c.status ?? "", render: (c) => <StatusBadge status={c.status ?? "pending"} /> },
    { key: "actions", header: "", className: "text-right", render: (c) => <ApprovalActions canApprove={canApprove} isFounder={isFounder} pending={(c.status ?? "pending") === "pending"} onApprove={() => onApprove(c.id)} onReject={() => onReject(c.id)} onEdit={() => onEdit(c)} onDelete={() => onDelete(c)} /> },
  ];

  return (
    <>
      <Filters q={q} setQ={setQ} member={member} setMember={setMember} month={month} setMonth={setMonth} members={members} placeholder="Cari member / keterangan…" />
      <DataTable
        columns={columns}
        rows={filtered}
        getRowId={(c) => c.id}
        empty={<EmptyState title="Tidak ada lembur" description="Pengajuan lembur yang disetujui pindah ke Activity." />}
        pageSize={12}
        selectable
        csvFilename="lembur"
        csvColumns={[
          { header: "Tanggal", value: (c) => formatDate(c.date) },
          { header: "Member", value: (c) => memberById(c.memberId)?.name ?? "" },
          { header: "Jam", value: (c) => checkinHours(c) },
          { header: "Keterangan", value: (c) => lemburNote(c) },
          { header: "Status", value: (c) => c.status ?? "pending" },
        ]}
      />
    </>
  );
}

function CutiTab({ rows, members, canApprove, isFounder, onApprove, onReject, onEdit, onDelete }: {
  rows: LeaveRequest[]; members: Member[]; canApprove: boolean; isFounder: boolean;
  onApprove: (id: string) => void; onReject: (id: string) => void; onEdit: (l: LeaveRequest) => void; onDelete: (l: LeaveRequest) => void;
}) {
  const [q, setQ] = useState("");
  const [member, setMember] = useState("all");
  const [month, setMonth] = useState("");
  const term = q.trim().toLowerCase();
  const filtered = rows.filter((l) => {
    if (member !== "all" && l.memberId !== member) return false;
    if (month && l.startDate.slice(0, 7) !== month) return false;
    if (!term) return true;
    return (memberById(l.memberId)?.name ?? "").toLowerCase().includes(term) || l.reason.toLowerCase().includes(term);
  });

  const columns: Column<LeaveRequest>[] = [
    { key: "range", header: "Periode", sortable: true, sortValue: (l) => l.startDate, render: (l) => <span className="whitespace-nowrap">{formatDate(l.startDate)} → {formatDate(l.endDate)}</span> },
    { key: "member", header: "Member", sortable: true, sortValue: (l) => memberById(l.memberId)?.name ?? "", render: (l) => memberCell(l.memberId) },
    { key: "reason", header: "Alasan", render: (l) => <span className="text-muted-foreground">{l.reason}</span> },
    { key: "status", header: "Status", sortable: true, sortValue: (l) => l.status, render: (l) => <StatusBadge status={l.status} /> },
    { key: "actions", header: "", className: "text-right", render: (l) => <ApprovalActions canApprove={canApprove} isFounder={isFounder} pending={l.status === "pending"} onApprove={() => onApprove(l.id)} onReject={() => onReject(l.id)} onEdit={() => onEdit(l)} onDelete={() => onDelete(l)} /> },
  ];

  return (
    <>
      <Filters q={q} setQ={setQ} member={member} setMember={setMember} month={month} setMonth={setMonth} members={members} placeholder="Cari member / alasan…" />
      <DataTable
        columns={columns}
        rows={filtered}
        getRowId={(l) => l.id}
        empty={<EmptyState title="Tidak ada cuti" description="Pengajuan cuti yang disetujui pindah ke Activity." />}
        pageSize={12}
        selectable
        csvFilename="cuti"
        csvColumns={[
          { header: "Mulai", value: (l) => formatDate(l.startDate) },
          { header: "Selesai", value: (l) => formatDate(l.endDate) },
          { header: "Member", value: (l) => memberById(l.memberId)?.name ?? "" },
          { header: "Alasan", value: (l) => l.reason },
          { header: "Status", value: (l) => l.status },
        ]}
      />
    </>
  );
}

type ActivityRow = { id: string; date: string; memberId: string; kind: "Lembur" | "Cuti"; detail: string };

function ActivityTab({ checkins, leaves, members }: { checkins: CheckIn[]; leaves: LeaveRequest[]; members: Member[] }) {
  const [q, setQ] = useState("");
  const [member, setMember] = useState("all");
  const [month, setMonth] = useState("");

  const all: ActivityRow[] = [
    ...checkins.filter((c) => c.type === "lembur" && c.status === "approved").map((c) => ({
      id: c.id, date: c.date, memberId: c.memberId, kind: "Lembur" as const, detail: `${checkinHours(c)} jam — ${lemburNote(c)}`,
    })),
    ...leaves.filter((l) => l.status === "approved").map((l) => ({
      id: l.id, date: l.startDate, memberId: l.memberId, kind: "Cuti" as const, detail: `${formatDate(l.startDate)} → ${formatDate(l.endDate)} — ${l.reason}`,
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  const term = q.trim().toLowerCase();
  const filtered = all.filter((r) => {
    if (member !== "all" && r.memberId !== member) return false;
    if (month && r.date.slice(0, 7) !== month) return false;
    if (!term) return true;
    return (memberById(r.memberId)?.name ?? "").toLowerCase().includes(term) || r.detail.toLowerCase().includes(term);
  });

  const columns: Column<ActivityRow>[] = [
    { key: "date", header: "Tanggal", sortable: true, sortValue: (r) => r.date, render: (r) => <span className="whitespace-nowrap">{formatDate(r.date)}</span> },
    { key: "member", header: "Member", sortable: true, sortValue: (r) => memberById(r.memberId)?.name ?? "", render: (r) => memberCell(r.memberId) },
    { key: "kind", header: "Tipe", sortable: true, sortValue: (r) => r.kind, render: (r) => <Badge variant={r.kind === "Lembur" ? "warning" : "primary"}>{r.kind}</Badge> },
    { key: "detail", header: "Detail", render: (r) => <span className="text-muted-foreground">{r.detail}</span> },
    { key: "status", header: "Status", render: () => <StatusBadge status="approved" /> },
  ];

  return (
    <>
      <Filters q={q} setQ={setQ} member={member} setMember={setMember} month={month} setMonth={setMonth} members={members} placeholder="Cari member / detail…" />
      <DataTable
        columns={columns}
        rows={filtered}
        getRowId={(r) => `${r.kind}-${r.id}`}
        empty={<EmptyState title="Belum ada activity" description="Lembur & cuti yang disetujui akan muncul di sini." />}
        pageSize={15}
        selectable
        csvFilename="hr-activity"
        csvColumns={[
          { header: "Tanggal", value: (r) => formatDate(r.date) },
          { header: "Member", value: (r) => memberById(r.memberId)?.name ?? "" },
          { header: "Tipe", value: (r) => r.kind },
          { header: "Detail", value: (r) => r.detail },
          { header: "Status", value: () => "approved" },
        ]}
      />
    </>
  );
}

function LemburFormModal({ open, onClose, members, checkin, onAdd, onUpdate }: {
  open: boolean; onClose: () => void; members: Member[];
  checkin?: CheckIn;
  onAdd: (c: CheckIn) => void;
  onUpdate: (id: string, patch: Partial<CheckIn>) => void;
}) {
  const [memberId, setMemberId] = useState("");
  const [date, setDate] = useState(todayWIB());
  const [hours, setHours] = useState(2);
  const [note, setNote] = useState("");

  // Sync form when (re)opening.
  useEffect(() => {
    if (!open) return;
    setMemberId(checkin?.memberId ?? members[0]?.id ?? "");
    setDate(checkin?.date ?? todayWIB());
    setHours(checkin ? checkinHours(checkin) : 2);
    setNote(checkin ? lemburNote(checkin) : "");
  }, [open, checkin, members]);

  const submit = () => {
    if (!memberId || hours <= 0) return;
    const entries = [{ category: "O" as const, taskName: note || "Lembur", hours }];
    if (checkin) onUpdate(checkin.id, { memberId, date, entries });
    else onAdd({ id: uid(), memberId, date, type: "lembur", entries, hasBlocker: false, status: "pending", createdAt: new Date().toISOString() });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={checkin ? "Edit lembur" : "Lembur baru"}>
      <div className="space-y-3">
        <Labeled label="Member">
          <select className={cn(field, "w-full")} value={memberId} onChange={(e) => setMemberId(e.target.value)}>
            {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </Labeled>
        <div className="grid grid-cols-2 gap-3">
          <Labeled label="Tanggal"><Input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></Labeled>
          <Labeled label="Jam"><Input type="number" min={1} value={hours} onChange={(e) => setHours(Number(e.target.value))} /></Labeled>
        </div>
        <Labeled label="Keterangan"><Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Alasan / task lembur…" /></Labeled>
        <div className="flex justify-end gap-2 pt-1">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>Simpan</Button>
        </div>
      </div>
    </Modal>
  );
}

function CutiFormModal({ open, onClose, members, leave, onAdd, onUpdate }: {
  open: boolean; onClose: () => void; members: Member[];
  leave?: LeaveRequest;
  onAdd: (l: LeaveRequest) => void;
  onUpdate: (id: string, patch: Partial<LeaveRequest>) => void;
}) {
  const [memberId, setMemberId] = useState("");
  const [startDate, setStartDate] = useState(todayWIB());
  const [endDate, setEndDate] = useState(todayWIB());
  const [reason, setReason] = useState("");

  useEffect(() => {
    if (!open) return;
    setMemberId(leave?.memberId ?? members[0]?.id ?? "");
    setStartDate(leave?.startDate ?? todayWIB());
    setEndDate(leave?.endDate ?? todayWIB());
    setReason(leave?.reason ?? "");
  }, [open, leave, members]);

  const submit = () => {
    if (!memberId || reason.trim().length < 3) return;
    if (leave) onUpdate(leave.id, { memberId, startDate, endDate, reason: reason.trim() });
    else onAdd({ id: uid(), memberId, startDate, endDate, reason: reason.trim(), status: "pending", createdAt: new Date().toISOString() });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={leave ? "Edit cuti" : "Cuti baru"}>
      <div className="space-y-3">
        <Labeled label="Member">
          <select className={cn(field, "w-full")} value={memberId} onChange={(e) => setMemberId(e.target.value)}>
            {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </Labeled>
        <div className="grid grid-cols-2 gap-3">
          <Labeled label="Mulai"><Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} /></Labeled>
          <Labeled label="Selesai"><Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} /></Labeled>
        </div>
        <Labeled label="Alasan"><Input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Alasan cuti…" /></Labeled>
        <div className="flex justify-end gap-2 pt-1">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>Simpan</Button>
        </div>
      </div>
    </Modal>
  );
}

function Labeled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}
