import type { Invoice, LineItem, Order, Payment, Quote } from "@/types";
import { computeTotals } from "@/lib/money";
import { productById } from "./crm";

/** Build a line item straight from the catalog so prices stay consistent. */
function line(productId: string, quantity: number, discount = 0): LineItem {
  const p = productById(productId)!;
  return {
    productId,
    name: p.name,
    quantity,
    unitPrice: p.price,
    discount,
    taxRate: p.tax,
  };
}

/* ------------------------------ Quotes ------------------------------ */

const q1Lines = [line("p_1", 40), line("p_2", 1)];
const q2Lines = [line("p_1", 15), line("p_3", 1)];
const q3Lines = [line("p_1", 80), line("p_2", 1), line("p_4", 12)];
const q4Lines = [line("p_1", 30), line("p_4", 12)];

export const quotes: Quote[] = [
  { id: "q_1", number: "Q-1001", dealId: "d_1", contactId: "ct_1", companyId: "co_1", lines: q1Lines, status: "accepted", validUntil: "2026-06-01", ...computeTotals(q1Lines), createdAt: "2026-05-20" },
  { id: "q_2", number: "Q-1002", dealId: "d_4", contactId: "ct_4", companyId: "co_4", lines: q2Lines, status: "accepted", validUntil: "2026-05-25", ...computeTotals(q2Lines), createdAt: "2026-05-15" },
  { id: "q_3", number: "Q-1003", dealId: "d_2", contactId: "ct_2", companyId: "co_2", lines: q3Lines, status: "sent", validUntil: "2026-07-01", ...computeTotals(q3Lines), createdAt: "2026-06-10" },
  { id: "q_4", number: "Q-1004", dealId: "d_7", contactId: "ct_6", companyId: "co_5", lines: q4Lines, status: "draft", validUntil: "2026-07-05", ...computeTotals(q4Lines), createdAt: "2026-06-12" },
];

/* ------------------------------ Orders ------------------------------ */

export const orders: Order[] = [
  { id: "o_1", number: "SO-2001", sourceQuoteId: "q_1", contactId: "ct_1", companyId: "co_1", lines: q1Lines, status: "fulfilled", total: computeTotals(q1Lines).total, createdAt: "2026-05-28" },
  { id: "o_2", number: "SO-2002", sourceQuoteId: "q_2", contactId: "ct_4", companyId: "co_4", lines: q2Lines, status: "open", total: computeTotals(q2Lines).total, createdAt: "2026-05-22" },
];

/* ----------------------------- Invoices ----------------------------- */

const inv1Lines = [line("p_1", 40)];
const inv3Lines = [line("p_2", 1)];
const inv2Lines = q2Lines;

const inv1Totals = computeTotals(inv1Lines);
const inv2Totals = computeTotals(inv2Lines);
const inv3Totals = computeTotals(inv3Lines);

export const invoices: Invoice[] = [
  { id: "inv_1", number: "INV-3001", orderId: "o_1", contactId: "ct_1", companyId: "co_1", lines: inv1Lines, currency: "USD", termin: "dp", ...inv1Totals, amountPaid: inv1Totals.total, issueDate: "2026-06-01", dueDate: "2026-06-15", paymentStatus: "paid" },
  { id: "inv_2", number: "INV-3002", orderId: "o_2", contactId: "ct_4", companyId: "co_4", lines: inv2Lines, currency: "USD", termin: "full", ...inv2Totals, amountPaid: 0, issueDate: "2026-05-25", dueDate: "2026-06-08", paymentStatus: "overdue" },
  { id: "inv_3", number: "INV-3003", orderId: "o_1", contactId: "ct_1", companyId: "co_1", lines: inv3Lines, currency: "USD", termin: "final", ...inv3Totals, amountPaid: 0, issueDate: "2026-06-05", dueDate: "2026-06-30", paymentStatus: "sent" },
];

/* ----------------------------- Payments ----------------------------- */

export const payments: Payment[] = [
  { id: "pay_1", invoiceId: "inv_1", amount: inv1Totals.total, currency: "USD", method: "bank", reference: "TRX-88121", date: "2026-06-10" },
];

export const quoteById = (id: string) => quotes.find((q) => q.id === id);
export const orderById = (id: string) => orders.find((o) => o.id === id);
export const invoiceById = (id: string) => invoices.find((i) => i.id === id);
