import type { CashAccountId, CashCurrency, CashEntry } from "@/types/finance";

export interface CashAccountMeta {
  id: CashAccountId;
  label: string;
  currency: CashCurrency;
}

export const CASH_ACCOUNTS: CashAccountMeta[] = [
  { id: "kas_kecil", label: "Kas Kecil (RTK)", currency: "IDR" },
  { id: "mandiri", label: "Mandiri", currency: "IDR" },
  { id: "bca_pt", label: "BCA PT", currency: "IDR" },
  { id: "bca_idr", label: "BCA (IDR)", currency: "IDR" },
  { id: "jenius_idr", label: "Jenius (IDR)", currency: "IDR" },
  { id: "paypal_usd", label: "Paypal (USD)", currency: "USD" },
  { id: "contra_usd", label: "Contra (USD)", currency: "USD" },
];

export const accountMeta = (id: CashAccountId): CashAccountMeta =>
  CASH_ACCOUNTS.find((a) => a.id === id) ?? CASH_ACCOUNTS[0];

export const accountCurrency = (id: CashAccountId): CashCurrency => accountMeta(id).currency;

const signed = (e: CashEntry) => (e.direction === "in" ? e.amount : -e.amount);

/**
 * Running balance per account: opening + cumulative signed amount up to & including
 * each entry (date asc, id tiebreak). Returns a map entryId → running balance.
 */
export function runningBalances(
  entries: CashEntry[],
  opening: Record<CashAccountId, number>,
): Record<string, number> {
  const out: Record<string, number> = {};
  const sorted = [...entries].sort((a, b) =>
    a.date === b.date ? a.id.localeCompare(b.id) : a.date.localeCompare(b.date),
  );
  const bal: Record<string, number> = { ...opening };
  for (const e of sorted) {
    bal[e.account] = (bal[e.account] ?? 0) + signed(e);
    out[e.id] = bal[e.account];
  }
  return out;
}

/** Current balance per account = opening + all signed entries. */
export function accountBalances(
  entries: CashEntry[],
  opening: Record<CashAccountId, number>,
): Record<CashAccountId, number> {
  const bal = { ...opening };
  for (const e of entries) bal[e.account] = (bal[e.account] ?? 0) + signed(e);
  return bal;
}

/** Totals by currency across all accounts. */
export function totalsByCurrency(balances: Record<CashAccountId, number>) {
  let idr = 0;
  let usd = 0;
  for (const a of CASH_ACCOUNTS) {
    if (a.currency === "IDR") idr += balances[a.id] ?? 0;
    else usd += balances[a.id] ?? 0;
  }
  return { idr, usd };
}
