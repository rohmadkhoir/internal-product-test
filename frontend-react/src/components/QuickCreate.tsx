import { useState } from "react";
import { Plus, Inbox, ListChecks, Receipt, ShieldCheck } from "lucide-react";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView, canEdit, isManagerRole } from "@/lib/permissions";
import { LeadFormModal } from "@/components/sales/LeadFormModal";
import { TaskFormModal } from "@/components/odama/TaskFormModal";
import { InvoiceFormModal } from "@/components/finance/InvoiceFormModal";
import { RequestFormModal } from "@/components/approvals/RequestFormModal";

type Target = "lead" | "task" | "invoice" | "request";

/** Quick-create from the top bar (PRD3 §13). Role-aware. */
export function QuickCreate() {
  const role = useWorkspaceStore((s) => s.member.role);
  const [open, setOpen] = useState(false);
  const [modal, setModal] = useState<Target | null>(null);

  const items: { key: Target; label: string; icon: typeof Plus; show: boolean }[] = [
    { key: "lead", label: "Lead", icon: Inbox, show: canView(role, "pipeline") },
    { key: "task", label: "Task", icon: ListChecks, show: isManagerRole(role) },
    { key: "invoice", label: "Invoice", icon: Receipt, show: canEdit(role, "billing") },
    { key: "request", label: "Approval request", icon: ShieldCheck, show: true },
  ];
  const visible = items.filter((i) => i.show);
  if (visible.length === 0) return null;

  const choose = (t: Target) => {
    setModal(t);
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 rounded-md bg-primary px-2.5 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        aria-label="Quick create"
      >
        <Plus className="h-4 w-4" />
        <span className="hidden tablet:inline">Create</span>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-50 mt-2 w-48 rounded-lg border border-border bg-popover p-1 shadow-lg">
            {visible.map((i) => (
              <button
                key={i.key}
                onClick={() => choose(i.key)}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-muted"
              >
                <i.icon className="h-4 w-4 text-muted-foreground" /> {i.label}
              </button>
            ))}
          </div>
        </>
      )}

      <LeadFormModal open={modal === "lead"} onClose={() => setModal(null)} />
      <TaskFormModal open={modal === "task"} onClose={() => setModal(null)} />
      <InvoiceFormModal open={modal === "invoice"} onClose={() => setModal(null)} />
      <RequestFormModal open={modal === "request"} onClose={() => setModal(null)} />
    </div>
  );
}
