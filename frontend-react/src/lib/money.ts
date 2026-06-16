import type { LineItem } from "@/types";

export interface Totals {
  subtotal: number;
  tax: number;
  total: number;
}

const round = (n: number) => Math.round(n * 100) / 100;

/** Net (after discount) value of a single line, before tax. */
export function lineNet(line: LineItem): number {
  return line.quantity * line.unitPrice * (1 - line.discount / 100);
}

/** Subtotal / tax / total across a set of line items. Shared by quotes,
 *  orders, and invoices so the math is identical everywhere. */
export function computeTotals(lines: LineItem[]): Totals {
  let subtotal = 0;
  let tax = 0;
  for (const line of lines) {
    const net = lineNet(line);
    subtotal += net;
    tax += net * (line.taxRate / 100);
  }
  return { subtotal: round(subtotal), tax: round(tax), total: round(subtotal + tax) };
}
