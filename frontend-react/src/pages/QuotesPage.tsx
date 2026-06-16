import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import {
  DataTable,
  EmptyState,
  type Column,
} from "@/components/ui";
import { useQuotes } from "@/hooks/useSales";
import { formatCurrency, formatDate } from "@/lib/format";
import { companyById } from "@/fixtures";
import type { Quote } from "@/types";

export function QuotesPage() {
  const { data: quotes } = useQuotes();
  const navigate = useNavigate();

  const columns: Column<Quote>[] = [
    { key: "number", header: "Quote", render: (q) => <span className="font-medium">{q.number}</span> },
    { key: "company", header: "Customer", render: (q) => companyById(q.companyId)?.name ?? "—" },
    { key: "total", header: "Total", sortable: true, sortValue: (q) => q.total, render: (q) => formatCurrency(q.total) },
    { key: "validUntil", header: "Valid until", render: (q) => formatDate(q.validUntil) },
    { key: "status", header: "Status", render: (q) => <StatusBadge status={q.status} /> },
  ];

  return (
    <>
      <PageHeader
        title="Quotes"
        description="Klik quote untuk record view: kirim, confirm → order, dan create invoice (DP/penuh)."
      />
      <DataTable
        columns={columns}
        rows={quotes}
        getRowId={(q) => q.id}
        onRowClick={(q) => navigate(`/quotes/${q.id}`)}
        empty={<EmptyState title="No quotes yet" />}
        pageSize={12}
      />
    </>
  );
}
