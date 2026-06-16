import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { Modal } from "@/components/ui";
import { allNavItems } from "@/routes/navigation";
import { useUiStore } from "@/stores/uiStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import { cn } from "@/lib/cn";

export function CommandPalette() {
  const open = useUiStore((s) => s.commandOpen);
  const setOpen = useUiStore((s) => s.setCommandOpen);
  const role = useWorkspaceStore((s) => s.member.role);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  // Global ⌘K / Ctrl+K shortcut.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const results = useMemo(
    () =>
      allNavItems.filter(
        (i) =>
          (!i.module || canView(role, i.module)) &&
          i.label.toLowerCase().includes(query.toLowerCase()),
      ),
    [query, role],
  );

  const go = (to: string) => {
    navigate(to);
    setOpen(false);
  };

  return (
    <Modal open={open} onClose={() => setOpen(false)} className="max-w-xl p-0">
      <div className="flex items-center gap-2 border-b border-border px-4">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Jump to a page…"
          className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>
      <ul className="max-h-80 overflow-y-auto p-2">
        {results.length === 0 && (
          <li className="px-3 py-6 text-center text-sm text-muted-foreground">
            No matches
          </li>
        )}
        {results.map((item) => (
          <li key={item.to}>
            <button
              onClick={() => go(item.to)}
              className={cn(
                "flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm",
                "hover:bg-muted",
              )}
            >
              <item.icon className="h-4 w-4 text-muted-foreground" />
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </Modal>
  );
}
