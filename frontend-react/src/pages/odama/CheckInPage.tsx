import { PageHeader } from "@/components/PageHeader";
import { CheckInForm } from "@/components/odama/CheckInForm";
import { Card, CardContent, LoadingState } from "@/components/ui";
import { useWorkProjects, useCheckins } from "@/hooks/useOdama";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { todayWIB } from "@/lib/checkin";

export function CheckInPage() {
  const member = useWorkspaceStore((s) => s.member);
  const { data: projects, loading: l1 } = useWorkProjects();
  const { data: checkins, loading: l2 } = useCheckins();

  if (l1 || l2) return <LoadingState />;

  const alreadyCheckedIn = checkins.some(
    (c) => c.memberId === member.id && c.date === todayWIB() && c.type === "standup",
  );

  return (
    <>
      <PageHeader
        title="Daily Check-in"
        description="Standup, lembur, atau ajukan cuti."
      />
      <Card className="mx-auto max-w-2xl">
        <CardContent className="p-6">
          <CheckInForm
            member={member}
            projects={projects}
            alreadyCheckedIn={alreadyCheckedIn}
          />
        </CardContent>
      </Card>
    </>
  );
}
