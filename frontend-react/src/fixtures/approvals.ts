import type { ApprovalRequest } from "@/types/approvals";
import { wibDateOffset } from "@/lib/checkin";

export const approvalRequests: ApprovalRequest[] = [
  { id: "ap_1", type: "discount", requesterId: "m_20", title: "Diskon 10% — Cobalt Fintech", amountIDR: 2_000_000, status: "pending", createdAt: wibDateOffset(-1), audit: [] },
  { id: "ap_2", type: "reimburse", requesterId: "m_3", title: "Reimburse aset stok foto", amountIDR: 3_500_000, status: "pending", createdAt: wibDateOffset(-1), audit: [] },
  { id: "ap_3", type: "freelance", requesterId: "m_1", title: "Freelance 3D artist — Aurora", amountIDR: 12_000_000, status: "pending", createdAt: wibDateOffset(-2), audit: [] },
  { id: "ap_4", type: "self_dev", requesterId: "m_5", title: "Kursus motion design", amountIDR: 1_500_000, status: "approved", createdAt: wibDateOffset(-6), audit: [{ id: "au_1", action: "Approved", byId: "m_16", at: wibDateOffset(-5) }] },
  { id: "ap_5", type: "discount", requesterId: "m_17", title: "Diskon strategis — Harbor Bank", amountIDR: 8_000_000, status: "pending", createdAt: wibDateOffset(-3), audit: [] },
];
