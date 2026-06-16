import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Send, FileCheck, Receipt, Eye, XCircle, FileText } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { LineItemsTable } from "@/components/sales/LineItemsTable";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Modal,
  EmptyState,
} from "@/components/ui";
import { useQuotes, useOrders, useInvoices } from "@/hooks/useSales";
import { useDeals } from "@/hooks/useCrm";
import { useSalesStore } from "@/stores/salesDataStore";
import { useFinanceStore } from "@/stores/financeDataStore";
import { companyById } from "@/fixtures";
import { formatCurrency, formatDate } from "@/lib/format";

const plusDays = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

export function QuoteDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: quotes } = useQuotes();
  const { data: orders } = useOrders();
  const { data: invoices } = useInvoices();
  const { data: deals } = useDeals();
  const setQuoteStatus = useSalesStore((s) => s.setQuoteStatus);
  const confirmQuote = useSalesStore((s) => s.confirmQuote);
  const generateInvoice = useFinanceStore((s) => s.generateInvoice);
  const [preview, setPreview] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const quote = quotes.find((q) => q.id === id);
  if (!quote) return <EmptyState title="Quote tidak ditemukan" />;

  const company = companyById(quote.companyId);
  const order = orders.find((o) => o.sourceQuoteId === quote.id);
  const quoteInvoices = order ? invoices.filter((i) => i.orderId === order.id) : [];
  const deal = deals.find((d) => d.id === quote.dealId);

  const confirm = () => {
    const oid = confirmQuote(quote.id);
    if (oid) setToast("Sales Order dibuat dari quote ini.");
  };

  const createInvoice = (kind: "dp" | "full") => {
    const oid = order?.id ?? confirmQuote(quote.id); // confirm first if needed
    if (!oid) return;
    const amount = kind === "dp" ? Math.round(quote.total * 0.5) : quote.total;
    generateInvoice({
      orderId: oid,
      orderNumber: order?.number ?? quote.number,
      companyId: quote.companyId,
      contactId: quote.contactId,
      customerName: company?.name,
      termin: kind,
      currency: "USD",
      amount,
      dueDate: plusDays(14),
    });
    setToast(`Invoice ${kind === "dp" ? "DP 50%" : "penuh"} dibuat (${formatCurrency(amount)}).`);
  };

  return (
    <>
      <Button variant="ghost" size="sm" className="mb-2" onClick={() => navigate("/quotes")}>
        <ArrowLeft className="h-4 w-4" /> Quotes
      </Button>

      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">{quote.number}</h1>
          <p className="text-sm text-muted-foreground">{company?.name} · valid s/d {formatDate(quote.validUntil)}</p>
        </div>
        <StatusBadge status={quote.status} />
      </div>

      {/* Action bar */}
      <div className="mb-4 flex flex-wrap gap-2">
        {quote.status === "draft" && (
          <Button size="sm" variant="outline" onClick={() => setQuoteStatus(quote.id, "sent")}><Send className="h-4 w-4" /> Send</Button>
        )}
        {!order && quote.status !== "declined" && (
          <Button size="sm" onClick={confirm}><FileCheck className="h-4 w-4" /> Confirm → Sales Order</Button>
        )}
        <Button size="sm" variant="outline" onClick={() => createInvoice("dp")}><Receipt className="h-4 w-4" /> Invoice DP 50%</Button>
        <Button size="sm" variant="outline" onClick={() => createInvoice("full")}><Receipt className="h-4 w-4" /> Invoice penuh</Button>
        <Button size="sm" variant="outline" onClick={() => setPreview(true)}><Eye className="h-4 w-4" /> Preview</Button>
        {quote.status !== "declined" && (
          <Button size="sm" variant="ghost" onClick={() => setQuoteStatus(quote.id, "declined")}><XCircle className="h-4 w-4" /> Cancel</Button>
        )}
      </div>

      {/* Smart buttons */}
      <div className="mb-6 grid grid-cols-2 gap-3 tablet:grid-cols-4">
        <Smart label="Sales Order" value={order ? order.number : "—"} to={order ? `/orders/${order.id}` : undefined} />
        <Smart label="Invoices" value={String(quoteInvoices.length)} />
        <Smart label="Deal" value={deal ? "1" : "—"} to={deal ? "/pipeline?tab=deals" : undefined} />
        <Smart label="Total" value={formatCurrency(quote.total)} />
      </div>

      <Card>
        <CardHeader><CardTitle>Order lines</CardTitle></CardHeader>
        <CardContent><LineItemsTable lines={quote.lines} /></CardContent>
      </Card>

      <p className="mt-3 text-xs text-muted-foreground">
        🔌 <span className="font-medium">Backend</span>: Print/PDF, Send email ke client,
        dan Create Payment → Stripe akan dikerjakan di sesi backend (sekarang mock).
      </p>

      <Modal open={preview} onClose={() => setPreview(false)} title={`Preview ${quote.number}`} description={company?.name}>
        <div className="space-y-3">
          <LineItemsTable lines={quote.lines} />
          <p className="text-xs text-muted-foreground">Pratinjau dokumen (mock). PDF asli = backend.</p>
        </div>
      </Modal>

      <Modal open={!!toast} onClose={() => setToast(null)} title="Oke">
        <p className="text-sm">{toast}</p>
        <div className="mt-4 flex justify-end gap-2">
          {order && <Button variant="outline" onClick={() => navigate(`/orders/${order.id}`)}><FileText className="h-4 w-4" /> Buka order</Button>}
          <Button onClick={() => setToast(null)}>Tutup</Button>
        </div>
      </Modal>
    </>
  );
}

function Smart({ label, value, to }: { label: string; value: string; to?: string }) {
  const body = (
    <Card className={`p-3 ${to ? "transition-shadow hover:shadow-md" : ""}`}>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold">{value}</p>
    </Card>
  );
  return to ? <Link to={to}>{body}</Link> : body;
}
