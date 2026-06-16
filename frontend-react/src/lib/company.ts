/**
 * Grounded company financials (PRD3 §3, §40). Authoritative numbers — keep in
 * sync with the source dossier; the Executive Dashboard must match cashbook.
 */
export const COMPANY = {
  name: "Altab",
  headcount: 28,
  freeCashIDR: 659_000_000,
  runwayMonths: 3.72,
  avgMonthlyRevenueIDR: 280_000_000,
  avgNetProfitIDR: 65_000_000,
  netMarginPct: 23.4,
  payrollMonthlyIDR: 147_600_000,
  /** Revenue share of the dominant channel (Dribbble) — concentration risk. */
  channelConcentrationPct: 99.5,
  dominantChannel: "Dribbble",
  salesConversionPct: 11.7,
  avgDealUSD: 2262,
  projectOnTimePct: 90,
} as const;
