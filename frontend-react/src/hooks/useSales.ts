import { useFinanceStore } from "@/stores/financeDataStore";
import { useSalesStore } from "@/stores/salesDataStore";
import type { Invoice, Payment, Quote, Order } from "@/types";

const sync = <T>(data: T) => ({ data, loading: false, error: null });

// Quotes & orders are writable (status, confirm, project spawn), persisted in store.
export const useQuotes = () => sync<Quote[]>(useSalesStore((s) => s.quotes));
export const useOrders = () => sync<Order[]>(useSalesStore((s) => s.orders));

// Invoices & payments are writable (generate / mark-paid), persisted in store.
export const useInvoices = () =>
  sync<Invoice[]>(useFinanceStore((s) => s.invoices));
export const usePayments = () =>
  sync<Payment[]>(useFinanceStore((s) => s.payments));
