import { create } from "zustand";
import { persist } from "zustand/middleware";
import { approvalRequests as seed } from "@/fixtures/approvals";
import type { ApprovalRequest, ApprovalType } from "@/types/approvals";

const uid = (p: string) =>
  `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
const now = () => new Date().toISOString();

export interface NewApprovalInput {
  type: ApprovalType;
  requesterId: string;
  title: string;
  amountIDR: number;
}

interface ApprovalsData {
  requests: ApprovalRequest[];
  addRequest: (input: NewApprovalInput) => void;
  updateRequest: (id: string, patch: Partial<ApprovalRequest>) => void;
  deleteRequest: (id: string) => void;
  decide: (id: string, approved: boolean, byId: string) => void;
  resetDemo: () => void;
}

export const useApprovalsStore = create<ApprovalsData>()(
  persist(
    (set) => ({
      requests: seed,

      addRequest: (input) =>
        set((s) => ({
          requests: [
            { id: uid("ap"), ...input, status: "pending", createdAt: now(), audit: [] },
            ...s.requests,
          ],
        })),

      updateRequest: (id, patch) =>
        set((s) => ({
          requests: s.requests.map((r) => (r.id === id && r.status === "pending" ? { ...r, ...patch } : r)),
        })),

      deleteRequest: (id) =>
        set((s) => ({ requests: s.requests.filter((r) => r.id !== id) })),

      decide: (id, approved, byId) =>
        set((s) => ({
          requests: s.requests.map((r) =>
            r.id === id && r.status === "pending"
              ? {
                  ...r,
                  status: approved ? "approved" : "rejected",
                  audit: [
                    ...r.audit,
                    { id: uid("au"), action: approved ? "Approved" : "Rejected", byId, at: now() },
                  ],
                }
              : r,
          ),
        })),

      resetDemo: () => set({ requests: seed }),
    }),
    { name: "altab.approvals.data", version: 1 },
  ),
);
