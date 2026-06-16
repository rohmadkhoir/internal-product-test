import { create } from "zustand";
import { persist } from "zustand/middleware";
import { invoices as seedInvoices, payments as seedPayments } from "@/fixtures/sales";
import type { Currency } from "@/lib/currency";
import type { Invoice, InvoiceTermin, Payment } from "@/types";

const uid = (p: string) =>
  `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
const today = () => new Date().toISOString().slice(0, 10);

const TERMIN_LABEL: Record<InvoiceTermin, string> = {
  dp: "Down Payment",
  milestone: "Milestone",
  final: "Final Payment",
  full: "Full Payment",
};

export interface GenerateInvoiceInput {
  orderId: string;
  companyId: string;
  contactId: string;
  termin: InvoiceTermin;
  currency: Currency;
  amount: number;
  dueDate: string;
  orderNumber: string;
  customerName?: string;
}

interface FinanceData {
  invoices: Invoice[];
  payments: Payment[];
  generateInvoice: (input: GenerateInvoiceInput) => void;
  markPaid: (id: string) => void;
  resetDemo: () => void;
}

function nextNumber(invoices: Invoice[]): string {
  const max = invoices.reduce((m, i) => {
    const n = Number(i.number.replace(/\D/g, ""));
    return Number.isFinite(n) ? Math.max(m, n) : m;
  }, 3000);
  return `INV-${max + 1}`;
}

/** Writable finance state (invoices/payments) — persisted, API-ready. Quotes
 *  and orders stay upstream (service); invoices are generated from them here. */
export const useFinanceStore = create<FinanceData>()(
  persist(
    (set) => ({
      invoices: seedInvoices,
      payments: seedPayments,

      generateInvoice: (input) =>
        set((s) => {
          const number = nextNumber(s.invoices);
          const line = {
            productId: "",
            name: `${TERMIN_LABEL[input.termin]} — ${input.orderNumber}`,
            quantity: 1,
            unitPrice: input.amount,
            discount: 0,
            taxRate: 0,
          };
          const invoice: Invoice = {
            id: uid("inv"),
            number,
            orderId: input.orderId,
            contactId: input.contactId,
            companyId: input.companyId,
            customerName: input.customerName,
            lines: [line],
            currency: input.currency,
            termin: input.termin,
            subtotal: input.amount,
            tax: 0,
            total: input.amount,
            amountPaid: 0,
            issueDate: today(),
            dueDate: input.dueDate,
            paymentStatus: "sent",
          };
          return { invoices: [invoice, ...s.invoices] };
        }),

      markPaid: (id) =>
        set((s) => {
          const inv = s.invoices.find((i) => i.id === id);
          if (!inv || inv.paymentStatus === "paid") return s;
          const payment: Payment = {
            id: uid("pay"),
            invoiceId: id,
            amount: inv.total,
            currency: inv.currency,
            method: "bank",
            reference: `TRX-${Date.now().toString().slice(-6)}`,
            date: today(),
          };
          return {
            invoices: s.invoices.map((i) =>
              i.id === id
                ? { ...i, amountPaid: i.total, paymentStatus: "paid" }
                : i,
            ),
            payments: [payment, ...s.payments],
          };
        }),

      resetDemo: () => set({ invoices: seedInvoices, payments: seedPayments }),
    }),
    { name: "altab.finance.data", version: 1 },
  ),
);
