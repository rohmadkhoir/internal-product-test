export type Currency = "IDR" | "USD";

/** FX anchor from PRD3 §3 (~Rp 17.378/USD). */
export const USD_TO_IDR = 17378;

export function formatMoney(amount: number, currency: Currency): string {
  if (currency === "IDR") {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Normalize any amount to IDR for roll-up (revenue, P&L) — PRD3 §25 RevenueRecord. */
export function toIDR(amount: number, currency: Currency): number {
  return currency === "USD" ? Math.round(amount * USD_TO_IDR) : amount;
}
