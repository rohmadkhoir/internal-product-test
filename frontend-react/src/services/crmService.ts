import { mockResource } from "./client";
import {
  activities,
  companies,
  contacts,
  deals,
  pipelines,
  products,
} from "@/fixtures";
import type {
  Activity,
  Company,
  Contact,
  Deal,
  Pipeline,
  Product,
} from "@/types";

/** One method per endpoint; paths mirror PRD §12 (real REST routes). */
export const crmService = {
  listContacts: () => mockResource<Contact[]>("/v1/contacts", contacts),
  listCompanies: () => mockResource<Company[]>("/v1/companies", companies),
  listDeals: () => mockResource<Deal[]>("/v1/deals", deals),
  listPipelines: () => mockResource<Pipeline[]>("/v1/pipelines", pipelines),
  listProducts: () => mockResource<Product[]>("/v1/products", products),
  listActivities: () => mockResource<Activity[]>("/v1/activities", activities),
};
