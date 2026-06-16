import { CheckCircle2, XCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Avatar,
  Badge,
  DataTable,
  Card,
  CardContent,
  LoadingState,
  type Column,
} from "@/components/ui";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView, isManagerRole } from "@/lib/permissions";
import { useMembers, useWorkTasks, useCheckins } from "@/hooks/useOdama";
import { todayWIB, checkinHours } from "@/lib/checkin";
import type { WorkMember } from "@/types/odama";

export function TeamOverviewPage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const { data: members, loading: l1 } = useMembers();
  const { data: tasks, loading: l2 } = useWorkTasks();
  const { data: checkins, loading: l3 } = useCheckins();

  if (l1 || l2 || l3) return <LoadingState />;
  if (!canView(role, "pm")) {
    return (
      <Card>
        <CardContent className="p-8 text-center text-sm text-muted-foreground">
          Halaman ini hanya untuk Project Manager.
        </CardContent>
      </Card>
    );
  }

  const today = todayWIB();
  const checkinOf = (id: string) =>
    checkins.find((c) => c.memberId === id && c.date === today);
  const activeCount = (id: string) =>
    tasks.filter((t) => t.assigneeIds.includes(id) && t.status !== "done").length;

  const columns: Column<WorkMember>[] = [
    {
      key: "name",
      header: "Member",
      sortable: true,
      sortValue: (m) => m.name,
      render: (m) => (
        <div className="flex items-center gap-3">
          <Avatar name={m.name} size="sm" />
          <div>
            <p className="font-medium">{m.name}</p>
            <p className="text-xs text-muted-foreground">{m.title}</p>
          </div>
        </div>
      ),
    },
    { key: "role", header: "Role", render: (m) => <Badge variant={isManagerRole(m.role) ? "primary" : "neutral"}>{m.role}</Badge> },
    {
      key: "checkin",
      header: "Check-in hari ini",
      render: (m) => {
        const c = checkinOf(m.id);
        return c ? (
          <span className="flex items-center gap-1.5 text-success">
            <CheckCircle2 className="h-4 w-4" /> {checkinHours(c)}h
          </span>
        ) : (
          <span className="flex items-center gap-1.5 text-danger">
            <XCircle className="h-4 w-4" /> Belum
          </span>
        );
      },
    },
    {
      key: "blocker",
      header: "Blocker",
      render: (m) => (checkinOf(m.id)?.hasBlocker ? <StatusBadge status="blocked" /> : <span className="text-muted-foreground">—</span>),
    },
    {
      key: "workload",
      header: "Task aktif",
      sortable: true,
      sortValue: (m) => activeCount(m.id),
      render: (m) => {
        const n = activeCount(m.id);
        return (
          <span className={n >= 3 ? "font-medium text-warning" : ""}>{n}</span>
        );
      },
    },
  ];

  return (
    <>
      <PageHeader
        title="Team Overview"
        description={`${members.length} member · status check-in & workload hari ini`}
      />
      <DataTable columns={columns} rows={members} getRowId={(m) => m.id} pageSize={10} />
    </>
  );
}
