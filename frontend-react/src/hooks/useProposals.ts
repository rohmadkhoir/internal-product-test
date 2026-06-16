import { useProposalsStore } from "@/stores/proposalsDataStore";
import type { Proposal } from "@/types/proposals";

export const useProposals = () => ({
  data: useProposalsStore((s) => s.proposals) as Proposal[],
  loading: false,
  error: null,
});
