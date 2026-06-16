import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Input,
  Avatar,
  DataTable,
  EmptyState,
  LoadingState,
  type Column,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { useActivities, useContacts, useCompanies, useDeals } from "@/hooks/useCrm";
import { userById } from "@/fixtures";
import { formatDate } from "@/lib/format";
import type { Activity, ActivityType } from "@/types";

const TYPES: ActivityType[] = ["email", "call", "meeting", "note", "task"];
const field = "h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function ActivityPage() {
  const { data: activities, loading } = useActivities();
  const { data: contacts } = useContacts();
  const { data: companies } = useCompanies();
  const { data: deals } = useDeals();
  const [q, setQ] = useState("");
  const [type, setType] = useState("all");

  const relatedName = useMemo(() => {
    return (a: Activity): string => {
      const { type: t, id } = a.relatedTo;
      if (t === "contact") return contacts.find((c) => c.id === id)?.name ?? id;
      if (t === "company") return companies.find((c) => c.id === id)?.name ?? id;
      if (t === "deal") return deals.find((d) => d.id === id)?.name ?? id;
      return id;
    };
  }, [contacts, companies, deals]);

  if (loading) return <LoadingState />;

  const term = q.trim().toLowerCase();
  const rows = activities.filter((a) => {
    if (type !== "all" && a.type !== type) return false;
    if (!term) return true;
    return (
      a.summary.toLowerCase().includes(term) ||
      relatedName(a).toLowerCase().includes(term) ||
      (userById(a.userId)?.name ?? "").toLowerCase().includes(term)
    );
  });

  const columns: Column<Activity>[] = [
    {
      key: "createdAt", header: "Date", sortable: true, sortValue: (a) => a.createdAt,
      render: (a) => <span className="whitespace-nowrap text-muted-foreground">{formatDate(a.createdAt)}</span>,
    },
    { key: "type", header: "Type", sortable: true, sortValue: (a) => a.type, render: (a) => <StatusBadge status={a.type} /> },
    {
      key: "summary", header: "Summary",
      render: (a) => (
        <div>
          <p className="font-medium">{a.summary}</p>
          {a.body && <p className="text-xs text-muted-foreground">{a.body}</p>}
        </div>
      ),
    },
    {
      key: "related", header: "Related",
      render: (a) => <span className="text-muted-foreground">{a.relatedTo.type} · {relatedName(a)}</span>,
    },
    {
      key: "user", header: "By",
      render: (a) => {
        const u = userById(a.userId);
        return u ? <span className="flex items-center gap-2"><Avatar name={u.name} size="sm" /> {u.name}</span> : "—";
      },
    },
  ];

  return (
    <>
      <PageHeader title="Activity" description="Log aktivitas lintas record — cari & filter." />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-48">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari summary, record, atau orang…" className="pl-8" />
        </div>
        <select className={cn(field)} value={type} onChange={(e) => setType(e.target.value)} aria-label="Filter tipe">
          <option value="all">Semua tipe</option>
          {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(a) => a.id}
        empty={<EmptyState title="Tidak ada activity" description="Coba ubah kata kunci atau filter." />}
        pageSize={15}
        selectable
        csvFilename="activity"
        csvColumns={[
          { header: "Date", value: (a) => formatDate(a.createdAt) },
          { header: "Type", value: (a) => a.type },
          { header: "Summary", value: (a) => a.summary },
          { header: "Detail", value: (a) => a.body ?? "" },
          { header: "Related", value: (a) => `${a.relatedTo.type} · ${relatedName(a)}` },
          { header: "By", value: (a) => userById(a.userId)?.name ?? "" },
        ]}
      />
    </>
  );
}
