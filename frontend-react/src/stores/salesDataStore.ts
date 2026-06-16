import { create } from "zustand";
import { persist } from "zustand/middleware";
import { quotes as seedQuotes, orders as seedOrders } from "@/fixtures/sales";
import { companyById } from "@/fixtures";
import { useCrmStore } from "./crmDataStore";
import { useOdamaStore } from "./odamaDataStore";
import type { Quote, Order, QuoteStatus, OrderStatus } from "@/types";
import type { WorkProjectType } from "@/types/odama";

const uid = (p: string) =>
  `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
const today = () => new Date().toISOString().slice(0, 10);

const sizeFromAmount = (amount: number): WorkProjectType =>
  amount >= 10000 ? "big_monthly" : amount >= 6000 ? "mid" : "low";

function nextSO(orders: Order[]): string {
  const max = orders.reduce((m, o) => {
    const n = Number(o.number.replace(/\D/g, ""));
    return Number.isFinite(n) ? Math.max(m, n) : m;
  }, 2000);
  return `SO-${max + 1}`;
}

interface SalesData {
  quotes: Quote[];
  orders: Order[];
  setQuoteStatus: (id: string, status: QuoteStatus) => void;
  /** Accept a quote → create a Sales Order. Returns the new order id. */
  confirmQuote: (quoteId: string) => string | null;
  setOrderStatus: (id: string, status: OrderStatus) => void;
  /** Create a project from the order's product templates. Returns project id. */
  spawnProjectFromOrder: (orderId: string) => string | null;
  resetDemo: () => void;
}

/** Writable quotes + orders (Fase 3 quote-to-cash). */
export const useSalesStore = create<SalesData>()(
  persist(
    (set, get) => ({
      quotes: seedQuotes,
      orders: seedOrders,

      setQuoteStatus: (id, status) =>
        set((s) => ({ quotes: s.quotes.map((q) => (q.id === id ? { ...q, status } : q)) })),

      confirmQuote: (quoteId) => {
        const quote = get().quotes.find((q) => q.id === quoteId);
        if (!quote) return null;
        const existing = get().orders.find((o) => o.sourceQuoteId === quoteId);
        if (existing) return existing.id; // already converted
        const order: Order = {
          id: uid("o"),
          number: nextSO(get().orders),
          sourceQuoteId: quote.id,
          contactId: quote.contactId,
          companyId: quote.companyId,
          lines: quote.lines,
          status: "open",
          total: quote.total,
          createdAt: today(),
        };
        set((s) => ({
          quotes: s.quotes.map((q) => (q.id === quoteId ? { ...q, status: "accepted" } : q)),
          orders: [order, ...s.orders],
        }));
        return order.id;
      },

      setOrderStatus: (id, status) =>
        set((s) => ({ orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)) })),

      spawnProjectFromOrder: (orderId) => {
        const order = get().orders.find((o) => o.id === orderId);
        if (!order || order.projectId) return order?.projectId ?? null;
        const products = useCrmStore.getState().products;
        const tasks = order.lines.flatMap((l) => {
          const p = products.find((x) => x.id === l.productId);
          return (p?.template ?? []).map((t) => ({ title: t.title, estimateHours: t.estimateHours, priority: t.priority }));
        });
        const customer = companyById(order.companyId)?.name ?? order.number;
        const pid = useOdamaStore.getState().spawnProjectFromTemplate({
          name: `${order.number} — ${customer}`,
          description: `Dari sales order ${order.number}`,
          type: sizeFromAmount(order.total),
          ownerId: "m_1",
          memberIds: ["m_1"],
          tasks,
        });
        set((s) => ({ orders: s.orders.map((o) => (o.id === orderId ? { ...o, projectId: pid } : o)) }));
        return pid;
      },

      resetDemo: () => set({ quotes: seedQuotes, orders: seedOrders }),
    }),
    { name: "altab.sales.data", version: 1 },
  ),
);
