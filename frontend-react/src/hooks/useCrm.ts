import { useAsync } from "./useAsync";
import { crmService } from "@/services/crmService";
import { useDealsStore } from "@/stores/dealsDataStore";
import { useCrmStore } from "@/stores/crmDataStore";
import type { Company, Contact, Deal, Product } from "@/types";

// Writable CRM (create/edit/delete) — read from store.
export const useContacts = () => ({
  data: useCrmStore((s) => s.contacts) as Contact[],
  loading: false,
  error: null,
});
export const useCompanies = () => ({
  data: useCrmStore((s) => s.companies) as Company[],
  loading: false,
  error: null,
});
export const useProducts = () => ({
  data: useCrmStore((s) => s.products) as Product[],
  loading: false,
  error: null,
});
export const useDeals = () => ({
  data: useDealsStore((s) => s.deals) as Deal[],
  loading: false,
  error: null,
});

// Read-only reference data (still via service / API-ready).
export const usePipelines = () => useAsync(crmService.listPipelines, []);
export const useActivities = () => useAsync(crmService.listActivities, []);
