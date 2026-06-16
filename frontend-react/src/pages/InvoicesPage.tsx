import { useState } from "react";
import { Receipt, AlertCircle, TrendingUp, Plus, Bell } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MetricCard } from "@/components/MetricCard";
import { StatusBadge } from "@/components/StatusBadge";
import { LineItemsTable } from "@/components/sales/LineItemsTable";
import { InvoiceFormModal } from "@/components/finance/InvoiceFormModal";
import {
  Modal,
  Button,
  Badge,
  DataTable,
  LoadingState,
  EmptyState,
  type Column,
} from "@/components/ui";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { useInvoices } from "@/hooks/useSales";
import { useFinanceStore } from "@/stores/financeDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import { formatDate } from "@/lib/format";
import { formatMoney, toIDR } from "@/lib/currency";
import { companyById } from "@/fixtures";
import type { Invoice } from "@/types";

export function InvoicesPage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const { data: invoices } = useInvoices();
  const markPaid = useFinanceStore((s) => s.markPaid);
  const [preview, setPreview] = useState<Invoice | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [reminded, setReminded] = useState<string | null>(null);

  if (!invoices) return <LoadingState />;
  if (!canView(role, "billing")) return <NoAccessNotice />;

  // Cross-currency roll-up → normalize to IDR (PRD3 revenue recognition).
  const outstandingIDR = invoices.reduce(
    (s, i) => s + toIDR(i.total - i.amountPaid, i.currency),
    0,
  );
  const overdueInv = invoices.filter((i) => i.paymentStatus === "overdue");
  const revenueIDR = invoices.reduce(
    (s, i) => s + toIDR(i.amountPaid, i.currency),
    0,
  );

  const current = preview ? invoices.find((i) => i.id === preview.id) : null;

  const columns: Column<Invoice>[] = [
    { key: "number", header: "Invoice", render: (i) => <span className="font-medium">{i.number}</span> },
    { key: "company", header: "Customer", render: (i) => i.customerName ?? companyById(i.companyId)?.name ?? "—" },
    { key: "termin", header: "Termin", render: (i) => <Badge variant="neutral">{i.termin}</Badge> },
    { key: "total", header: "Total", sortable: true, sortValue: (i) => toIDR(i.total, i.currency), render: (i) => formatMoney(i.total, i.currency) },
    { key: "balance", header: "Balance", sortable: true, sortValue: (i) => toIDR(i.total - i.amountPaid, i.currency), render: (i) => formatMoney(i.total - i.amountPaid, i.currency) },
    {
      key: "due",
      header: "Due",
      sortable: true,
      sortValue: (i) => i.dueDate,
      render: (i) => (
        <span className={i.paymentStatus === "overdue" ? "text-danger" : ""}>
          {formatDate(i.dueDate)}
        </span>
      ),
    },
    { key: "status", header: "Status", render: (i) => <StatusBadge status={i.paymentStatus} /> },
  ];

  return (
    <>
      <PageHeader
        title="Invoices"
        description="Accounts receivable, IDR/USD, revenue recognition."
        actions={
          <Button onClick={() => setFormOpen(true)}>
            <Plus className="h-4 w-4" /> Generate invoice
          </Button>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-4 tablet:grid-cols-3">
        <MetricCard label="Outstanding (IDR)" value={formatMoney(outstandingIDR, "IDR")} icon={Receipt} />
        <MetricCard label={`Overdue (${overdueInv.length})`} value={formatMoney(overdueInv.reduce((s, i) => s + toIDR(i.total - i.amountPaid, i.currency), 0), "IDR")} icon={AlertCircle} />
        <MetricCard label="Revenue recognized (IDR)" value={formatMoney(revenueIDR, "IDR")} icon={TrendingUp} />
      </div>

      {overdueInv.length > 0 && (
        <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm">
          <span className="text-danger">
            {overdueInv.length} invoice overdue &gt;3 hari — kirim reminder otomatis (PRD3 §15.4).
          </span>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setReminded(`Reminder terkirim ke ${overdueInv.length} klien (mock).`)}
          >
            <Bell className="h-4 w-4" /> Reminder semua
          </Button>
        </div>
      )}
      {reminded && <p className="mb-4 text-sm text-success">{reminded}</p>}

      <DataTable
        columns={columns}
        rows={invoices}
        getRowId={(i) => i.id}
        onRowClick={setPreview}
        empty={<EmptyState title="Belum ada invoice" />}
        pageSize={10}
      />

      <Modal
        open={!!current}
        onClose={() => setPreview(null)}
        title={current?.number}
        description={current ? (current.customerName ?? companyById(current.companyId)?.name) : undefined}
      >
        {current && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <StatusBadge status={current.paymentStatus} />
                <Badge variant="neutral">{current.currency}</Badge>
                <Badge variant="neutral">{current.termin}</Badge>
              </div>
              <span className="text-muted-foreground">Due {formatDate(current.dueDate)}</span>
            </div>
            <LineItemsTable lines={current.lines} currency={current.currency} />
            {current.paymentStatus !== "paid" && (
              <div className="flex gap-2">
                <Button className="flex-1" onClick={() => markPaid(current.id)}>
                  Tandai lunas
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setReminded(`Reminder ${current.number} terkirim (mock).`)}
                >
                  <Bell className="h-4 w-4" /> Reminder
                </Button>
              </div>
            )}
          </div>
        )}
      </Modal>

      <InvoiceFormModal open={formOpen} onClose={() => setFormOpen(false)} />
    </>
  );
}
