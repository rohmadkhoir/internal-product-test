import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { LayoutGrid, List } from "lucide-react";
import { Tabs, type TabItem } from "@/components/ui";
import { cn } from "@/lib/cn";
import { LeadInboxPage } from "@/pages/sales/LeadInboxPage";
import { DealsPage } from "@/pages/DealsPage";

const SECTIONS: TabItem[] = [
  { value: "leads", label: "Leads" },
  { value: "deals", label: "Deals" },
];

export type PipelineView = "board" | "list";

/**
 * Unified sales pipeline (graduation model). Toolbar: left = Leads|Deals switch,
 * right = Board|List view switch (Revision Fase 2). The two boards are tabs of a
 * single Pipeline surface.
 */
export function PipelinePage() {
  const [params, setParams] = useSearchParams();
  const section = params.get("tab") === "deals" ? "deals" : "leads";
  const [view, setView] = useState<PipelineView>("board");

  return (
    <div>
      <div className="mb-4 flex flex-col gap-1">
        <h1 className="text-xl font-semibold">Pipeline</h1>
        <p className="text-sm text-muted-foreground">
          Satu alur, dua tahap. <span className="font-medium">Leads</span> =
          menyaring (new → qualified); saat{" "}
          <span className="font-medium">Qualified</span> otomatis lahir{" "}
          <span className="font-medium">Deal</span>. <span className="font-medium">Deals</span> =
          menutup (proposal → Closed Won → client + invoice).
        </p>
      </div>

      {/* Toolbar: left = section switch, right = view switch */}
      <div className="mb-4 flex items-center justify-between gap-4">
        <Tabs
          items={SECTIONS}
          value={section}
          onChange={(v) => setParams({ tab: v }, { replace: true })}
        />
        <div className="flex items-center rounded-md border border-border p-0.5">
          <ViewButton active={view === "board"} onClick={() => setView("board")} label="Board"><LayoutGrid className="h-4 w-4" /></ViewButton>
          <ViewButton active={view === "list"} onClick={() => setView("list")} label="List"><List className="h-4 w-4" /></ViewButton>
        </div>
      </div>

      {section === "leads" ? <LeadInboxPage view={view} /> : <DealsPage view={view} />}
    </div>
  );
}

function ViewButton({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={`Tampilan ${label}`}
      aria-pressed={active}
      className={cn(
        "grid h-7 w-8 place-items-center rounded text-muted-foreground transition-colors",
        active && "bg-muted text-foreground",
      )}
    >
      {children}
    </button>
  );
}
