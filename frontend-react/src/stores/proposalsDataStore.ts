import { create } from "zustand";
import { persist } from "zustand/middleware";
import { proposals as seed } from "@/fixtures/proposals";
import { useDealsStore } from "./dealsDataStore";
import type { Proposal, ProposalStatus } from "@/types/proposals";

const uid = (p: string) =>
  `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
const today = () => new Date().toISOString().slice(0, 10);

const WON_STAGE = "s_won";

export interface NewProposalInput {
  company: string;
  title: string;
  amountUSD: number;
  ownerId: string;
  dealId?: string;
}

interface ProposalsData {
  proposals: Proposal[];
  addProposal: (input: NewProposalInput) => void;
  setStatus: (id: string, status: ProposalStatus) => void;
  deleteProposal: (id: string) => void;
  resetDemo: () => void;
}

export const useProposalsStore = create<ProposalsData>()(
  persist(
    (set, get) => ({
      proposals: seed,
      addProposal: (input) =>
        set((s) => ({
          proposals: [
            { id: uid("pr"), ...input, status: "draft", createdAt: today() },
            ...s.proposals,
          ],
        })),
      setStatus: (id, status) => {
        set((s) => ({
          proposals: s.proposals.map((p) =>
            p.id === id
              ? {
                  ...p,
                  status,
                  sentAt: status === "sent" && !p.sentAt ? today() : p.sentAt,
                  signedAt: status === "signed" ? today() : p.signedAt,
                }
              : p,
          ),
        }));
        // Pipeline sync: a signed proposal closes its linked deal (Closed Won),
        // which fires the project + DP-invoice automation.
        if (status === "signed") {
          const prop = get().proposals.find((p) => p.id === id);
          if (prop?.dealId) useDealsStore.getState().setDealStage(prop.dealId, WON_STAGE, 100);
        }
      },
      deleteProposal: (id) =>
        set((s) => ({ proposals: s.proposals.filter((p) => p.id !== id) })),
      resetDemo: () => set({ proposals: seed }),
    }),
    { name: "altab.proposals.data", version: 1 },
  ),
);
