import { useState } from "react";
import { Plus, Pencil, Trash2, Wallet } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { CashEntryFormModal } from "@/components/finance/CashEntryFormModal";
import {
  Card,
  CardContent,
  Button,
  Badge,
  DataTable,
  EmptyState,
  ConfirmDialog,
  type Column,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { useCashbookStore } from "@/stores/cashbookDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import {
  CASH_ACCOUNTS,
  accountMeta,
  accountCurrency,
  runningBalances,
  accountBalances,
  totalsByCurrency,
} from "@/lib/cashbook";
import { formatMoney } from "@/lib/currency";
import { formatDate } from "@/lib/format";
import type { CashEntry, CashAccountId } from "@/types/finance";

const field = "h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function CashbookPage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const entries = useCashbookStore((s) => s.entries);
  const opening = useCashbookStore((s) => s.opening);
  const deleteEntry = useCashbookStore((s) => s.deleteEntry);

  const [formFor, setFormFor] = useState<CashEntry | "new" | null>(null);
  const [delFor, setDelFor] = useState<CashEntry | null>(null);
  const [month, setMonth] = useState("all");
  const [account, setAccount] = useState("all");

  if (!canView(role, "finance")) return <NoAccessNotice message="Cashbook hanya untuk Finance & Founder." />;

  const balances = accountBalances(entries, opening);
  const totals = totalsByCurrency(balances);
  const running = runningBalances(entries, opening);

  const months = [...new Set(entries.map((e) => e.date.slice(0, 7)))].sort().reverse();
  const rows = entries
    .filter((e) => month === "all" || e.date.slice(0, 7) === month)
    .filter((e) => account === "all" || e.account === account)
    .sort((a, b) => (a.date === b.date ? b.id.localeCompare(a.id) : b.date.localeCompare(a.date)));

  const fmt = (amount: number, acc: CashAccountId) => formatMoney(amount, accountCurrency(acc));

  const columns: Column<CashEntry>[] = [
    { key: "date", header: "Tanggal", sortable: true, sortValue: (e) => e.date, render: (e) => <span className="whitespace-nowrap">{formatDate(e.date)}</span> },
    {
      key: "desc", header: "Keterangan",
      render: (e) => (
        <div>
          <p className="font-medium">{e.description}</p>
          {e.category && <p className="text-xs text-muted-foreground">{e.category}</p>}
        </div>
      ),
    },
    { key: "account", header: "Akun", render: (e) => <Badge variant="neutral">{accountMeta(e.account).label}</Badge> },
    { key: "in", header: "Pemasukan", className: "text-right", render: (e) => e.direction === "in" ? <span className="text-success">{fmt(e.amount, e.account)}</span> : <span className="text-muted-foreground">—</span> },
    { key: "out", header: "Pengeluaran", className: "text-right", render: (e) => e.direction === "out" ? <span className="text-danger">{fmt(e.amount, e.account)}</span> : <span className="text-muted-foreground">—</span> },
    { key: "saldo", header: "Saldo", className: "text-right", render: (e) => <span className="font-medium tabular-nums">{fmt(running[e.id] ?? 0, e.account)}</span> },
    {
      key: "actions", header: "", className: "text-right",
      render: (e) => (
        <div className="flex justify-end gap-1" onClick={(ev) => ev.stopPropagation()}>
          <Button size="icon" variant="ghost" onClick={() => setFormFor(e)} aria-label="Edit"><Pencil className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" onClick={() => setDelFor(e)} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Cashbook"
        description="Buku besar multi-akun dengan saldo berjalan (sumber data: GSheet/DB — 🔌 backend)."
        actions={<Button onClick={() => setFormFor("new")}><Plus className="h-4 w-4" /> Transaksi</Button>}
      />

      {/* Totals */}
      <div className="mb-4 grid grid-cols-1 gap-3 tablet:grid-cols-2">
        <Card><CardContent className="flex items-center gap-3 p-4">
          <Wallet className="h-6 w-6 text-primary" />
          <div><p className="text-xs text-muted-foreground">Total saldo IDR</p><p className="text-lg font-semibold">{formatMoney(totals.idr, "IDR")}</p></div>
        </CardContent></Card>
        <Card><CardContent className="flex items-center gap-3 p-4">
          <Wallet className="h-6 w-6 text-primary" />
          <div><p className="text-xs text-muted-foreground">Total saldo USD</p><p className="text-lg font-semibold">{formatMoney(totals.usd, "USD")}</p></div>
        </CardContent></Card>
      </div>

      {/* Per-account balances */}
      <div className="mb-6 grid grid-cols-2 gap-3 tablet:grid-cols-4 desktop:grid-cols-7">
        {CASH_ACCOUNTS.map((a) => (
          <Card key={a.id}><CardContent className="p-3">
            <p className="truncate text-xs text-muted-foreground">{a.label}</p>
            <p className="text-sm font-semibold tabular-nums">{formatMoney(balances[a.id] ?? 0, a.currency)}</p>
          </CardContent></Card>
        ))}
      </div>

      {/* Filters */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <select className={cn(field)} value={month} onChange={(e) => setMonth(e.target.value)} aria-label="Filter bulan">
          <option value="all">Semua bulan</option>
          {months.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
        <select className={cn(field)} value={account} onChange={(e) => setAccount(e.target.value)} aria-label="Filter akun">
          <option value="all">Semua akun</option>
          {CASH_ACCOUNTS.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
        </select>
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(e) => e.id}
        empty={<EmptyState title="Tidak ada transaksi" description="Ubah filter atau tambah transaksi." />}
        pageSize={15}
      />

      <CashEntryFormModal open={formFor !== null} onClose={() => setFormFor(null)} entry={formFor && formFor !== "new" ? formFor : undefined} />
      <ConfirmDialog
        open={!!delFor}
        onClose={() => setDelFor(null)}
        onConfirm={() => { if (delFor) deleteEntry(delFor.id); setDelFor(null); }}
        title="Hapus transaksi?"
        message={delFor ? `"${delFor.description}" akan dihapus.` : ""}
      />
    </>
  );
}
