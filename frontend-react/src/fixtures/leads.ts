import type { Lead } from "@/types/leads";
import { wibDateOffset } from "@/lib/checkin";

// Dribbble-dominant (concentration risk per PRD3 §3) with several idle leads
// (>7 days no activity) to exercise the SLA alarm — the "59 no-status" pain.
export const leads: Lead[] = [
  { id: "ld_1", company: "Lumen Health", contactName: "Dr. Anya", channel: "dribbble", status: "contacted", ownerId: "m_20", service: "UI/UX", budgetUSD: 9000, theme: "Healthtech", createdAt: "2026-05-20", lastActivityAt: wibDateOffset(-1) },
  { id: "ld_2", company: "Brewhouse Co", contactName: "Marco", channel: "dribbble", status: "contacted", ownerId: "m_20", service: "Branding", budgetUSD: 5000, theme: "F&B", createdAt: "2026-05-22", lastActivityAt: wibDateOffset(-10) },
  { id: "ld_3", company: "Northpeak", contactName: "Sara", channel: "dribbble", status: "qualified", ownerId: "m_17", service: "Web", budgetUSD: 7000, theme: "SaaS", createdAt: "2026-05-28", lastActivityAt: wibDateOffset(-12) },
  { id: "ld_4", company: "Velvet Studio", contactName: "Kiki", channel: "instagram", status: "new", ownerId: "m_20", service: "Branding", budgetUSD: 3000, theme: "Fashion", createdAt: wibDateOffset(-9), lastActivityAt: wibDateOffset(-9) },
  { id: "ld_5", company: "Cobalt Fintech", contactName: "Reza", channel: "linkedin", status: "qualified", ownerId: "m_17", service: "UI/UX", budgetUSD: 12000, theme: "Fintech", createdAt: "2026-06-01", lastActivityAt: wibDateOffset(-2) },
  { id: "ld_6", company: "GreenLeaf", contactName: "Tom", channel: "dribbble", status: "new", ownerId: "m_20", service: "Web", budgetUSD: 4000, theme: "Sustainability", createdAt: wibDateOffset(-3), lastActivityAt: wibDateOffset(-3) },
  { id: "ld_7", company: "Pulse Wearables", contactName: "Dina", channel: "dribbble", status: "qualified", ownerId: "m_20", service: "UI/UX", budgetUSD: 11000, theme: "Healthtech", createdAt: "2026-05-10", lastActivityAt: "2026-05-30" },
  { id: "ld_8", company: "Atlas Logistics", contactName: "Bram", channel: "referral", status: "qualified", ownerId: "m_17", service: "Web", budgetUSD: 8000, theme: "Logistics", createdAt: "2026-05-12", lastActivityAt: "2026-06-02" },
  { id: "ld_9", company: "Mango Apps", contactName: "Lia", channel: "dribbble", status: "disqualified", ownerId: "m_20", service: "UI/UX", budgetUSD: 6000, theme: "Consumer", createdAt: "2026-04-30", lastActivityAt: "2026-05-25", lostReason: "Budget terlalu rendah" },
  { id: "ld_10", company: "Skyline Realty", contactName: "Owen", channel: "web", status: "disqualified", ownerId: "m_17", service: "Branding", budgetUSD: 5000, theme: "Property", createdAt: "2026-05-05", lastActivityAt: "2026-05-28", lostReason: "Pilih kompetitor" },
  { id: "ld_11", company: "Nimbus Cloud", contactName: "Jay", channel: "dribbble", status: "contacted", ownerId: "m_20", service: "UI/UX", budgetUSD: 10000, theme: "SaaS", createdAt: "2026-05-30", lastActivityAt: wibDateOffset(-11) },
  { id: "ld_12", company: "Coral Beauty", contactName: "Mei", channel: "instagram", status: "new", ownerId: "m_20", service: "Branding", budgetUSD: 3500, theme: "Beauty", createdAt: wibDateOffset(-2), lastActivityAt: wibDateOffset(-2) },
  { id: "ld_13", company: "Forge Games", contactName: "Niko", channel: "dribbble", status: "qualified", ownerId: "m_17", service: "Motion", budgetUSD: 7500, theme: "Gaming", createdAt: "2026-06-03", lastActivityAt: wibDateOffset(-1) },
  { id: "ld_14", company: "Harbor Bank", contactName: "Wati", channel: "web", status: "contacted", ownerId: "m_17", service: "Web", budgetUSD: 14000, theme: "Banking", createdAt: "2026-05-26", lastActivityAt: wibDateOffset(-9) },
];
