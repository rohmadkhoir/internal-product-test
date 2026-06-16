import type { Proposal } from "@/types/proposals";
import { wibDateOffset } from "@/lib/checkin";

export const proposals: Proposal[] = [
  { id: "pr_1", company: "Helios Retail", title: "Rollout phase 1 — design & build", amountUSD: 125000, status: "sent", ownerId: "m_17", createdAt: wibDateOffset(-5), sentAt: wibDateOffset(-4) },
  { id: "pr_2", company: "Cobalt Fintech", title: "Mobile app UI/UX", amountUSD: 12000, status: "viewed", ownerId: "m_20", createdAt: wibDateOffset(-3), sentAt: wibDateOffset(-2) },
  { id: "pr_3", company: "Pulse Wearables", title: "Healthtech dashboard", amountUSD: 11000, status: "signed", ownerId: "m_20", createdAt: wibDateOffset(-12), sentAt: wibDateOffset(-10), signedAt: wibDateOffset(-7) },
  { id: "pr_4", company: "Harbor Bank", title: "Corporate website", amountUSD: 14000, status: "draft", ownerId: "m_17", createdAt: wibDateOffset(-1) },
  { id: "pr_5", company: "Mango Apps", title: "Consumer app redesign", amountUSD: 6000, status: "declined", ownerId: "m_20", createdAt: wibDateOffset(-20), sentAt: wibDateOffset(-18) },
];
