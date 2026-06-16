/** Cashbook (buku besar) — multi-account ledger from finance.json. */

export type CashAccountId =
  | "kas_kecil"
  | "mandiri"
  | "bca_pt"
  | "bca_idr"
  | "jenius_idr"
  | "paypal_usd"
  | "contra_usd";

export type CashCurrency = "IDR" | "USD";
export type CashDirection = "in" | "out";

export interface CashEntry {
  id: string;
  date: string; // YYYY-MM-DD
  description: string;
  account: CashAccountId;
  direction: CashDirection;
  amount: number; // in the account's currency
  category?: string;
}

/** Per-project cost vs revenue rows for the Real Margins pivot (Rupiah). */
export interface ProjectMargin {
  projectId: string;
  label: string; // project reference / name
  revenueFixed: number;
  revenueOther: number;
  costTimesheet: number;
  costOther: number;
}
