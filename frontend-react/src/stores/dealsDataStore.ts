import { create } from "zustand";
import { persist } from "zustand/middleware";
import { deals as seed } from "@/fixtures/crm";
import { companyById } from "@/fixtures";
import { useOdamaStore } from "./odamaDataStore";
import { useFinanceStore } from "./financeDataStore";
import type { Deal } from "@/types";
import type { Lead } from "@/types/leads";
import type { WorkProjectType } from "@/types/odama";

const uid = (p: string) =>
  `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
const today = () => new Date().toISOString().slice(0, 10);
const plusDays = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

const sizeToType = (amount: number): WorkProjectType =>
  amount >= 10000 ? "big_monthly" : amount >= 6000 ? "mid" : "low";

const WON_STAGE = "s_won";

/** Closed Won → spawn Project + draft DP invoice (PRD3 §15.1c / UC-02 / §16.1).
 *  Moved here from the leads store: in the unified pipeline the *Deal* close is
 *  the single commercial trigger, so it fires exactly once. */
function spawnFromWonDeal(deal: Deal) {
  const customer = companyById(deal.companyId)?.name ?? deal.name;
  useOdamaStore.getState().addProject({
    name: deal.name,
    description: `Dari deal ${deal.id}${deal.leadId ? ` · lead ${deal.leadId}` : ""}`,
    type: sizeToType(deal.amount),
    ownerId: "m_1", // Lead PM intake
    memberIds: ["m_1"],
  });
  useFinanceStore.getState().generateInvoice({
    orderId: "",
    orderNumber: deal.name,
    companyId: deal.companyId,
    contactId: deal.contactId,
    customerName: customer,
    termin: "dp",
    currency: "USD",
    amount: Math.round(deal.amount * 0.5),
    dueDate: plusDays(14),
  });
}

interface DealsData {
  deals: Deal[];
  setDealStage: (id: string, stageId: string, probability: number) => void;
  updateDeal: (id: string, patch: Partial<Deal>) => void;
  deleteDeal: (id: string) => void;
  /** Graduate a won Lead into a Deal (one continuous pipeline). */
  addDealFromLead: (lead: Lead) => Deal;
  resetDemo: () => void;
}

/** Writable Altab CRM pipeline so kanban drag persists (fix C3). */
export const useDealsStore = create<DealsData>()(
  persist(
    (set, get) => ({
      deals: seed,

      setDealStage: (id, stageId, probability) => {
        const prev = get().deals.find((d) => d.id === id)?.stageId;
        set((s) => ({
          deals: s.deals.map((d) =>
            d.id === id
              ? { ...d, stageId, probability, lastActivityAt: new Date().toISOString() }
              : d,
          ),
        }));
        if (stageId === WON_STAGE && prev !== WON_STAGE) {
          const deal = get().deals.find((d) => d.id === id);
          if (deal) spawnFromWonDeal(deal);
        }
      },

      updateDeal: (id, patch) =>
        set((s) => ({
          deals: s.deals.map((d) =>
            d.id === id ? { ...d, ...patch, lastActivityAt: new Date().toISOString() } : d,
          ),
        })),

      deleteDeal: (id) => set((s) => ({ deals: s.deals.filter((d) => d.id !== id) })),

      addDealFromLead: (lead) => {
        // Lead qualified → hand to commercial. Starts at Proposal (the lead is
        // already vetted); closing the deal (Closed Won) is what triggers
        // Project + DP invoice downstream.
        const deal: Deal = {
          id: uid("d"),
          name: `${lead.company} — ${lead.service}`,
          amount: lead.budgetUSD,
          pipelineId: "pipe_1",
          stageId: "s_proposal",
          probability: 50,
          lifecycleStage: "opportunity",
          contactId: "",
          companyId: "",
          ownerId: "u_2", // sales owner (mock mapping; lead owner is a WorkMember)
          closeDate: plusDays(30),
          createdAt: today(),
          lastActivityAt: new Date().toISOString(),
          leadId: lead.id,
        };
        set((s) => ({ deals: [deal, ...s.deals] }));
        return deal;
      },

      resetDemo: () => set({ deals: seed }),
    }),
    { name: "altab.deals.data", version: 3 },
  ),
);
