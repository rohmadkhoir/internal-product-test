import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ProjectFormModal } from "@/components/odama/ProjectFormModal";
import {
  Button,
  Avatar,
  Badge,
  Input,
  DataTable,
  EmptyState,
  LoadingState,
  type Column,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { useWorkProjects, useWorkTasks } from "@/hooks/useOdama";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { isManagerRole } from "@/lib/permissions";
import { STAGE_LABEL, STAGES, isProjectAtRisk } from "@/lib/lifecycle";
import { todayWIB } from "@/lib/checkin";
import { memberById } from "@/fixtures/odama";
import type { WorkProject } from "@/types/odama";

const field = "h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function WorkProjectsPage() {
  const navigate = useNavigate();
  const member = useWorkspaceStore((s) => s.member);
  const isPM = isManagerRole(member.role);
  const { data: projects, loading: l1 } = useWorkProjects();
  const { data: tasks, loading: l2 } = useWorkTasks();
  const [formOpen, setFormOpen] = useState(false);
  const [q, setQ] = useState("");
  const [stage, setStage] = useState("all");

  if (l1 || l2) return <LoadingState />;

  const today = todayWIB();

  // PRD 2 §8.4 — members only see projects they belong to.
  const visible = isPM ? projects : projects.filter((p) => p.memberIds.includes(member.id));

  const openTasks = (p: WorkProject) => tasks.filter((t) => t.projectId === p.id && t.status !== "done").length;
  const pmName = (p: WorkProject) => memberById(p.ownerId)?.name ?? "—";

  const term = q.trim().toLowerCase();
  const rows = visible.filter((p) => {
    if (stage !== "all" && p.stage !== stage) return false;
    if (!term) return true;
    return p.name.toLowerCase().includes(term) || (p.description ?? "").toLowerCase().includes(term);
  });

  const columns: Column<WorkProject>[] = [
    {
      key: "name", header: "Project", sortable: true, sortValue: (p) => p.name,
      render: (p) => (
        <div>
          <p className="font-medium">{p.name}</p>
          <p className="line-clamp-1 text-xs text-muted-foreground">{p.description}</p>
        </div>
      ),
    },
    { key: "stage", header: "Stage", sortable: true, sortValue: (p) => p.stage, render: (p) => <Badge variant="primary">{STAGE_LABEL[p.stage]}</Badge> },
    { key: "open", header: "Task aktif", sortable: true, sortValue: (p) => openTasks(p), render: (p) => `${openTasks(p)}` },
    {
      key: "team", header: "Tim",
      render: (p) => (
        <div className="flex -space-x-1.5">
          {p.memberIds.slice(0, 5).map((id) => {
            const m = memberById(id);
            return m ? <Avatar key={id} name={m.name} size="sm" /> : null;
          })}
        </div>
      ),
    },
    { key: "pm", header: "PM", sortable: true, sortValue: (p) => pmName(p), render: (p) => pmName(p) },
    { key: "risk", header: "Status", render: (p) => isProjectAtRisk(p, today) ? <Badge variant="danger">At-risk</Badge> : <Badge variant="neutral">On-track</Badge> },
  ];

  return (
    <>
      <PageHeader
        title="Projects"
        description={isPM ? "Kelola semua project aktif." : "Project yang kamu ikuti (read-only)."}
        actions={isPM ? <Button onClick={() => setFormOpen(true)}><Plus className="h-4 w-4" /> Project baru</Button> : undefined}
      />

      <ProjectFormModal open={formOpen} onClose={() => setFormOpen(false)} />

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative min-w-48 flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari project…" className="pl-8" />
        </div>
        <select className={cn(field)} value={stage} onChange={(e) => setStage(e.target.value)} aria-label="Filter stage">
          <option value="all">Semua stage</option>
          {STAGES.map((s) => <option key={s} value={s}>{STAGE_LABEL[s]}</option>)}
        </select>
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(p) => p.id}
        onRowClick={(p) => navigate(`/workspace/projects/${p.id}`)}
        empty={<EmptyState title="Belum ada project" description="Ubah filter atau buat project baru." />}
        pageSize={12}
        selectable
        csvFilename="projects"
        csvColumns={[
          { header: "Project", value: (p) => p.name },
          { header: "Deskripsi", value: (p) => p.description ?? "" },
          { header: "Stage", value: (p) => STAGE_LABEL[p.stage] },
          { header: "Task aktif", value: (p) => openTasks(p) },
          { header: "Anggota", value: (p) => p.memberIds.length },
          { header: "PM", value: (p) => pmName(p) },
          { header: "Status", value: (p) => isProjectAtRisk(p, today) ? "At-risk" : "On-track" },
        ]}
      />
    </>
  );
}
