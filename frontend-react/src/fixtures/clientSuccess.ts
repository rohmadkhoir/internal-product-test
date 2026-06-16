import type { ClientSuccess } from "@/types/clientSuccess";

const daysAgo = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
};

/** Seeded for CRM customer companies (co_1..co_5). */
export const clientSuccess: ClientSuccess[] = [
  { companyId: "co_1", firstEngaged: daysAgo(420), lastRenewal: daysAgo(10), renewalStatus: "active", reviewScore: 5, totalRevenueIDR: 180_000_000 },
  { companyId: "co_2", firstEngaged: daysAgo(300), lastRenewal: daysAgo(40), renewalStatus: "active", reviewScore: 4, totalRevenueIDR: 95_000_000 },
  { companyId: "co_3", firstEngaged: daysAgo(500), renewalStatus: "churned", reviewScore: 3, totalRevenueIDR: 60_000_000 },
  { companyId: "co_4", firstEngaged: daysAgo(260), lastRenewal: daysAgo(5), renewalStatus: "reactivated", reviewScore: 4, totalRevenueIDR: 40_000_000 },
  { companyId: "co_5", firstEngaged: daysAgo(150), lastRenewal: daysAgo(20), renewalStatus: "active", reviewScore: 5, totalRevenueIDR: 120_000_000 },
];
