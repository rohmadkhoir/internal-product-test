import { NavLink } from "react-router-dom";
import { Boxes, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { navigation } from "@/routes/navigation";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { useUiStore } from "@/stores/uiStore";
import { canView } from "@/lib/permissions";

function Brand() {
  return (
    <div className="flex h-14 items-center gap-2 border-b border-border px-5">
      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Boxes className="h-4 w-4" />
      </span>
      <div className="leading-tight">
        <p className="font-semibold tracking-tight">Altab</p>
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">by Odama</p>
      </div>
    </div>
  );
}

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const role = useWorkspaceStore((s) => s.member.role);
  return (
    <nav className="flex-1 space-y-6 overflow-y-auto p-3">
      {navigation.map((group) => {
        const items = group.items.filter((i) => !i.module || canView(role, i.module));
        if (items.length === 0) return null;
        return (
          <div key={group.label}>
            <p className="px-3 pb-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )
                    }
                  >
                    <item.icon className="h-4 w-4" aria-hidden />
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  const sidebarOpen = useUiStore((s) => s.sidebarOpen);
  const mobileNavOpen = useUiStore((s) => s.mobileNavOpen);
  const setMobileNav = useUiStore((s) => s.setMobileNav);

  return (
    <>
      {/* Desktop inline sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 border-r border-border bg-card desktop:flex desktop:flex-col",
          sidebarOpen ? "desktop:w-64" : "desktop:w-0 desktop:overflow-hidden",
        )}
      >
        <Brand />
        <NavList />
      </aside>

      {/* Mobile / tablet drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 desktop:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileNav(false)} aria-hidden />
          <aside className="absolute left-0 top-0 flex h-full w-72 max-w-[85%] flex-col border-r border-border bg-card shadow-lg">
            <div className="flex items-center justify-between border-b border-border pr-2">
              <Brand />
              <button
                onClick={() => setMobileNav(false)}
                className="rounded-md p-2 text-muted-foreground hover:bg-muted"
                aria-label="Tutup menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <NavList onNavigate={() => setMobileNav(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
