import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui";
import {
  DataTable,
  LoadingState,
  ErrorState,
  EmptyState,
  type Column,
} from "@/components/ui";
import { usePayments } from "@/hooks/useSales";
import { formatDate } from "@/lib/format";
import { formatMoney } from "@/lib/currency";
import { invoiceById, companyById } from "@/fixtures";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import type { Payment, PaymentMethod } from "@/types";

const METHOD_LABEL: Record<PaymentMethod, string> = {
  card: "Card",
  bank: "Bank transfer",
  ewallet: "E-wallet",
};

export function PaymentsPage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const { data: payments, loading, error } = usePayments();

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;
  if (!canView(role, "billing")) return <NoAccessNotice />;

  const customer = (p: Payment) => {
    const inv = invoiceById(p.invoiceId);
    return inv ? companyById(inv.companyId)?.name ?? "—" : "—";
  };

  const columns: Column<Payment>[] = [
    { key: "reference", header: "Reference", render: (p) => <span className="font-medium">{p.reference}</span> },
    {
      key: "invoice",
      header: "Invoice",
      render: (p) => (
        <span className="text-muted-foreground">
          {invoiceById(p.invoiceId)?.number ?? "—"}
        </span>
      ),
    },
    { key: "customer", header: "Customer", render: customer },
    { key: "method", header: "Method", render: (p) => <Badge>{METHOD_LABEL[p.method]}</Badge> },
    { key: "amount", header: "Amount", render: (p) => formatMoney(p.amount, p.currency) },
    { key: "date", header: "Date", render: (p) => formatDate(p.date) },
  ];

  return (
    <>
      <PageHeader
        title="Payments"
        description="Payments collected via Stripe / Xendit / Midtrans links."
      />
      <DataTable
        columns={columns}
        rows={payments}
        getRowId={(p) => p.id}
        empty={<EmptyState title="No payments yet" />}
      />
    </>
  );
}
