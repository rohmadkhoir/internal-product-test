import { useState } from "react";
import { Download, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { LifecycleStepper } from "@/components/projects/LifecycleStepper";
import { MilestoneList } from "@/components/projects/MilestoneList";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Badge,
  EmptyState,
} from "@/components/ui";
import { useWorkProjects } from "@/hooks/useOdama";
import { useOdamaStore } from "@/stores/odamaDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { formatDate } from "@/lib/format";
import { memberById } from "@/fixtures/odama";
import type { WorkProject } from "@/types/odama";

export function ClientPortalPage() {
  const member = useWorkspaceStore((s) => s.member);
  const { data: projects } = useWorkProjects();

  const isClient = member.role === "client";
  const visible = isClient
    ? projects.filter((p) => p.clientId === member.id)
    : projects.filter((p) => p.clientId); // managers preview all client-facing projects

  return (
    <>
      <PageHeader
        title="Client Portal"
        description={isClient ? "Progress proyek Anda — real-time." : "Pratinjau portal yang dilihat klien."}
      />

      {visible.length === 0 ? (
        <EmptyState title="Belum ada proyek" description="Proyek akan muncul di sini setelah dimulai." />
      ) : (
        <div className="space-y-6">
          {visible.map((p) => (
            <ProjectPortalCard key={p.id} project={p} clientView={isClient} />
          ))}
        </div>
      )}
    </>
  );
}

function ProjectPortalCard({ project, clientView }: { project: WorkProject; clientView: boolean }) {
  const updateProject = useOdamaStore((s) => s.updateProject);
  const [feedback, setFeedback] = useState(project.clientFeedback ?? "");
  const [sent, setSent] = useState(false);

  const pm = memberById(project.ownerId);

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>{project.name}</CardTitle>
        <Badge variant={project.signedOff ? "success" : "neutral"}>
          {project.signedOff ? "Signed off" : "In progress"}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-5">
        <LifecycleStepper stage={project.stage} />

        <div>
          <p className="mb-2 text-sm font-medium">Milestones</p>
          <MilestoneList milestones={project.milestones} canManage={false} onToggle={() => {}} />
        </div>

        <div>
          <p className="mb-2 text-sm font-medium">Deliverables</p>
          {project.deliverables && project.deliverables.length > 0 ? (
            <div className="space-y-1.5">
              {project.deliverables.map((d) => (
                <a key={d.url} href={d.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm text-primary hover:bg-muted">
                  <Download className="h-4 w-4" /> {d.name}
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Belum ada deliverable.</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span>PM: {pm?.name ?? "—"}</span>
          <span>· Deadline {formatDate(project.deadline)}</span>
        </div>

        {/* Client actions */}
        {clientView && (
          <div className="space-y-3 border-t border-border pt-4">
            {!project.signedOff && project.stage === "handover" && (
              <Button onClick={() => updateProject(project.id, { signedOff: true })}>
                <CheckCircle2 className="h-4 w-4" /> Setujui & sign-off
              </Button>
            )}
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Feedback</label>
              <textarea
                className="min-h-20 w-full rounded-md border border-input bg-background p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                placeholder="Tinggalkan masukan untuk tim…"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  updateProject(project.id, { clientFeedback: feedback.trim() });
                  setSent(true);
                }}
              >
                Kirim feedback
              </Button>
              {sent && <span className="ml-2 text-sm text-success">Terkirim ✓</span>}
            </div>
          </div>
        )}
        {!clientView && project.clientFeedback && (
          <div className="rounded-md bg-muted p-3 text-sm">
            <span className="font-medium">Feedback klien:</span> {project.clientFeedback}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
