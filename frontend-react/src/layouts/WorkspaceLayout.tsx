import { Outlet, useLocation } from "react-router-dom";
import { FloatingCheckInButton } from "@/components/odama/FloatingCheckInButton";
import { useCheckins } from "@/hooks/useOdama";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { todayWIB } from "@/lib/checkin";

/** Wraps every /workspace/* page; surfaces the quick-action check-in button
 *  (PRD 2 §7) with its colour-coded status. */
export function WorkspaceLayout() {
  const member = useWorkspaceStore((s) => s.member);
  const { data: checkins } = useCheckins();
  const { pathname } = useLocation();

  const todayCheckin = checkins.find(
    (c) => c.memberId === member.id && c.date === todayWIB(),
  );
  const onCheckinPage = pathname.startsWith("/workspace/checkin");

  return (
    <>
      <Outlet />
      {!onCheckinPage && <FloatingCheckInButton todayCheckin={todayCheckin} />}
    </>
  );
}
