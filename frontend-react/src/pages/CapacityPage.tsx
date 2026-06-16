import { AlertTriangle, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MetricCard } from "@/components/MetricCard";
import { UtilizationBar } from "@/components/capacity/UtilizationBar";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Avatar,
  Badge,
  LoadingState,
} from "@/components/ui";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView, isDeliveryRole } from "@/lib/permissions";
import { useMembers, useWorkProjects, useWorkTasks } from "@/hooks/useOdama";
import {
  utilizationOf,
  capacityLevel,
  isOverloaded,
  whoOnToday,
  CAPACITY_CAP,
  PROJECT_TYPE_LABEL,
} from "@/lib/capacity";
import { todayWIB } from "@/lib/checkin";

export function CapacityPage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const { data: members, loading: l1 } = useMembers();
  const { data: projects } = useWorkProjects();
  const { data: tasks } = useWorkTasks();

  if (l1) return <LoadingState />;
  if (!canView(role, "pm")) return <NoAccessNotice />;

  const rows = members
    .filter((m) => isDeliveryRole(m.role))
    .map((m) => ({
      member: m,
      util: utilizationOf(m.id, projects),
      projects: projects.filter((p) => p.memberIds.includes(m.id)),
    }))
    .sort((a, b) => b.util - a.util);

  const overloaded = rows.filter((r) => isOverloaded(r.util));
  const onToday = whoOnToday(tasks, todayWIB());
  const avg = rows.length
    ? Math.round(rows.reduce((s, r) => s + r.util, 0) / rows.length)
    : 0;

  return (
    <>
      <PageHeader
        title="Capacity & Workload"
        description={`Cap ${CAPACITY_CAP}% · bobot per tipe project (25/15/10/10).`}
      />

      <div className="grid grid-cols-1 gap-4 tablet:grid-cols-3">
        <MetricCard label="Rata-rata utilization" value={`${avg}%`} icon={Users} />
        <MetricCard label="Overload (>120%)" value={String(overloaded.length)} icon={AlertTriangle} />
        <MetricCard label="On today" value={String(onToday.size)} icon={Users} />
      </div>

      {overloaded.length > 0 && (
        <div className="mt-6 flex items-start gap-2 rounded-lg border border-danger/30 bg-danger/5 p-4 text-sm text-danger">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            {overloaded.map((r) => r.member.name).join(", ")} melebihi {CAPACITY_CAP}% —
            pertimbangkan realokasi atau hire freelance (PRD3 §15.3).
          </span>
        </div>
      )}

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Utilization per orang</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {rows.map(({ member, util, projects: mp }) => (
            <div key={member.id} className="flex flex-col gap-2 tablet:flex-row tablet:items-center">
              <div className="flex w-56 shrink-0 items-center gap-2">
                <Avatar name={member.name} size="sm" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{member.name}</p>
                  <p className="text-xs text-muted-foreground">{member.title}</p>
                </div>
                {onToday.has(member.id) && (
                  <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-success" title="On today" />
                )}
              </div>
              <div className="flex-1">
                <UtilizationBar util={util} />
              </div>
              <div className="hidden w-28 shrink-0 justify-end gap-1 desktop:flex">
                <Badge
                  variant={
                    capacityLevel(util) === "overloaded"
                      ? "danger"
                      : capacityLevel(util) === "high"
                        ? "warning"
                        : "neutral"
                  }
                >
                  {mp.length} project
                </Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Who's on today</CardTitle>
        </CardHeader>
        <CardContent>
          {onToday.size === 0 ? (
            <p className="text-sm text-muted-foreground">Belum ada yang aktif hari ini.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {[...onToday].map((id) => {
                const m = members.find((x) => x.id === id);
                return m ? (
                  <span key={id} className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-sm">
                    <Avatar name={m.name} size="sm" /> {m.name}
                  </span>
                ) : null;
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <p className="mt-4 text-xs text-muted-foreground">
        Bobot project: {Object.values(PROJECT_TYPE_LABEL).join(" 25% · ")} (lihat §40).
        Garis vertikal pada bar = cap {CAPACITY_CAP}%.
      </p>
    </>
  );
}
