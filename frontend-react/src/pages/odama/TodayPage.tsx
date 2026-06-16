import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, CircleAlert, ArrowRight, Trash2, Pencil } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { WorkTaskCard } from "@/components/odama/WorkTaskCard";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Badge,
  Input,
  Modal,
  ConfirmDialog,
  LoadingState,
  EmptyState,
} from "@/components/ui";
import { useWorkTasks, useCheckins, useLeaveRequests } from "@/hooks/useOdama";
import { useOdamaStore } from "@/stores/odamaDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { todayWIB, checkinHours } from "@/lib/checkin";
import { formatDate } from "@/lib/format";
import type { CheckIn, LeaveRequest } from "@/types/odama";

export function TodayPage() {
  const navigate = useNavigate();
  const member = useWorkspaceStore((s) => s.member);
  const { data: tasks, loading: l1 } = useWorkTasks();
  const { data: checkins, loading: l2 } = useCheckins();
  const { data: leaves } = useLeaveRequests();
  const deleteCheckin = useOdamaStore((s) => s.deleteCheckin);
  const deleteLeave = useOdamaStore((s) => s.deleteLeave);

  const [delCheckin, setDelCheckin] = useState<CheckIn | null>(null);
  const [delLeave, setDelLeave] = useState<LeaveRequest | null>(null);
  const [editLeave, setEditLeave] = useState<LeaveRequest | null>(null);

  if (l1 || l2) return <LoadingState />;

  const today = todayWIB();
  const myTasks = tasks.filter((t) => t.assigneeIds.includes(member.id) && t.status !== "done");
  const myCheckinsToday = checkins.filter((c) => c.memberId === member.id && c.date === today);
  const standup = myCheckinsToday.find((c) => c.type === "standup");
  const myPendingLeaves = leaves.filter((l) => l.memberId === member.id && l.status === "pending");

  return (
    <>
      <PageHeader
        title={`Hai, ${member.name.split(" ")[0]} 👋`}
        description="Workspace home — check-in, isianmu, dan fokus hari ini dalam satu layar."
      />

      {/* Check-in status */}
      <Card className="mb-6">
        <CardContent className="flex flex-col gap-3 p-5 tablet:flex-row tablet:items-center tablet:justify-between">
          <div className="flex items-center gap-3">
            {standup ? <CheckCircle2 className="h-6 w-6 text-success" /> : <CircleAlert className="h-6 w-6 text-danger" />}
            <div>
              <p className="text-sm font-medium">
                {standup ? `Sudah check-in — ${checkinHours(standup)} jam tercatat` : "Belum check-in hari ini"}
              </p>
              <p className="text-xs text-muted-foreground">Window 08.00–11.00 WIB · standup / lembur / cuti</p>
            </div>
          </div>
          <Button onClick={() => navigate("/workspace/checkin")}>
            {standup ? "Isi lembur / cuti" : "Isi check-in"} <ArrowRight className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>

      {/* My entries (editable while pending / today) */}
      {(myCheckinsToday.length > 0 || myPendingLeaves.length > 0) && (
        <Card className="mb-6">
          <CardHeader><CardTitle>Isianku</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {myCheckinsToday.map((c) => (
              <div key={c.id} className="flex items-center gap-3 rounded-md border border-border px-3 py-2">
                <Badge variant={c.type === "lembur" ? "warning" : "neutral"}>{c.type === "lembur" ? "Lembur" : "Standup"}</Badge>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm">{c.entries.map((e) => e.taskName).join(", ") || "—"}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(c.date)} · {checkinHours(c)} jam</p>
                </div>
                {c.type === "lembur" && c.status && <StatusBadge status={c.status} />}
                <Button size="icon" variant="ghost" onClick={() => setDelCheckin(c)} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
              </div>
            ))}
            {myPendingLeaves.map((l) => (
              <div key={l.id} className="flex items-center gap-3 rounded-md border border-border px-3 py-2">
                <Badge variant="neutral">Cuti</Badge>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm">{l.reason}</p>
                  <p className="text-xs text-muted-foreground">{l.startDate} → {l.endDate}</p>
                </div>
                <StatusBadge status={l.status} />
                <Button size="icon" variant="ghost" onClick={() => setEditLeave(l)} aria-label="Edit"><Pencil className="h-4 w-4" /></Button>
                <Button size="icon" variant="ghost" onClick={() => setDelLeave(l)} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Todo hari ini</CardTitle>
          <Badge variant="neutral">{myTasks.length} aktif</Badge>
        </CardHeader>
        <CardContent>
          {myTasks.length === 0 ? (
            <EmptyState title="Tidak ada task aktif" description="Semua beres untuk sekarang." />
          ) : (
            <div className="grid grid-cols-1 gap-3 tablet:grid-cols-2 desktop:grid-cols-3">
              {myTasks.map((t) => <WorkTaskCard key={t.id} task={t} />)}
            </div>
          )}
        </CardContent>
      </Card>

      <ConfirmDialog
        open={!!delCheckin}
        onClose={() => setDelCheckin(null)}
        onConfirm={() => { if (delCheckin) deleteCheckin(delCheckin.id); setDelCheckin(null); }}
        title="Hapus check-in?"
        message="Isian check-in ini akan dihapus."
      />
      <ConfirmDialog
        open={!!delLeave}
        onClose={() => setDelLeave(null)}
        onConfirm={() => { if (delLeave) deleteLeave(delLeave.id); setDelLeave(null); }}
        title="Hapus cuti?"
        message="Pengajuan cuti ini akan dihapus."
      />
      <LeaveEditModal leave={editLeave} onClose={() => setEditLeave(null)} />
    </>
  );
}

function LeaveEditModal({ leave, onClose }: { leave: LeaveRequest | null; onClose: () => void }) {
  const updateLeave = useOdamaStore((s) => s.updateLeave);
  const [form, setForm] = useState({ startDate: "", endDate: "", reason: "" });

  useEffect(() => {
    if (leave) setForm({ startDate: leave.startDate, endDate: leave.endDate, reason: leave.reason });
  }, [leave]);

  if (!leave) return null;
  const save = () => {
    if (!form.startDate || !form.endDate || form.reason.trim().length < 5) return;
    updateLeave(leave.id, { startDate: form.startDate, endDate: form.endDate, reason: form.reason.trim() });
    onClose();
  };

  return (
    <Modal open={!!leave} onClose={onClose} title="Edit cuti">
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5"><label className="text-sm font-medium">Mulai</label><Input type="date" value={form.startDate} onChange={(e) => setForm((f) => ({ ...f, startDate: e.target.value }))} /></div>
          <div className="space-y-1.5"><label className="text-sm font-medium">Selesai</label><Input type="date" value={form.endDate} onChange={(e) => setForm((f) => ({ ...f, endDate: e.target.value }))} /></div>
        </div>
        <div className="space-y-1.5"><label className="text-sm font-medium">Alasan</label><Input value={form.reason} onChange={(e) => setForm((f) => ({ ...f, reason: e.target.value }))} /></div>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={save}>Simpan</Button>
        </div>
      </div>
    </Modal>
  );
}
