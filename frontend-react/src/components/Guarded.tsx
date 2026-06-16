import { NoAccessNotice } from "@/components/NoAccessNotice";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView, type PermModule } from "@/lib/permissions";

/** Route-level permission gate (PRD3 §22). Wrap a route element:
 *  `element: <Guarded module="sales"><DealsPage /></Guarded>`. */
export function Guarded({
  module,
  children,
}: {
  module: PermModule;
  children: React.ReactNode;
}) {
  const role = useWorkspaceStore((s) => s.member.role);
  return canView(role, module) ? <>{children}</> : <NoAccessNotice />;
}
