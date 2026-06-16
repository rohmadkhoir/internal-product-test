import { computeTotals, lineNet } from "@/lib/money";
import { formatMoney, type Currency } from "@/lib/currency";
import type { LineItem } from "@/types";

/** Renders quote/order/invoice lines with a totals footer. */
export function LineItemsTable({
  lines,
  currency = "USD",
}: {
  lines: LineItem[];
  currency?: Currency;
}) {
  const totals = computeTotals(lines);
  const fmt = (n: number) => formatMoney(n, currency);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-muted-foreground">
            <th className="py-2 pr-4 font-medium">Item</th>
            <th className="py-2 px-4 text-right font-medium">Qty</th>
            <th className="py-2 px-4 text-right font-medium">Unit</th>
            <th className="py-2 px-4 text-right font-medium">Disc.</th>
            <th className="py-2 pl-4 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody>
          {lines.map((l, i) => (
            <tr key={i} className="border-b border-border last:border-0">
              <td className="py-2 pr-4">{l.name}</td>
              <td className="py-2 px-4 text-right">{l.quantity}</td>
              <td className="py-2 px-4 text-right">{fmt(l.unitPrice)}</td>
              <td className="py-2 px-4 text-right">{l.discount}%</td>
              <td className="py-2 pl-4 text-right font-medium">
                {fmt(lineNet(l))}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <FootRow label="Subtotal" value={fmt(totals.subtotal)} />
          <FootRow label="Tax" value={fmt(totals.tax)} />
          <FootRow label="Total" value={fmt(totals.total)} strong />
        </tfoot>
      </table>
    </div>
  );
}

function FootRow({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <tr className={strong ? "border-t border-border" : ""}>
      <td colSpan={4} className="py-1.5 pr-4 text-right text-muted-foreground">
        {label}
      </td>
      <td
        className={`py-1.5 pl-4 text-right ${strong ? "text-base font-semibold" : ""}`}
      >
        {value}
      </td>
    </tr>
  );
}
