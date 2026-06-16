import { useSearchParams } from "react-router-dom";
import { Tabs, type TabItem } from "@/components/ui";
import { WorkProjectsPage } from "@/pages/odama/WorkProjectsPage";
import { MyTasksPage } from "@/pages/odama/MyTasksPage";

const TABS: TabItem[] = [
  { value: "projects", label: "Projects" },
  { value: "tasks", label: "My Tasks" },
];

/** Merged delivery surface (Revision Fase 4): Projects + My Tasks as tabs. */
export function WorkPage() {
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") === "tasks" ? "tasks" : "projects";

  return (
    <div>
      <Tabs items={TABS} value={tab} onChange={(v) => setParams({ tab: v }, { replace: true })} className="mb-4" />
      {tab === "projects" ? <WorkProjectsPage /> : <MyTasksPage />}
    </div>
  );
}
