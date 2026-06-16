import { useEffect, useState } from "react";
import { Modal, Input, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { formatMoney, type Currency } from "@/lib/currency";
import { useOrders } from "@/hooks/useSales";
import { useFinanceStore } from "@/stores/financeDataStore";
import { companyById } from "@/fixtures";
import type { InvoiceTermin } from "@/types";

const TERMIN: { value: InvoiceTermin; label: string; pct: number }[] = [
  { value: "dp", label: "Down Payment (50%)", pct: 0.5 },
  { value: "milestone", label: "Milestone (30%)", pct: 0.3 },
  { value: "final", label: "Final (20%)", pct: 0.2 },
  { value: "full", label: "Full (100%)", pct: 1 },
];

const fieldClass =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function InvoiceFormModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { data: orders } = useOrders();
  const generateInvoice = useFinanceStore((s) => s.generateInvoice);

  const [orderId, setOrderId] = useState("");
  const [termin, setTermin] = useState<InvoiceTermin>("dp");
  const [currency, setCurrency] = useState<Currency>("USD");
  const [amount, setAmount] = useState(0);
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState<string | null>(null);

  const order = orders.find((o) => o.id === orderId);

  // Suggest amount from the order total × termin percentage (editable after).
  useEffect(() => {
    const pct = TERMIN.find((t) => t.value === termin)?.pct ?? 1;
    setAmount(order ? Math.round(order.total * pct) : 0);
  }, [orderId, termin, order]);

  const submit = () => {
    if (!order) {
      setError("Pilih order sumber.");
      return;
    }
    if (amount <= 0 || !dueDate) {
      setError("Isi amount (>0) dan jatuh tempo.");
      return;
    }
    generateInvoice({
      orderId: order.id,
      companyId: order.companyId,
      contactId: order.contactId,
      orderNumber: order.number,
      termin,
      currency,
      amount,
      dueDate,
    });
    setOrderId("");
    setTermin("dp");
    setAmount(0);
    setDueDate("");
    setError(null);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Generate invoice" description="Dari order / termin (PRD3 §15.4)">
      <div className="space-y-3">
        <Field label="Order sumber">
          <select className={fieldClass} value={orderId} onChange={(e) => setOrderId(e.target.value)}>
            <option value="">— Pilih order —</option>
            {orders.map((o) => (
              <option key={o.id} value={o.id}>
                {o.number} · {companyById(o.companyId)?.name} · {formatMoney(o.total, "USD")}
              </option>
            ))}
          </select>
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Termin">
            <select className={fieldClass} value={termin} onChange={(e) => setTermin(e.target.value as InvoiceTermin)}>
              {TERMIN.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </Field>
          <Field label="Mata uang">
            <select className={cn(fieldClass)} value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>
              <option value="USD">USD ($)</option>
              <option value="IDR">IDR (Rp)</option>
            </select>
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label={`Amount (${currency})`}>
            <Input type="number" min={0} value={amount || ""} onChange={(e) => setAmount(Number(e.target.value))} />
          </Field>
          <Field label="Jatuh tempo">
            <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </Field>
        </div>

        {amount > 0 && (
          <p className="text-sm text-muted-foreground">
            Tagihan: <span className="font-medium text-foreground">{formatMoney(amount, currency)}</span>
          </p>
        )}
        {error && <p className="text-sm text-danger">{error}</p>}

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>Generate</Button>
        </div>
      </div>
    </Modal>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium">{label}</label>
      {children}
    </div>
  );
}
