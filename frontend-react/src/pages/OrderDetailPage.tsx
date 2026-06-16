import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Rocket, Receipt, FolderKanban } from "lucide-react";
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
import { useOrders, useQuotes, useInvoices } from "@/hooks/useSales";
import { useSalesStore } from "@/stores/salesDataStore";
import { useFinanceStore } from "@/stores/financeDataStore";
import { companyById } from "@/fixtures";
import { formatCurrency, formatDate } from "@/lib/format";

const plusDays = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

export function OrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: orders } = useOrders();
  const { data: quotes } = useQuotes();
  const { data: invoices } = useInvoices();
  const spawnProjectFromOrder = useSalesStore((s) => s.spawnProjectFromOrder);
  const generateInvoice = useFinanceStore((s) => s.generateInvoice);
  const [toast, setToast] = useState<string | null>(null);

  const order = orders.find((o) => o.id === id);
  if (!order) return <EmptyState title="Order tidak ditemukan" />;

  const company = companyById(order.companyId);
  const quote = quotes.find((q) => q.id === order.sourceQuoteId);
  const orderInvoices = invoices.filter((i) => i.orderId === order.id);
  const invoicedTotal = orderInvoices.reduce((s, i) => s + i.total, 0);

  const confirmProject = () => {
    const pid = spawnProjectFromOrder(order.id);
    if (pid) setToast(`Project dibuat dari order (template produk). Buka di Workspace.`);
  };

  const createInvoice = (kind: "dp" | "full") => {
    const amount = kind === "dp" ? Math.round(order.total * 0.5) : order.total;
    generateInvoice({
      orderId: order.id,
      orderNumber: order.number,
      companyId: order.companyId,
      contactId: order.contactId,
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
      <Button variant="ghost" size="sm" className="mb-2" onClick={() => navigate("/orders")}>
        <ArrowLeft className="h-4 w-4" /> Orders
      </Button>

      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">{order.number}</h1>
          <p className="text-sm text-muted-foreground">
            {company?.name} · dari {quote?.number ?? "—"} · {formatDate(order.createdAt)}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {!order.projectId ? (
          <Button size="sm" onClick={confirmProject}><Rocket className="h-4 w-4" /> Confirm → buat project</Button>
        ) : (
          <Button size="sm" variant="outline" onClick={() => navigate(`/workspace/projects/${order.projectId}`)}><FolderKanban className="h-4 w-4" /> Buka project</Button>
        )}
        <Button size="sm" variant="outline" onClick={() => createInvoice("dp")}><Receipt className="h-4 w-4" /> Invoice DP 50%</Button>
        <Button size="sm" variant="outline" onClick={() => createInvoice("full")}><Receipt className="h-4 w-4" /> Invoice penuh</Button>
      </div>

      {/* Smart buttons */}
      <div className="mb-6 grid grid-cols-2 gap-3 tablet:grid-cols-4">
        <Smart label="Project" value={order.projectId ? "1" : "—"} to={order.projectId ? `/workspace/projects/${order.projectId}` : undefined} />
        <Smart label="Invoices" value={String(orderInvoices.length)} />
        <Smart label="Invoiced" value={formatCurrency(invoicedTotal)} />
        <Smart label="Order total" value={formatCurrency(order.total)} />
      </div>

      <Card>
        <CardHeader><CardTitle>Order lines</CardTitle></CardHeader>
        <CardContent>
          <LineItemsTable lines={order.lines} />
          <p className="mt-2 text-xs text-muted-foreground">
            Invoiced: {formatCurrency(invoicedTotal)} dari {formatCurrency(order.total)}
            {invoicedTotal < order.total && " (sisa belum ditagih)"}
          </p>
        </CardContent>
      </Card>

      <p className="mt-3 text-xs text-muted-foreground">
        🔌 <span className="font-medium">Backend</span>: delivery tracking, e-Faktur, dan
        pembayaran (Stripe) menyusul di sesi backend.
      </p>

      <Modal open={!!toast} onClose={() => setToast(null)} title="Oke">
        <p className="text-sm">{toast}</p>
        <div className="mt-4 flex justify-end gap-2">
          {order.projectId && <Button variant="outline" onClick={() => navigate(`/workspace/projects/${order.projectId}`)}>Buka project</Button>}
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
