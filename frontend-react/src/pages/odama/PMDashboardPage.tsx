import { isPast } from "date-fns";
import { Users, Lock, AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MetricCard } from "@/components/MetricCard";
import { CheckInCard } from "@/components/odama/CheckInCard";
import { WorkTaskCard } from "@/components/odama/WorkTaskCard";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Avatar,
  LoadingState,
} from "@/components/ui";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import {
  useMembers,
  useWorkTasks,
  useCheckins,
} from "@/hooks/useOdama";
import { todayWIB } from "@/lib/checkin";

export function PMDashboardPage() {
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
  const todayCheckins = checkins.filter((c) => c.date === today);
  const checkedIds = new Set(todayCheckins.map((c) => c.memberId));
  const notCheckedIn = members.filter((m) => !checkedIds.has(m.id));
  const blocked = tasks.filter((t) => t.status === "blocked");
  const overdue = tasks.filter(
    (t) => t.status !== "done" && isPast(new Date(`${t.deadline}T23:59:59`)),
  );

  return (
    <>
      <PageHeader title="PM Dashboard" description="Ringkasan tim hari ini." />

      <div className="grid grid-cols-1 gap-4 tablet:grid-cols-3">
        <MetricCard label="Sudah check-in" value={`${checkedIds.size}/${members.length}`} icon={Users} />
        <MetricCard label="Task blocked" value={String(blocked.length)} icon={Lock} />
        <MetricCard label="Task overdue" value={String(overdue.length)} icon={AlertTriangle} />
      </div>

      {notCheckedIn.length > 0 && (
        <Card className="mt-6">
          <CardHeader><CardTitle>Belum check-in hari ini</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {notCheckedIn.map((m) => (
              <span key={m.id} className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-sm">
                <Avatar name={m.name} size="sm" /> {m.name}
              </span>
            ))}
          </CardContent>
        </Card>
      )}

      <div className="mt-6 grid grid-cols-1 gap-6 desktop:grid-cols-2">
        {blocked.length > 0 && (
          <Card>
            <CardHeader><CardTitle>Task blocked</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {blocked.map((t) => <WorkTaskCard key={t.id} task={t} />)}
            </CardContent>
          </Card>
        )}
        {overdue.length > 0 && (
          <Card>
            <CardHeader><CardTitle>Task overdue</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {overdue.map((t) => <WorkTaskCard key={t.id} task={t} />)}
            </CardContent>
          </Card>
        )}
      </div>

      <h2 className="mb-3 mt-8 text-sm font-semibold text-muted-foreground">
        Check-in hari ini ({todayCheckins.length})
      </h2>
      {todayCheckins.length === 0 ? (
        <p className="text-sm text-muted-foreground">Belum ada check-in masuk.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 desktop:grid-cols-2">
          {todayCheckins.map((c) => <CheckInCard key={c.id} checkin={c} />)}
        </div>
      )}
    </>
  );
}
