import { useLeadsStore } from "@/stores/leadsDataStore";
import type { Lead } from "@/types/leads";

export const useLeads = () => ({
  data: useLeadsStore((s) => s.leads) as Lead[],
  loading: false,
  error: null,
});
