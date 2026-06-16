import { useMemo, useState } from "react";
import { ChevronUp, ChevronDown, ChevronsUpDown, Download } from "lucide-react";
import { cn } from "@/lib/cn";

export interface Column<T> {
  key: string;
  header: string;
  /** Render a cell. Defaults to String(row[key]) when omitted. */
  render?: (row: T) => React.ReactNode;
  className?: string;
  /** Enable click-to-sort on this column (H6). */
  sortable?: boolean;
  /** Value used for sorting (defaults to row[key]). */
  sortValue?: (row: T) => string | number;
}

/** Column spec for CSV export (raw values, since cells may render JSX). */
export interface CsvColumn<T> {
  header: string;
  value: (row: T) => string | number;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  getRowId: (row: T) => string;
  onRowClick?: (row: T) => void;
  empty?: React.ReactNode;
  /** Rows per page; omit to disable pagination. */
  pageSize?: number;
  /** Show a left checkbox column + selection toolbar. */
  selectable?: boolean;
  /** When provided, shows an Export CSV button (exports sorted rows). */
  csvColumns?: CsvColumn<T>[];
  csvFilename?: string;
}

export function DataTable<T>({
  columns,
  rows,
  getRowId,
  onRowClick,
  empty,
  pageSize,
  selectable,
  csvColumns,
  csvFilename = "export",
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const sorted = useMemo(() => {
    if (!sortKey) return rows;
    const col = columns.find((c) => c.key === sortKey);
    if (!col) return rows;
    const val = (row: T) =>
      col.sortValue
        ? col.sortValue(row)
        : ((row as Record<string, unknown>)[sortKey] as string | number) ?? "";
    return [...rows].sort((a, b) => {
      const av = val(a);
      const bv = val(b);
      const cmp = typeof av === "number" && typeof bv === "number"
        ? av - bv
        : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [rows, sortKey, sortDir, columns]);

  const pageCount = pageSize ? Math.ceil(sorted.length / pageSize) : 1;
  const safePage = Math.min(page, Math.max(0, pageCount - 1));
  const visible = pageSize
    ? sorted.slice(safePage * pageSize, safePage * pageSize + pageSize)
    : sorted;

  const toggleSort = (key: string) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("asc"); }
  };

  const allSelected = sorted.length > 0 && sorted.every((r) => selected.has(getRowId(r)));
  const toggleAll = () =>
    setSelected(allSelected ? new Set() : new Set(sorted.map(getRowId)));
  const toggleRow = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const exportCsv = () => {
    if (!csvColumns) return;
    const esc = (v: string | number) => {
      const s = String(v).replace(/"/g, '""');
      return /[",\n]/.test(s) ? `"${s}"` : s;
    };
    const data = selected.size > 0 ? sorted.filter((r) => selected.has(getRowId(r))) : sorted;
    const csv = [
      csvColumns.map((c) => c.header).join(","),
      ...data.map((r) => csvColumns.map((c) => esc(c.value(r))).join(",")),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${csvFilename}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (rows.length === 0 && empty) return <>{empty}</>;

  return (
    <div className="space-y-3">
      {(selectable || csvColumns) && (
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm text-muted-foreground">
            {selectable && selected.size > 0 ? `${selected.size} dipilih` : `${sorted.length} baris`}
          </span>
          {csvColumns && (
            <button onClick={exportCsv} className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-sm hover:bg-muted">
              <Download className="h-4 w-4" /> Export CSV{selected.size > 0 ? ` (${selected.size})` : ""}
            </button>
          )}
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-left">
              {selectable && (
                <th scope="col" className="w-10 px-4 py-2.5">
                  <input type="checkbox" checked={allSelected} onChange={toggleAll} aria-label="Pilih semua" className="cursor-pointer" />
                </th>
              )}
              {columns.map((col) => (
                <th key={col.key} scope="col" className={cn("px-4 py-2.5 font-medium text-muted-foreground", col.className)}>
                  {col.sortable ? (
                    <button onClick={() => toggleSort(col.key)} className="inline-flex items-center gap-1 hover:text-foreground">
                      {col.header}
                      {sortKey === col.key ? (
                        sortDir === "asc" ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronsUpDown className="h-3.5 w-3.5 opacity-40" />
                      )}
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => {
              const id = getRowId(row);
              return (
                <tr
                  key={id}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={cn(
                    "border-b border-border last:border-0",
                    selected.has(id) && "bg-primary/5",
                    onRowClick && "cursor-pointer hover:bg-muted/40",
                  )}
                >
                  {selectable && (
                    <td className="w-10 px-4 py-3" onClick={(e) => e.stopPropagation()}>
                      <input type="checkbox" checked={selected.has(id)} onChange={() => toggleRow(id)} aria-label="Pilih baris" className="cursor-pointer" />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className={cn("px-4 py-3", col.className)}>
                      {col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key] ?? "")}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {pageSize && pageCount > 1 && (
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{safePage * pageSize + 1}–{Math.min((safePage + 1) * pageSize, sorted.length)} dari {sorted.length}</span>
          <div className="flex gap-2">
            <button disabled={safePage === 0} onClick={() => setPage(safePage - 1)} className="rounded-md border border-border px-2.5 py-1 disabled:opacity-40 hover:bg-muted">Sebelumnya</button>
            <span className="px-1 py-1">{safePage + 1}/{pageCount}</span>
            <button disabled={safePage >= pageCount - 1} onClick={() => setPage(safePage + 1)} className="rounded-md border border-border px-2.5 py-1 disabled:opacity-40 hover:bg-muted">Berikutnya</button>
          </div>
        </div>
      )}
    </div>
  );
}
