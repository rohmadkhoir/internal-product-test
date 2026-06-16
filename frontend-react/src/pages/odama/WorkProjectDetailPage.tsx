import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, ChevronRight, ChevronLeft, AlertTriangle, MessageSquareQuote, Trash2, Pencil } from "lucide-react";
import { ProjectFormModal } from "@/components/odama/ProjectFormModal";
import { PageHeader } from "@/components/PageHeader";
import { WorkTaskBoard } from "@/components/odama/WorkTaskBoard";
import { WorkTaskCard } from "@/components/odama/WorkTaskCard";
import { TaskFormModal } from "@/components/odama/TaskFormModal";
import { LifecycleStepper } from "@/components/projects/LifecycleStepper";
import { MilestoneList } from "@/components/projects/MilestoneList";
import {
  Button,
  Avatar,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Tabs,
  LoadingState,
  EmptyState,
  ConfirmDialog,
  type TabItem,
} from "@/components/ui";
import { useWorkProjects, useWorkTasks } from "@/hooks/useOdama";
import { useOdamaStore } from "@/stores/odamaDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { isManagerRole } from "@/lib/permissions";
import {
  STAGE_LABEL,
  nextStage,
  prevStage,
  isClosed,
  isProjectAtRisk,
} from "@/lib/lifecycle";
import { todayWIB } from "@/lib/checkin";
import { formatDate } from "@/lib/format";
import { PROJECT_TYPE_LABEL } from "@/lib/capacity";
import { memberById } from "@/fixtures/odama";
import type { WorkTask } from "@/types/odama";

const VIEWS: TabItem[] = [
  { value: "status", label: "By status" },
  { value: "member", label: "By member" },
];

export function WorkProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const member = useWorkspaceStore((s) => s.member);
  const isPM = isManagerRole(member.role);
  const { data: projects, loading: l1 } = useWorkProjects();
  const { data: tasks, loading: l2 } = useWorkTasks();
  const setProjectStage = useOdamaStore((s) => s.setProjectStage);
  const toggleMilestone = useOdamaStore((s) => s.toggleMilestone);
  const updateProject = useOdamaStore((s) => s.updateProject);
  const deleteProject = useOdamaStore((s) => s.deleteProject);
  const [view, setView] = useState("status");
  const [taskFormOpen, setTaskFormOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);

  if (l1 || l2) return <LoadingState />;

  const project = projects.find((p) => p.id === id);
  if (!project) return <EmptyState title="Project tidak ditemukan" />;

  const projectTasks = tasks.filter((t) => t.projectId === project.id);
  const atRisk = isProjectAtRisk(project, todayWIB());
  const next = nextStage(project.stage);
  const prev = prevStage(project.stage);

  return (
    <>
      <Button variant="ghost" size="sm" className="mb-2" onClick={() => navigate("/workspace/projects")}>
        <ArrowLeft className="h-4 w-4" /> Projects
      </Button>

      <PageHeader
        title={project.name}
        description={project.description}
        actions={
          <div className="flex items-center gap-2">
            <Badge variant="neutral">{PROJECT_TYPE_LABEL[project.type]}</Badge>
            {atRisk ? (
              <Badge variant="danger">At-risk</Badge>
            ) : (
              <Badge variant="success">On-track</Badge>
            )}
            {isPM && (
              <>
                <Button onClick={() => setTaskFormOpen(true)}>
                  <Plus className="h-4 w-4" /> Task baru
                </Button>
                <Button variant="outline" size="sm" onClick={() => setEditOpen(true)} aria-label="Edit project">
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => setConfirmDel(true)} aria-label="Hapus project">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        }
      />

      <ProjectFormModal open={editOpen} onClose={() => setEditOpen(false)} project={project} />
      <ConfirmDialog
        open={confirmDel}
        onClose={() => setConfirmDel(false)}
        onConfirm={() => { deleteProject(project.id); navigate("/workspace/projects"); }}
        title="Hapus project?"
        message={`Project "${project.name}" beserta semua task-nya akan dihapus permanen.`}
      />

      <TaskFormModal
        open={taskFormOpen}
        onClose={() => setTaskFormOpen(false)}
        presetProjectId={project.id}
      />

      {/* Lifecycle 7-stage (PRD3 §15.2) */}
      <Card className="mb-6">
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Lifecycle — {STAGE_LABEL[project.stage]}</CardTitle>
          <span className="text-xs text-muted-foreground">Deadline {formatDate(project.deadline)}</span>
        </CardHeader>
        <CardContent className="space-y-5">
          <LifecycleStepper stage={project.stage} />

          {isPM && !isClosed(project.stage) && (
            <div className="flex flex-wrap items-center gap-2">
              {prev && (
                <Button variant="outline" size="sm" onClick={() => setProjectStage(project.id, prev)}>
                  <ChevronLeft className="h-4 w-4" /> {STAGE_LABEL[prev]}
                </Button>
              )}
              {next && (
                <Button size="sm" onClick={() => setProjectStage(project.id, next)}>
                  Lanjut ke {STAGE_LABEL[next]} <ChevronRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          )}

          {atRisk && (
            <div className="flex items-start gap-2 rounded-md border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>Milestone lewat deadline — eskalasi ke Lead PM/COO (PRD3 §15.2).</span>
            </div>
          )}

          <div>
            <p className="mb-2 text-sm font-medium">Milestones</p>
            <MilestoneList
              milestones={project.milestones}
              canManage={isPM}
              onToggle={(mid) => toggleMilestone(project.id, mid)}
            />
          </div>

          {/* Handover gate (PRD3 §15.2 acceptance — sign-off + testimonial) */}
          {project.stage === "handover" && (
            <div className="space-y-2 rounded-md border border-border p-3">
              <p className="text-sm font-medium">Handover checklist</p>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={!!project.signedOff}
                  disabled={!isPM}
                  onChange={(e) => updateProject(project.id, { signedOff: e.target.checked })}
                />
                Client sign-off diterima
              </label>
              <Button
                size="sm"
                variant="outline"
                disabled={!isPM || project.testimonialRequested}
                onClick={() => updateProject(project.id, { testimonialRequested: true })}
              >
                <MessageSquareQuote className="h-4 w-4" />
                {project.testimonialRequested ? "Testimonial diminta" : "Minta testimonial"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Tabs items={VIEWS} value={view} onChange={setView} />
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Tim:</span>
          <div className="flex -space-x-1.5">
            {project.memberIds.map((mid) => {
              const m = memberById(mid);
              return m ? <Avatar key={mid} name={m.name} size="sm" /> : null;
            })}
          </div>
        </div>
      </div>

      {!isPM && (
        <p className="mb-3 text-xs text-muted-foreground">
          Mode read-only — kamu bisa membuka task, tapi hanya bisa mengubah status task milikmu.
        </p>
      )}

      {view === "status" ? (
        <WorkTaskBoard tasks={projectTasks} />
      ) : (
        <ByMember tasks={projectTasks} memberIds={project.memberIds} />
      )}
    </>
  );
}

function ByMember({
  tasks,
  memberIds,
}: {
  tasks: WorkTask[];
  memberIds: string[];
}) {
  return (
    <div className="space-y-6">
      {memberIds.map((mid) => {
        const m = memberById(mid);
        const memberTasks = tasks.filter((t) => t.assigneeIds.includes(mid));
        if (!m) return null;
        return (
          <div key={mid}>
            <div className="mb-2 flex items-center gap-2">
              <Avatar name={m.name} size="sm" />
              <span className="text-sm font-medium">{m.name}</span>
              <span className="text-xs text-muted-foreground">· {memberTasks.length} task</span>
            </div>
            {memberTasks.length === 0 ? (
              <p className="pl-9 text-xs text-muted-foreground">Tidak ada task.</p>
            ) : (
              <div className="grid grid-cols-1 gap-3 tablet:grid-cols-2 desktop:grid-cols-3">
                {memberTasks.map((t) => (
                  <WorkTaskCard key={t.id} task={t} />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
