import { useState } from "react";
import { Plus, Star, Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { StatusBadge } from "@/components/StatusBadge";
import { Card, Badge, Button, Modal, Input, Tabs, DataTable, EmptyState, type TabItem, type Column } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useCandidates } from "@/hooks/useRecruitment";
import { useRecruitmentStore } from "@/stores/recruitmentDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import type { Candidate, CandidateStage } from "@/types/recruitment";

const STAGES: CandidateStage[] = ["applied", "screened", "challenge", "interview", "offer", "hired", "rejected"];
const VIEWS: TabItem[] = [
  { value: "board", label: "Board" },
  { value: "list", label: "List" },
];
const field = "h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function RecruitmentPage() {
  const me = useWorkspaceStore((s) => s.member);
  const { data: candidates } = useCandidates();
  const addCandidate = useRecruitmentStore((s) => s.addCandidate);
  const setStage = useRecruitmentStore((s) => s.setStage);
  const [view, setView] = useState("board");
  const [dragId, setDragId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", position: "", source: "LinkedIn" });

  if (!canView(me.role, "people")) return <NoAccessNotice message="Recruitment hanya untuk manajer & HR." />;

  const active = candidates.filter((c) => c.stage !== "hired" && c.stage !== "rejected").length;
  const hired = candidates.filter((c) => c.stage === "hired").length;

  const submit = () => {
    if (form.name.trim().length < 2 || form.position.trim().length < 2) return;
    addCandidate({ ...form, ownerId: me.id });
    setForm({ name: "", position: "", source: "LinkedIn" });
    setOpen(false);
  };

  return (
    <>
      <PageHeader
        title="Recruitment (ATS)"
        description={`${active} kandidat aktif · ${hired} hired.`}
        actions={<Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" /> Kandidat</Button>}
      />

      <Tabs items={VIEWS} value={view} onChange={setView} className="mb-4" />

      {view === "board" ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STAGES.map((stage) => {
            const col = candidates.filter((c) => c.stage === stage);
            return (
              <div
                key={stage}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => { if (dragId) setStage(dragId, stage); setDragId(null); }}
                className="w-56 shrink-0"
              >
                <div className="mb-2 flex items-center justify-between px-1">
                  <StatusBadge status={stage} />
                  <span className="text-xs text-muted-foreground">{col.length}</span>
                </div>
                <div className="min-h-24 space-y-2 rounded-lg bg-muted/40 p-2">
                  {col.length === 0 && <p className="px-2 py-6 text-center text-xs text-muted-foreground">—</p>}
                  {col.map((c) => (
                    <div key={c.id} draggable onDragStart={() => setDragId(c.id)} onDragEnd={() => setDragId(null)}>
                      <CandidateCard candidate={c} />
                      {/* Keyboard-accessible alternative to drag (WCAG 2.1.1) */}
                      <select
                        aria-label={`Pindahkan ${c.name} ke tahap lain`}
                        value={c.stage}
                        onChange={(e) => setStage(c.id, e.target.value as CandidateStage)}
                        className="mt-1 h-7 w-full rounded-md border border-input bg-background px-2 text-xs text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {STAGES.map((s) => (
                          <option key={s} value={s}>↦ {s}</option>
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
        <CandidateListView candidates={candidates} onStage={setStage} />
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Kandidat baru">
        <div className="space-y-3">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Nama</label>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Posisi</label>
            <Input value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} placeholder="UI/UX Designer…" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Sumber</label>
            <Input value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setOpen(false)}>Batal</Button>
            <Button onClick={submit}>Simpan</Button>
          </div>
        </div>
      </Modal>
    </>
  );
}

function CandidateListView({ candidates, onStage }: { candidates: Candidate[]; onStage: (id: string, stage: CandidateStage) => void }) {
  const [q, setQ] = useState("");
  const [stage, setStageFilter] = useState("all");

  const term = q.trim().toLowerCase();
  const rows = candidates.filter((c) => {
    if (stage !== "all" && c.stage !== stage) return false;
    if (!term) return true;
    return c.name.toLowerCase().includes(term) || c.position.toLowerCase().includes(term) || c.source.toLowerCase().includes(term);
  });

  const columns: Column<Candidate>[] = [
    { key: "name", header: "Kandidat", sortable: true, sortValue: (c) => c.name, render: (c) => <span className="font-medium">{c.name}</span> },
    { key: "position", header: "Posisi", sortable: true, sortValue: (c) => c.position, render: (c) => c.position },
    { key: "source", header: "Sumber", render: (c) => <Badge variant="neutral">{c.source}</Badge> },
    { key: "score", header: "Skor", sortable: true, sortValue: (c) => c.challengeScore ?? -1, render: (c) => c.challengeScore !== undefined ? <span className="flex items-center gap-1"><Star className="h-3 w-3" /> {c.challengeScore}</span> : "—" },
    {
      key: "stage", header: "Tahap", sortable: true, sortValue: (c) => c.stage,
      render: (c) => (
        <select
          aria-label={`Tahap ${c.name}`}
          value={c.stage}
          onChange={(e) => onStage(c.id, e.target.value as CandidateStage)}
          onClick={(e) => e.stopPropagation()}
          className="h-8 rounded-md border border-input bg-background px-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      ),
    },
  ];

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative min-w-48 flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari kandidat / posisi…" className="pl-8" />
        </div>
        <select className={cn(field)} value={stage} onChange={(e) => setStageFilter(e.target.value)} aria-label="Filter tahap">
          <option value="all">Semua tahap</option>
          {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(c) => c.id}
        empty={<EmptyState title="Tidak ada kandidat" description="Ubah filter atau tambah kandidat." />}
        pageSize={12}
        selectable
        csvFilename="kandidat"
        csvColumns={[
          { header: "Kandidat", value: (c) => c.name },
          { header: "Posisi", value: (c) => c.position },
          { header: "Sumber", value: (c) => c.source },
          { header: "Skor", value: (c) => c.challengeScore ?? "" },
          { header: "Tahap", value: (c) => c.stage },
        ]}
      />
    </>
  );
}

function CandidateCard({ candidate }: { candidate: Candidate }) {
  return (
    <Card className="space-y-1.5 p-3">
      <p className="text-sm font-medium leading-snug">{candidate.name}</p>
      <p className="text-xs text-muted-foreground">{candidate.position}</p>
      <div className="flex items-center justify-between">
        <Badge variant="neutral">{candidate.source}</Badge>
        {candidate.challengeScore !== undefined && (
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-3 w-3" /> {candidate.challengeScore}
          </span>
        )}
      </div>
    </Card>
  );
}
