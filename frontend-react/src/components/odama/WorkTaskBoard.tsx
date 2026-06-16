import { WorkTaskCard } from "./WorkTaskCard";
import type { WorkTask, WorkTaskStatus } from "@/types/odama";

const COLUMNS: { id: WorkTaskStatus; label: string }[] = [
  { id: "todo", label: "To do" },
  { id: "in_progress", label: "In progress" },
  { id: "blocked", label: "Blocked" },
  { id: "done", label: "Done" },
];

/** Kanban grouped by status (PRD 2 PM-02). `done` column is omitted when the
 *  caller hides completed tasks. */
export function WorkTaskBoard({
  tasks,
  hideDone = false,
}: {
  tasks: WorkTask[];
  hideDone?: boolean;
}) {
  const columns = hideDone ? COLUMNS.filter((c) => c.id !== "done") : COLUMNS;

  return (
    <div
      className={`grid grid-cols-1 gap-4 tablet:grid-cols-2 ${
        columns.length === 4 ? "desktop:grid-cols-4" : "desktop:grid-cols-3"
      }`}
    >
      {columns.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.id);
        return (
          <div key={col.id}>
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="text-sm font-medium">{col.label}</span>
              <span className="text-xs text-muted-foreground">
                {colTasks.length}
              </span>
            </div>
            <div className="min-h-24 space-y-2 rounded-lg bg-muted/40 p-2">
              {colTasks.length === 0 ? (
                <p className="px-2 py-6 text-center text-xs text-muted-foreground">
                  No tasks
                </p>
              ) : (
                colTasks.map((t) => <WorkTaskCard key={t.id} task={t} />)
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
