import { useState } from "react";
import { Check, Plus, Trash2, Pencil, CheckCircle2, RotateCcw, X, Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { OnboardingFormModal } from "@/components/manage/OnboardingFormModal";
import {
  Card, CardHeader, CardTitle, CardContent, Avatar, Badge, Button, Input,
  Tabs, DataTable, EmptyState, ConfirmDialog, type TabItem, type Column,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { useOnboardingStore } from "@/stores/onboardingDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView, canEdit } from "@/lib/permissions";
import { memberById } from "@/fixtures/odama";
import { formatDate } from "@/lib/format";
import type { OnboardingJourney, OnboardingPhase } from "@/types/onboarding";

const PHASES: { id: OnboardingPhase; label: string }[] = [
  { id: "day1", label: "Day 1" },
  { id: "week1", label: "Week 1" },
  { id: "month1", label: "Month 1" },
  { id: "day90", label: "Day 90" },
];
const VIEWS: TabItem[] = [
  { value: "active", label: "Aktif" },
  { value: "activity", label: "Activity" },
];
const progressOf = (j: OnboardingJourney) => (j.tasks.length ? Math.round((j.tasks.filter((t) => t.done).length / j.tasks.length) * 100) : 0);

export function OnboardingPage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const journeys = useOnboardingStore((s) => s.journeys);
  const deleteJourney = useOnboardingStore((s) => s.deleteJourney);
  const editable = canEdit(role, "people");
  const [view, setView] = useState("active");
  const [formFor, setFormFor] = useState<OnboardingJourney | "new" | null>(null);
  const [delFor, setDelFor] = useState<OnboardingJourney | null>(null);

  if (!canView(role, "people")) return <NoAccessNotice message="Onboarding hanya untuk manajer & HR." />;

  const active = journeys.filter((j) => !j.finishedAt);
  const finished = journeys.filter((j) => j.finishedAt);

  return (
    <>
      <PageHeader
        title="Onboarding"
        description="Journey Day 1–90 per hire. Onboarding yang selesai pindah ke Activity."
        actions={editable ? <Button onClick={() => setFormFor("new")}><Plus className="h-4 w-4" /> Tambah hire</Button> : undefined}
      />

      <Tabs items={VIEWS} value={view} onChange={setView} className="mb-4" />

      {view === "active" ? (
        active.length === 0 ? (
          <EmptyState title="Belum ada onboarding aktif" />
        ) : (
          <div className="space-y-6">
            {active.map((j) => (
              <JourneyCard key={j.id} journey={j} editable={editable} onEdit={() => setFormFor(j)} onDelete={() => setDelFor(j)} />
            ))}
          </div>
        )
      ) : (
        <ActivityView journeys={finished} editable={editable} />
      )}

      <OnboardingFormModal open={formFor !== null} onClose={() => setFormFor(null)} journey={formFor && formFor !== "new" ? formFor : undefined} />
      <ConfirmDialog
        open={!!delFor}
        onClose={() => setDelFor(null)}
        onConfirm={() => { if (delFor) deleteJourney(delFor.id); setDelFor(null); }}
        title="Hapus onboarding?"
        message={delFor ? `Journey ${memberById(delFor.employeeId)?.name ?? ""} akan dihapus.` : ""}
      />
    </>
  );
}

function JourneyCard({ journey, editable, onEdit, onDelete }: { journey: OnboardingJourney; editable: boolean; onEdit: () => void; onDelete: () => void }) {
  const { toggleTask, addTask, updateTask, deleteTask, finishJourney } = useOnboardingStore();
  const member = memberById(journey.employeeId);
  const progress = progressOf(journey);
  const allDone = journey.tasks.length > 0 && progress === 100;

  const [addingPhase, setAddingPhase] = useState<OnboardingPhase | null>(null);
  const [newLabel, setNewLabel] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [editLabel, setEditLabel] = useState("");

  const submitAdd = (phase: OnboardingPhase) => {
    if (newLabel.trim().length >= 2) addTask(journey.id, newLabel.trim(), phase);
    setNewLabel("");
    setAddingPhase(null);
  };
  const submitEdit = () => {
    if (editId && editLabel.trim().length >= 2) updateTask(journey.id, editId, editLabel.trim());
    setEditId(null);
  };

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2 text-base">
          {member && <Avatar name={member.name} size="sm" />}
          {member?.name} <span className="text-sm font-normal text-muted-foreground">· {journey.role}</span>
        </CardTitle>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">mulai {formatDate(journey.startDate)}</span>
          <Badge variant={progress >= 80 ? "success" : "warning"}>{progress}%</Badge>
          {editable && (
            <>
              <Button size="sm" variant={allDone ? "primary" : "outline"} onClick={() => finishJourney(journey.id)} title="Tandai onboarding selesai">
                <CheckCircle2 className="h-4 w-4" /> Selesai
              </Button>
              <Button size="icon" variant="ghost" onClick={onEdit} aria-label="Edit"><Pencil className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost" onClick={onDelete} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
            </>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 tablet:grid-cols-2 desktop:grid-cols-4">
          {PHASES.map((phase) => {
            const tasks = journey.tasks.filter((t) => t.phase === phase.id);
            return (
              <div key={phase.id}>
                <p className="mb-2 text-sm font-medium">{phase.label}</p>
                <div className="space-y-1.5">
                  {tasks.map((t) => (
                    <div key={t.id} className="flex items-center gap-1">
                      {editId === t.id ? (
                        <div className="flex flex-1 gap-1">
                          <Input value={editLabel} onChange={(e) => setEditLabel(e.target.value)} className="h-8 text-xs" onKeyDown={(e) => { if (e.key === "Enter") submitEdit(); }} />
                          <Button size="icon" variant="ghost" className="h-8 w-8" onClick={submitEdit} aria-label="Simpan"><Check className="h-3.5 w-3.5" /></Button>
                        </div>
                      ) : (
                        <>
                          <button
                            onClick={() => toggleTask(journey.id, t.id)}
                            className="flex flex-1 items-start gap-2 rounded-md border border-border px-2.5 py-2 text-left text-xs hover:bg-muted"
                          >
                            <span className={cn("mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border", t.done ? "border-success bg-success text-success-foreground" : "border-border")}>
                              {t.done && <Check className="h-3 w-3" />}
                            </span>
                            <span className={cn("flex-1", t.done && "text-muted-foreground line-through")}>{t.label}</span>
                          </button>
                          {editable && (
                            <>
                              <button onClick={() => { setEditId(t.id); setEditLabel(t.label); }} aria-label="Edit task" className="shrink-0 rounded p-1 text-muted-foreground hover:bg-muted"><Pencil className="h-3 w-3" /></button>
                              <button onClick={() => deleteTask(journey.id, t.id)} aria-label="Hapus task" className="shrink-0 rounded p-1 text-muted-foreground hover:bg-muted hover:text-danger"><X className="h-3 w-3" /></button>
                            </>
                          )}
                        </>
                      )}
                    </div>
                  ))}

                  {editable && (addingPhase === phase.id ? (
                    <div className="flex gap-1">
                      <Input value={newLabel} onChange={(e) => setNewLabel(e.target.value)} placeholder="Task baru…" className="h-8 text-xs" autoFocus onKeyDown={(e) => { if (e.key === "Enter") submitAdd(phase.id); if (e.key === "Escape") setAddingPhase(null); }} />
                      <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => submitAdd(phase.id)} aria-label="Tambah"><Check className="h-3.5 w-3.5" /></Button>
                    </div>
                  ) : (
                    <button onClick={() => { setAddingPhase(phase.id); setNewLabel(""); }} className="flex w-full items-center gap-1 rounded-md px-2.5 py-1.5 text-left text-xs text-muted-foreground hover:bg-muted">
                      <Plus className="h-3 w-3" /> Task
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

function ActivityView({ journeys, editable }: { journeys: OnboardingJourney[]; editable: boolean }) {
  const { reopenJourney, deleteJourney } = useOnboardingStore();
  const [q, setQ] = useState("");

  const term = q.trim().toLowerCase();
  const rows = journeys.filter((j) => {
    if (!term) return true;
    return (memberById(j.employeeId)?.name ?? "").toLowerCase().includes(term) || j.role.toLowerCase().includes(term);
  });

  const columns: Column<OnboardingJourney>[] = [
    {
      key: "member", header: "Karyawan", sortable: true, sortValue: (j) => memberById(j.employeeId)?.name ?? "",
      render: (j) => {
        const m = memberById(j.employeeId);
        return m ? <span className="flex items-center gap-2"><Avatar name={m.name} size="sm" /> {m.name}</span> : j.employeeId;
      },
    },
    { key: "role", header: "Role", sortable: true, sortValue: (j) => j.role, render: (j) => j.role },
    { key: "start", header: "Mulai", sortable: true, sortValue: (j) => j.startDate, render: (j) => formatDate(j.startDate) },
    { key: "finished", header: "Selesai", sortable: true, sortValue: (j) => j.finishedAt ?? "", render: (j) => j.finishedAt ? formatDate(j.finishedAt) : "—" },
    { key: "tasks", header: "Task", render: (j) => `${j.tasks.filter((t) => t.done).length}/${j.tasks.length}` },
    { key: "progress", header: "Progress", sortable: true, sortValue: (j) => progressOf(j), render: (j) => <Badge variant={progressOf(j) === 100 ? "success" : "warning"}>{progressOf(j)}%</Badge> },
    ...(editable ? [{
      key: "actions", header: "", className: "text-right",
      render: (j: OnboardingJourney) => (
        <div className="flex justify-end gap-1" onClick={(e) => e.stopPropagation()}>
          <Button size="sm" variant="outline" onClick={() => reopenJourney(j.id)}><RotateCcw className="h-3.5 w-3.5" /> Buka lagi</Button>
          <Button size="icon" variant="ghost" onClick={() => deleteJourney(j.id)} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
        </div>
      ),
    }] : []),
  ];

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative min-w-48 flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari karyawan / role…" className="pl-8" />
        </div>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(j) => j.id}
        empty={<EmptyState title="Belum ada onboarding selesai" description="Tandai onboarding 'Selesai' untuk memindahkannya ke sini." />}
        pageSize={12}
        selectable
        csvFilename="onboarding-selesai"
        csvColumns={[
          { header: "Karyawan", value: (j) => memberById(j.employeeId)?.name ?? "" },
          { header: "Role", value: (j) => j.role },
          { header: "Mulai", value: (j) => formatDate(j.startDate) },
          { header: "Selesai", value: (j) => j.finishedAt ? formatDate(j.finishedAt) : "" },
          { header: "Task selesai", value: (j) => `${j.tasks.filter((t) => t.done).length}/${j.tasks.length}` },
          { header: "Progress", value: (j) => `${progressOf(j)}%` },
        ]}
      />
    </>
  );
}
