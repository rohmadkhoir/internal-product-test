import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Link2, Lock, Trash2, Pencil } from "lucide-react";
import { TaskFormModal } from "@/components/odama/TaskFormModal";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Input,
  Avatar,
  Badge,
  LoadingState,
  EmptyState,
  ConfirmDialog,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { useWorkTasks } from "@/hooks/useOdama";
import { useOdamaStore } from "@/stores/odamaDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { isManagerRole } from "@/lib/permissions";
import { fromNow, formatDate } from "@/lib/format";
import { memberById, workProjectById } from "@/fixtures/odama";
import type { WorkTaskStatus } from "@/types/odama";

const STATUSES: WorkTaskStatus[] = ["todo", "in_progress", "blocked", "done"];

export function WorkTaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const member = useWorkspaceStore((s) => s.member);
  const { data: tasks } = useWorkTasks();
  const setTaskStatus = useOdamaStore((s) => s.setTaskStatus);
  const addTaskNote = useOdamaStore((s) => s.addTaskNote);
  const deleteTask = useOdamaStore((s) => s.deleteTask);

  const task = tasks.find((t) => t.id === id);
  const [note, setNote] = useState("");
  const [blockedReason, setBlockedReason] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [confirmDel, setConfirmDel] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  useEffect(() => {
    setBlockedReason(task?.blockedReason ?? "");
  }, [task?.id, task?.blockedReason]);

  if (!tasks.length) return <LoadingState />;
  if (!task) return <EmptyState title="Task tidak ditemukan" />;

  const isAssignee = task.assigneeIds.includes(member.id);
  const canEditStatus = isManagerRole(member.role) || isAssignee; // PRD 2 §8.6
  const canSeeSpec = member.role === "developer" || isManagerRole(member.role);
  const project = workProjectById(task.projectId);

  const changeStatus = (next: WorkTaskStatus) => {
    if (!canEditStatus || next === task.status) return;
    if (next === "blocked" && blockedReason.trim().length < 5) {
      setError("Isi alasan blocked (≥ 5 karakter) sebelum mem-block.");
      return;
    }
    setError(null);
    setTaskStatus(task.id, next, member.id, note.trim() || undefined, blockedReason.trim());
    setNote("");
  };

  const submitNote = () => {
    if (!note.trim()) return;
    addTaskNote(task.id, member.id, note.trim());
    setNote("");
  };

  return (
    <>
      <Button variant="ghost" size="sm" className="mb-2" onClick={() => navigate(-1)}>
        <ArrowLeft className="h-4 w-4" /> Kembali
      </Button>

      <PageHeader
        title={task.title}
        description={project?.name}
        actions={
          <div className="flex items-center gap-2">
            <StatusBadge status={task.priority} />
            <StatusBadge status={task.status} />
            {isManagerRole(member.role) && (
              <>
                <Button variant="outline" size="sm" onClick={() => setEditOpen(true)} aria-label="Edit task">
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => setConfirmDel(true)} aria-label="Hapus task">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        }
      />

      <TaskFormModal open={editOpen} onClose={() => setEditOpen(false)} task={task} />
      <ConfirmDialog
        open={confirmDel}
        onClose={() => setConfirmDel(false)}
        onConfirm={() => { deleteTask(task.id); navigate(-1); }}
        title="Hapus task?"
        message={`Task "${task.title}" akan dihapus permanen.`}
      />

      <div className="grid grid-cols-1 gap-6 desktop:grid-cols-3">
        <div className="space-y-6 desktop:col-span-2">
          <Card>
            <CardHeader><CardTitle>Brief</CardTitle></CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {task.brief || "—"}
            </CardContent>
          </Card>

          {canSeeSpec && task.technicalSpec && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-muted-foreground" /> Technical spec
                  <Badge variant="neutral">dev / PM</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {task.technicalSpec}
              </CardContent>
            </Card>
          )}

          {task.status === "blocked" && task.blockedReason && (
            <div className="rounded-lg border border-danger/30 bg-danger/5 p-4 text-sm text-danger">
              <strong>Blocked:</strong> {task.blockedReason}
            </div>
          )}

          {task.links.length > 0 && (
            <Card>
              <CardHeader><CardTitle>Links</CardTitle></CardHeader>
              <CardContent className="space-y-2">
                {task.links.map((l) => (
                  <a key={l} href={l} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-primary hover:underline">
                    <Link2 className="h-4 w-4" /> {l}
                  </a>
                ))}
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader><CardTitle>Riwayat status</CardTitle></CardHeader>
            <CardContent>
              {task.history.length === 0 ? (
                <p className="text-sm text-muted-foreground">Belum ada perubahan.</p>
              ) : (
                <ol className="space-y-3">
                  {[...task.history].reverse().map((h) => (
                    <li key={h.id} className="flex flex-wrap items-center gap-2 text-sm">
                      {h.from && <StatusBadge status={h.from} />}
                      <span className="text-muted-foreground">→</span>
                      <StatusBadge status={h.to} />
                      <span className="text-xs text-muted-foreground">
                        · {memberById(h.memberId)?.name ?? "—"} · {fromNow(h.at)}
                      </span>
                      {h.note && <span className="text-xs italic text-muted-foreground">“{h.note}”</span>}
                    </li>
                  ))}
                </ol>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Update status</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {!canEditStatus && (
                <p className="text-xs text-muted-foreground">
                  Read-only — kamu bukan assignee task ini.
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {STATUSES.map((s) => (
                  <button
                    key={s}
                    disabled={!canEditStatus}
                    onClick={() => changeStatus(s)}
                    className={cn(
                      "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors disabled:opacity-50",
                      s === task.status
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:bg-muted",
                    )}
                  >
                    <StatusBadge status={s} />
                  </button>
                ))}
              </div>
              {task.status === "done" && canEditStatus && (
                <p className="text-xs text-muted-foreground">
                  Task selesai bisa dibuka kembali ke In progress.
                </p>
              )}
              {canEditStatus && (
                <Input
                  placeholder="Alasan blocked (jika di-block)…"
                  value={blockedReason}
                  onChange={(e) => setBlockedReason(e.target.value)}
                />
              )}
              {error && <p className="text-xs text-danger">{error}</p>}
              <div className="space-y-2 border-t border-border pt-3">
                <Input
                  placeholder="Catatan saat update (opsional)…"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
                <Button variant="outline" size="sm" className="w-full" onClick={submitNote}>
                  Tambah catatan
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Detail</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-muted-foreground">Deadline</p>
                <p className="mt-0.5 font-medium">{formatDate(task.deadline)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Assignee</p>
                <div className="mt-1 flex flex-wrap gap-2">
                  {task.assigneeIds.map((mid) => {
                    const m = memberById(mid);
                    return m ? (
                      <span key={mid} className="flex items-center gap-1.5 text-sm">
                        <Avatar name={m.name} size="sm" /> {m.name}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          {task.notes.length > 0 && (
            <Card>
              <CardHeader><CardTitle>Catatan</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {task.notes.map((n) => (
                  <div key={n.id} className="text-sm">
                    <p>{n.text}</p>
                    <p className="text-xs text-muted-foreground">
                      {memberById(n.memberId)?.name ?? "—"} · {fromNow(n.createdAt)}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
