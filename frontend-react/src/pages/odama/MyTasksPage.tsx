import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import {
  Button,
  Badge,
  Avatar,
  Input,
  DataTable,
  EmptyState,
  LoadingState,
  type Column,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { useWorkTasks, useWorkProjects } from "@/hooks/useOdama";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { formatDate } from "@/lib/format";
import { memberById } from "@/fixtures/odama";
import type { WorkTask, WorkTaskStatus, WorkPriority } from "@/types/odama";

const field = "h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const STATUS_LABEL: Record<WorkTaskStatus, string> = {
  todo: "To do",
  in_progress: "In progress",
  blocked: "Blocked",
  done: "Done",
};
const PRIORITY_VARIANT: Record<WorkPriority, "neutral" | "warning" | "danger"> = {
  low: "neutral",
  medium: "warning",
  high: "danger",
};

export function MyTasksPage() {
  const navigate = useNavigate();
  const member = useWorkspaceStore((s) => s.member);
  const hideDone = useWorkspaceStore((s) => s.hideDone);
  const toggleHideDone = useWorkspaceStore((s) => s.toggleHideDone);
  const { data: tasks, loading: l1 } = useWorkTasks();
  const { data: projects, loading: l2 } = useWorkProjects();
  const [projectFilter, setProjectFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [q, setQ] = useState("");

  if (l1 || l2) return <LoadingState />;

  const myProjects = projects.filter((p) => p.memberIds.includes(member.id));
  const projectName = (id: string) => projects.find((p) => p.id === id)?.name ?? "—";

  const term = q.trim().toLowerCase();
  const rows = tasks.filter((t) => {
    if (!t.assigneeIds.includes(member.id)) return false;
    if (projectFilter !== "all" && t.projectId !== projectFilter) return false;
    if (statusFilter !== "all" && t.status !== statusFilter) return false;
    if (hideDone && t.status === "done") return false;
    if (!term) return true;
    return t.title.toLowerCase().includes(term) || (t.brief ?? "").toLowerCase().includes(term);
  });

  const columns: Column<WorkTask>[] = [
    {
      key: "title", header: "Task", sortable: true, sortValue: (t) => t.title,
      render: (t) => (
        <div>
          <p className="font-medium">{t.title}</p>
          <p className="line-clamp-1 text-xs text-muted-foreground">{t.brief}</p>
        </div>
      ),
    },
    { key: "project", header: "Project", sortable: true, sortValue: (t) => projectName(t.projectId), render: (t) => projectName(t.projectId) },
    { key: "status", header: "Status", sortable: true, sortValue: (t) => t.status, render: (t) => <Badge variant={t.status === "blocked" ? "danger" : t.status === "done" ? "neutral" : "primary"}>{STATUS_LABEL[t.status]}</Badge> },
    { key: "priority", header: "Prioritas", sortable: true, sortValue: (t) => t.priority, render: (t) => <Badge variant={PRIORITY_VARIANT[t.priority]}>{t.priority}</Badge> },
    { key: "deadline", header: "Deadline", sortable: true, sortValue: (t) => t.deadline, render: (t) => <span className="text-muted-foreground">{formatDate(t.deadline)}</span> },
    {
      key: "assignees", header: "Assignee",
      render: (t) => (
        <div className="flex -space-x-1.5">
          {t.assigneeIds.slice(0, 4).map((id) => {
            const m = memberById(id);
            return m ? <Avatar key={id} name={m.name} size="sm" /> : null;
          })}
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="My Tasks"
        description="Semua task yang di-assign ke kamu, lintas project."
        actions={
          <Button variant="outline" size="sm" onClick={toggleHideDone}>
            {hideDone ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {hideDone ? "Sembunyikan selesai" : "Tampilkan selesai"}
          </Button>
        }
      />

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative min-w-48 flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari task…" className="pl-8" />
        </div>
        <select className={cn(field)} value={projectFilter} onChange={(e) => setProjectFilter(e.target.value)} aria-label="Filter project">
          <option value="all">Semua project</option>
          {myProjects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <select className={cn(field)} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filter status">
          <option value="all">Semua status</option>
          {(Object.keys(STATUS_LABEL) as WorkTaskStatus[]).map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
        </select>
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(t) => t.id}
        onRowClick={(t) => navigate(`/workspace/tasks/${t.id}`)}
        empty={<EmptyState title="Tidak ada task" description="Coba ubah filter atau tampilkan task selesai." />}
        pageSize={15}
        selectable
        csvFilename="my-tasks"
        csvColumns={[
          { header: "Task", value: (t) => t.title },
          { header: "Brief", value: (t) => t.brief ?? "" },
          { header: "Project", value: (t) => projectName(t.projectId) },
          { header: "Status", value: (t) => STATUS_LABEL[t.status] },
          { header: "Prioritas", value: (t) => t.priority },
          { header: "Deadline", value: (t) => formatDate(t.deadline) },
        ]}
      />
    </>
  );
}
