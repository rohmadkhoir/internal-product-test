import { useState } from "react";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { ContentItemFormModal } from "@/components/content/ContentItemFormModal";
import {
  Card,
  Button,
  Badge,
  Avatar,
  Tabs,
  DataTable,
  EmptyState,
  type TabItem,
  type Column,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { useContentStore } from "@/stores/contentDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import {
  CONTENT_STATUSES, CONTENT_STATUS_LABEL,
  CONTENT_CATEGORY_LABEL, CONTENT_TYPE_LABEL,
} from "@/lib/content";
import { formatDate } from "@/lib/format";
import { memberById } from "@/fixtures/odama";
import type { ContentItem, ContentStatus } from "@/types/content";

const MONTH_NAMES = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const DAY_NAMES = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
const STATUS_DOT: Record<ContentStatus, string> = {
  todo: "bg-muted-foreground",
  in_progress: "bg-warning",
  review: "bg-primary",
  approved: "bg-success",
  done: "bg-success",
  published: "bg-success",
};

const VIEWS: TabItem[] = [
  { value: "board", label: "Board" },
  { value: "table", label: "Table" },
  { value: "calendar", label: "Calendar" },
];

export function ContentPage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const { items, setStatus } = useContentStore();
  const [view, setView] = useState("board");
  const [formFor, setFormFor] = useState<ContentItem | "new" | null>(null);

  if (!canView(role, "content")) return <NoAccessNotice />;

  return (
    <>
      <PageHeader
        title="Content"
        description="Production calendar — rencana, assign, review/approve, publish. Workload & publish-metrics = lanjutan."
        actions={<Button onClick={() => setFormFor("new")}><Plus className="h-4 w-4" /> Content baru</Button>}
      />

      <Tabs items={VIEWS} value={view} onChange={setView} className="mb-4" />

      {view === "board" && (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {CONTENT_STATUSES.map((status) => {
            const col = items.filter((i) => i.status === status);
            return (
              <div key={status} className="w-64 shrink-0">
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-sm font-medium">{CONTENT_STATUS_LABEL[status]}</span>
                  <span className="text-xs text-muted-foreground">{col.length}</span>
                </div>
                <div className="min-h-24 space-y-2 rounded-lg bg-muted/40 p-2">
                  {col.length === 0 && <p className="px-2 py-6 text-center text-xs text-muted-foreground">—</p>}
                  {col.map((i) => (
                    <div key={i.id}>
                      <ItemCard item={i} onOpen={() => setFormFor(i)} />
                      <select
                        aria-label={`Ubah status ${i.title}`}
                        value={i.status}
                        onChange={(e) => setStatus(i.id, e.target.value as ContentStatus)}
                        className="mt-1 h-7 w-full rounded-md border border-input bg-background px-2 text-xs text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {CONTENT_STATUSES.map((s) => <option key={s} value={s}>↦ {CONTENT_STATUS_LABEL[s]}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {view === "table" && <TableView items={items} onOpen={(i) => setFormFor(i)} />}
      {view === "calendar" && <CalendarView items={items} onOpen={(i) => setFormFor(i)} />}

      <ContentItemFormModal open={formFor !== null} onClose={() => setFormFor(null)} item={formFor && formFor !== "new" ? formFor : undefined} />
    </>
  );
}

function ItemCard({ item, onOpen }: { item: ContentItem; onOpen: () => void }) {
  const a = memberById(item.assigneeId);
  return (
    <Card className="cursor-pointer space-y-1.5 p-3 transition-shadow hover:shadow-md" onClick={onOpen}>
      <p className="text-sm font-medium leading-snug">{item.title}</p>
      <div className="flex flex-wrap items-center gap-1">
        <Badge variant="neutral" className="text-[10px]">{CONTENT_TYPE_LABEL[item.contentType]}</Badge>
        {item.channel && <Badge variant="primary" className="text-[10px]">{item.channel}</Badge>}
        {(item.revisionRounds ?? 0) > 0 && <Badge variant="warning" className="text-[10px]">rev {item.revisionRounds}</Badge>}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{formatDate(item.publishDate, "MMM d")}</span>
        {a && <Avatar name={a.name} size="sm" />}
      </div>
    </Card>
  );
}

function TableView({ items, onOpen }: { items: ContentItem[]; onOpen: (i: ContentItem) => void }) {
  const columns: Column<ContentItem>[] = [
    { key: "title", header: "Judul", sortable: true, sortValue: (i) => i.title, render: (i) => <span className="font-medium">{i.title}</span> },
    { key: "assignee", header: "Assignee", render: (i) => memberById(i.assigneeId)?.name ?? "—" },
    { key: "cat", header: "Kategori", render: (i) => CONTENT_CATEGORY_LABEL[i.category] },
    { key: "type", header: "Tipe", render: (i) => CONTENT_TYPE_LABEL[i.contentType] },
    { key: "channel", header: "Channel", render: (i) => i.channel ?? "—" },
    { key: "date", header: "Publish", sortable: true, sortValue: (i) => i.publishDate, render: (i) => formatDate(i.publishDate) },
    { key: "status", header: "Status", sortable: true, sortValue: (i) => i.status, render: (i) => <Badge variant="neutral">{CONTENT_STATUS_LABEL[i.status]}</Badge> },
  ];
  return <DataTable columns={columns} rows={items} getRowId={(i) => i.id} onRowClick={onOpen} empty={<EmptyState title="Belum ada content" />} pageSize={15} />;
}

function CalendarView({ items, onOpen }: { items: ContentItem[]; onOpen: (i: ContentItem) => void }) {
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth());
  const [year, setYear] = useState(now.getFullYear());

  // Group items by their publish day (date-only key, timezone-safe).
  const byDay = new Map<string, ContentItem[]>();
  for (const i of [...items].sort((a, b) => a.publishDate.localeCompare(b.publishDate))) {
    const key = i.publishDate.slice(0, 10);
    byDay.set(key, [...(byDay.get(key) ?? []), i]);
  }

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const prev = () => { if (month === 0) { setMonth(11); setYear(year - 1); } else setMonth(month - 1); };
  const next = () => { if (month === 11) { setMonth(0); setYear(year + 1); } else setMonth(month + 1); };
  const today = () => { setMonth(now.getMonth()); setYear(now.getFullYear()); };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold">{MONTH_NAMES[month]} {year}</h2>
        <div className="flex items-center gap-1">
          <Button size="sm" variant="outline" onClick={today}>Hari ini</Button>
          <Button size="icon" variant="ghost" onClick={prev} aria-label="Bulan sebelumnya"><ChevronLeft className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" onClick={next} aria-label="Bulan berikutnya"><ChevronRight className="h-4 w-4" /></Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-border">
        <div className="grid grid-cols-7 border-b border-border bg-muted/50">
          {DAY_NAMES.map((d) => (
            <div key={d} className="px-2 py-1.5 text-center text-xs font-medium text-muted-foreground">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {cells.map((d, idx) => {
            if (d === null) return <div key={`e${idx}`} className="min-h-24 border-b border-r border-border bg-muted/20 last:border-r-0" />;
            const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
            const list = byDay.get(key) ?? [];
            const isToday = key === todayKey;
            return (
              <div key={key} className={cn("min-h-24 space-y-1 border-b border-r border-border p-1.5 [&:nth-child(7n)]:border-r-0", isToday && "bg-primary/5")}>
                <span className={cn("inline-grid h-5 w-5 place-items-center rounded-full text-xs", isToday ? "bg-primary font-medium text-primary-foreground" : "text-muted-foreground")}>{d}</span>
                {list.slice(0, 3).map((i) => (
                  <button
                    key={i.id}
                    onClick={() => onOpen(i)}
                    className="flex w-full items-center gap-1 truncate rounded px-1 py-0.5 text-left text-[11px] hover:bg-muted"
                    title={i.title}
                  >
                    <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", STATUS_DOT[i.status])} />
                    <span className="truncate">{i.title}</span>
                  </button>
                ))}
                {list.length > 3 && <p className="px-1 text-[10px] text-muted-foreground">+{list.length - 3} lagi</p>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
