import type { Company, Contact, ContactCategory } from "@/types";

/**
 * Unified Contacts model (Revision Fase 1). Companies and people are presented
 * in ONE "Contacts" module: a company is a contact of kind "company", a person
 * is a contact of kind "person" linked to a parent company. The underlying
 * Company/Contact tables are unchanged so deal/quote/invoice relations still
 * resolve — this is a view/access layer on top.
 */
export type CrmKind = "company" | "person";

export interface CrmEntity {
  id: string;
  kind: CrmKind;
  name: string;
  category: ContactCategory;
  email?: string;
  phone?: string;
  city?: string;
  subtitle?: string; // person → company name; company → industry
  parentId?: string; // person → companyId
  website?: string; // company
  createdAt: string;
}

export const CATEGORY_ORDER: ContactCategory[] = [
  "customer",
  "employee",
  "referral",
  "vendor",
  "partner",
  "none",
];

export const CATEGORY_LABEL: Record<ContactCategory, string> = {
  customer: "Customer",
  employee: "Karyawan",
  referral: "Referral",
  vendor: "Vendor",
  partner: "Partner",
  none: "Uncategorized",
};

const companyCategory = (c: Company): ContactCategory => c.category ?? "customer";
const contactCategory = (c: Contact): ContactCategory =>
  c.category ?? (c.lifecycleStage === "customer" ? "customer" : "none");

/** Merge companies + people into one unified list for the Contacts surface. */
export function toEntities(
  companies: Company[],
  contacts: Contact[],
): CrmEntity[] {
  const companyName = (id: string) => companies.find((c) => c.id === id)?.name;
  const asCompany: CrmEntity[] = companies.map((c) => ({
    id: c.id,
    kind: "company",
    name: c.name,
    category: companyCategory(c),
    email: c.domain ? `info@${c.domain}` : undefined,
    city: c.city,
    subtitle: c.industry,
    website: c.website,
    createdAt: c.createdAt,
  }));
  const asPerson: CrmEntity[] = contacts.map((c) => ({
    id: c.id,
    kind: "person",
    name: c.name,
    category: contactCategory(c),
    email: c.email,
    phone: c.phone,
    city: c.city,
    subtitle: c.title || companyName(c.companyId),
    parentId: c.companyId,
    createdAt: c.createdAt,
  }));
  return [...asCompany, ...asPerson];
}
