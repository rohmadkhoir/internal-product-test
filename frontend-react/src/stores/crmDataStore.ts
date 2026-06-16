import { create } from "zustand";
import { persist } from "zustand/middleware";
import { companies as seedCompanies, contacts as seedContacts, products as seedProducts } from "@/fixtures/crm";
import type { Company, Contact, Product } from "@/types";

const uid = (p: string) =>
  `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
const today = () => new Date().toISOString().slice(0, 10);

export type NewContact = Omit<Contact, "id" | "createdAt">;
export type NewCompany = Omit<Company, "id" | "createdAt">;
export type NewProduct = Omit<Product, "id">;

interface CrmData {
  contacts: Contact[];
  companies: Company[];
  products: Product[];

  addContact: (c: NewContact) => void;
  updateContact: (id: string, patch: Partial<Contact>) => void;
  deleteContact: (id: string) => void;

  addCompany: (c: NewCompany) => void;
  updateCompany: (id: string, patch: Partial<Company>) => void;
  deleteCompany: (id: string) => void;

  addProduct: (p: NewProduct) => void;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  resetDemo: () => void;
}

/** Writable CRM (Contacts/Companies/Products) — fix C2: real create/edit/delete. */
export const useCrmStore = create<CrmData>()(
  persist(
    (set) => ({
      contacts: seedContacts,
      companies: seedCompanies,
      products: seedProducts,

      addContact: (c) => set((s) => ({ contacts: [{ id: uid("ct"), createdAt: today(), ...c }, ...s.contacts] })),
      updateContact: (id, patch) => set((s) => ({ contacts: s.contacts.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
      deleteContact: (id) => set((s) => ({ contacts: s.contacts.filter((x) => x.id !== id) })),

      addCompany: (c) => set((s) => ({ companies: [{ id: uid("co"), createdAt: today(), ...c }, ...s.companies] })),
      updateCompany: (id, patch) => set((s) => ({ companies: s.companies.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
      deleteCompany: (id) => set((s) => ({ companies: s.companies.filter((x) => x.id !== id) })),

      addProduct: (p) => set((s) => ({ products: [{ id: uid("p"), ...p }, ...s.products] })),
      updateProduct: (id, patch) => set((s) => ({ products: s.products.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
      deleteProduct: (id) => set((s) => ({ products: s.products.filter((x) => x.id !== id) })),

      resetDemo: () => set({ contacts: seedContacts, companies: seedCompanies, products: seedProducts }),
    }),
    { name: "altab.crm.data", version: 2 },
  ),
);
