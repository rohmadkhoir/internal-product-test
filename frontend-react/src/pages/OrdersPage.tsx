import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import {
  DataTable,
  EmptyState,
  type Column,
} from "@/components/ui";
import { useOrders } from "@/hooks/useSales";
import { formatCurrency, formatDate } from "@/lib/format";
import { companyById, quoteById } from "@/fixtures";
import type { Order } from "@/types";

export function OrdersPage() {
  const { data: orders } = useOrders();
  const navigate = useNavigate();

  const columns: Column<Order>[] = [
    { key: "number", header: "Order", render: (o) => <span className="font-medium">{o.number}</span> },
    { key: "company", header: "Customer", render: (o) => companyById(o.companyId)?.name ?? "—" },
    {
      key: "source",
      header: "From quote",
      render: (o) => (
        <span className="text-muted-foreground">
          {quoteById(o.sourceQuoteId)?.number ?? "—"}
        </span>
      ),
    },
    { key: "total", header: "Total", render: (o) => formatCurrency(o.total) },
    { key: "createdAt", header: "Created", render: (o) => formatDate(o.createdAt) },
    { key: "status", header: "Status", render: (o) => <StatusBadge status={o.status} /> },
  ];

  return (
    <>
      <PageHeader
        title="Orders"
        description="Sales orders auto-created when a quote is accepted."
      />
      <DataTable
        columns={columns}
        rows={orders}
        getRowId={(o) => o.id}
        onRowClick={(o) => navigate(`/orders/${o.id}`)}
        empty={<EmptyState title="No orders yet" />}
        pageSize={12}
      />
    </>
  );
}
