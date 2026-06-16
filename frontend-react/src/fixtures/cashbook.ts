import type { CashAccountId, CashEntry, ProjectMargin } from "@/types/finance";

/** Opening balances per account (seeded from finance.json "Saldo Awal", scaled). */
export const openingBalances: Record<CashAccountId, number> = {
  kas_kecil: 50_000_000,
  mandiri: 120_000_000,
  bca_pt: 350_000_000,
  bca_idr: 80_000_000,
  jenius_idr: 45_000_000,
  paypal_usd: 12_000,
  contra_usd: 3_000,
};

/** Seed ledger entries (May–Jun 2026), mirroring finance.json transactions. */
export const cashEntries: CashEntry[] = [
  { id: "ce_1", date: "2026-04-30", description: "ART 5 Hari", account: "kas_kecil", direction: "out", amount: 250_000, category: "Operasional" },
  { id: "ce_2", date: "2026-05-01", description: "NTRF AFR — Stimulus Digital", account: "bca_pt", direction: "in", amount: 33_028_301, category: "Pemasukan klien" },
  { id: "ce_3", date: "2026-05-05", description: "Gaji tim (payroll Mei)", account: "bca_pt", direction: "out", amount: 95_000_000, category: "Payroll" },
  { id: "ce_4", date: "2026-05-12", description: "Payment Dribbble — Brewhouse DP", account: "paypal_usd", direction: "in", amount: 2_500, category: "Pemasukan klien" },
  { id: "ce_5", date: "2026-05-18", description: "Langganan tools (Figma, Adobe)", account: "jenius_idr", direction: "out", amount: 4_200_000, category: "Software" },
  { id: "ce_6", date: "2026-05-28", description: "Invoice Northwind — license", account: "bca_pt", direction: "in", amount: 53_000_000, category: "Pemasukan klien" },
  { id: "ce_7", date: "2026-06-02", description: "Topup kas kecil", account: "kas_kecil", direction: "in", amount: 5_000_000, category: "Transfer" },
  { id: "ce_8", date: "2026-06-02", description: "Tarik tunai dari BCA PT", account: "bca_pt", direction: "out", amount: 5_000_000, category: "Transfer" },
  { id: "ce_9", date: "2026-06-09", description: "Withdraw Paypal → Jenius", account: "paypal_usd", direction: "out", amount: 1_500, category: "Transfer" },
  { id: "ce_10", date: "2026-06-10", description: "Reimburse transport", account: "mandiri", direction: "out", amount: 850_000, category: "Operasional" },
  { id: "ce_11", date: "2026-06-12", description: "Invoice Helios — DP", account: "contra_usd", direction: "in", amount: 4_000, category: "Pemasukan klien" },
];

/** Per-project cost vs revenue for the Real Margins pivot (Rupiah). */
export const projectMargins: ProjectMargin[] = [
  { projectId: "wp_seed_1", label: "S00001 — Creative Media", revenueFixed: 0, revenueOther: 8_000_000, costTimesheet: 3_200_000, costOther: 1_000_000 },
  { projectId: "wp_seed_2", label: "S00002 — Social Media Mgmt", revenueFixed: 12_000_000, revenueOther: 0, costTimesheet: 4_500_000, costOther: 800_000 },
  { projectId: "wp_seed_3", label: "S00003 — Brand Identity", revenueFixed: 18_000_000, revenueOther: 2_000_000, costTimesheet: 6_000_000, costOther: 1_500_000 },
  { projectId: "wp_seed_4", label: "S00004 — Web Development", revenueFixed: 30_000_000, revenueOther: 0, costTimesheet: 9_500_000, costOther: 3_500_000 },
];
