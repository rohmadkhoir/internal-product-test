import { mockResource } from "./client";
import { invoices, orders, payments, quotes } from "@/fixtures";
import type { Invoice, Order, Payment, Quote } from "@/types";

/** Quote-to-cash endpoints (PRD §12). */
export const salesService = {
  listQuotes: () => mockResource<Quote[]>("/v1/quotes", quotes),
  listOrders: () => mockResource<Order[]>("/v1/orders", orders),
  listInvoices: () => mockResource<Invoice[]>("/v1/invoices", invoices),
  listPayments: () => mockResource<Payment[]>("/v1/payments", payments),
};
