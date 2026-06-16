import { create } from "zustand";
import { persist } from "zustand/middleware";
import { leads as seedLeads } from "@/fixtures/leads";
import { useDealsStore } from "./dealsDataStore";
import type { Lead, LeadChannel, LeadStatus } from "@/types/leads";

const uid = (p: string) =>
  `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
const today = () => new Date().toISOString().slice(0, 10);

export interface NewLeadInput {
  company: string;
  contactName: string;
  channel: LeadChannel;
  ownerId: string;
  service: string;
  budgetUSD: number;
  theme: string;
}

interface LeadsData {
  leads: Lead[];
  addLead: (input: NewLeadInput) => void;
  updateLead: (id: string, patch: Partial<Lead>) => void;
  deleteLead: (id: string) => void;
  setLeadStatus: (id: string, status: LeadStatus, lostReason?: string) => void;
  resetDemo: () => void;
}

export const useLeadsStore = create<LeadsData>()(
  persist(
    (set, get) => ({
      leads: seedLeads,

      addLead: (input) =>
        set((s) => ({
          leads: [
            {
              id: uid("ld"),
              ...input,
              status: "new",
              createdAt: today(),
              lastActivityAt: today(),
            },
            ...s.leads,
          ],
        })),

      updateLead: (id, patch) =>
        set((s) => ({
          leads: s.leads.map((l) => (l.id === id ? { ...l, ...patch, lastActivityAt: today() } : l)),
        })),

      deleteLead: (id) => set((s) => ({ leads: s.leads.filter((l) => l.id !== id) })),

      setLeadStatus: (id, status, lostReason) => {
        const prev = get().leads.find((l) => l.id === id)?.status;
        set((s) => ({
          leads: s.leads.map((l) =>
            l.id === id
              ? {
                  ...l,
                  status,
                  lostReason: status === "disqualified" ? lostReason : undefined,
                  lastActivityAt: today(),
                }
              : l,
          ),
        }));
        if (status === "qualified" && prev !== "qualified") {
          // Qualified = handoff point. The lead graduates into the commercial
          // pipeline: a Deal is born. Closing that Deal (Closed Won) is what
          // spawns Project + DP invoice.
          const lead = get().leads.find((l) => l.id === id);
          if (lead) useDealsStore.getState().addDealFromLead(lead);
        }
      },

      resetDemo: () => set({ leads: seedLeads }),
    }),
    { name: "altab.leads.data", version: 2 },
  ),
);
