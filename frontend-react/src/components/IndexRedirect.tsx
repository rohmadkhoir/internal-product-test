import { Navigate } from "react-router-dom";
import { useWorkspaceStore } from "@/stores/workspaceStore";

/** Role-aware landing: clients → portal, employees → workspace. */
export function IndexRedirect() {
  const role = useWorkspaceStore((s) => s.member.role);
  return <Navigate to={role === "client" ? "/portal" : "/workspace"} replace />;
}
