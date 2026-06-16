/**
 * Altab domain types — generated from PRD §11 (Data Model).
 * Relationships are encoded as typed foreign keys; the polymorphic
 * Activity.relatedTo realizes the universal timeline (HubSpot pattern).
 */

import type { Currency } from "@/lib/currency";

/* ----------------------------- Identity ----------------------------- */

export type Role = "admin" | "manager" | "member" | "client";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
}

/** Generic async resource shape returned by every data hook. */
export interface AsyncResource<T> {
  data: T;
  loading: boolean;
  error: string | null;
}

/* ------------------------------- CRM -------------------------------- */

export type LifecycleStage =
  | "subscriber"
  | "lead"
  | "mql"
  | "sql"
  | "opportunity"
  | "customer";

/** Unified contact category (kanban grouping in the merged Contacts module). */
export type ContactCategory =
  | "customer"
  | "vendor"
  | "employee"
  | "referral"
  | "partner"
  | "none";

export interface Company {
  id: string;
  name: string;
  domain: string;
  industry: string;
  size: number;
  ownerId: string; // → User
  parentCompanyId?: string; // → Company (hierarchy)
  createdAt: string;
  category?: ContactCategory; // unified Contacts grouping
  city?: string;
  website?: string;
  npwp?: string;
  pkp?: boolean;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  title: string;
  lifecycleStage: LifecycleStage;
  companyId: string; // → Company (parent)
  ownerId: string; // → User
  createdAt: string;
  category?: ContactCategory; // unified Contacts grouping
  city?: string;
}

/* ----------------------------- Pipeline ----------------------------- */

export interface Stage {
  id: string;
  name: string;
  probability: number; // 0–100
  order: number;
}

export interface Pipeline {
  id: string;
  name: string;
  stages: Stage[];
}

/** Open vs closed is derived from the stage; "won"/"lost" are terminal. */
export interface Deal {
  id: string;
  name: string;
  amount: number;
  pipelineId: string; // → Pipeline
  stageId: string; // → Stage
  probability: number;
  lifecycleStage: LifecycleStage;
  contactId: string; // → Contact
  companyId: string; // → Company
  ownerId: string; // → User
  closeDate: string;
  createdAt: string;
  lastActivityAt: string; // drives aging / rotting signal
  leadId?: string; // set when this deal graduated from a won Lead (one pipeline)
}

/* ----------------------------- Catalog ------------------------------ */

/** Product category id. Free string so categories are CRUD-able (see
 *  productCategoryStore); built-in seeds: content/creative/development/marketing/services. */
export type ProductCategory = string;

/** A standard task in a product's project template (Revision Fase 1). */
export interface TemplateTask {
  id: string;
  title: string;
  estimateHours?: number;
  priority?: "low" | "medium" | "high";
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  type: "good" | "service";
  price: number;
  cost: number;
  tax: number; // percentage
  uom: string; // unit of measure
  trackInventory: boolean;
  category?: ProductCategory;
  /** When sold (order), auto-create a project from `template`. */
  createOnOrder?: boolean;
  template?: TemplateTask[]; // project task template
}

/** Shared line-item shape used by quotes, orders, and invoices. */
export interface LineItem {
  productId: string; // → Product
  name: string;
  quantity: number;
  unitPrice: number;
  discount: number; // percentage
  taxRate: number; // percentage
}

/* -------------------------- Quote-to-Cash --------------------------- */

export type QuoteStatus = "draft" | "sent" | "accepted" | "declined" | "expired";

export interface Quote {
  id: string;
  number: string;
  dealId: string; // → Deal
  contactId: string; // → Contact
  companyId: string; // → Company
  lines: LineItem[];
  status: QuoteStatus;
  validUntil: string;
  subtotal: number;
  tax: number;
  total: number;
  createdAt: string;
}

export type OrderStatus = "open" | "fulfilled" | "cancelled";

export interface Order {
  id: string;
  number: string;
  sourceQuoteId: string; // → Quote
  contactId: string; // → Contact
  companyId: string; // → Company
  lines: LineItem[];
  status: OrderStatus;
  total: number;
  createdAt: string;
  projectId?: string; // → WorkProject (spawned from product template on confirm)
}

export type PaymentStatus = "draft" | "sent" | "partial" | "paid" | "overdue";

/** Billing terms along the quote-to-cash chain (PRD3 §15.4). */
export type InvoiceTermin = "dp" | "milestone" | "final" | "full";

export interface Invoice {
  id: string;
  number: string;
  orderId: string; // → Order
  contactId: string; // → Contact
  companyId: string; // → Company
  /** Fallback label for non-CRM-sourced invoices (e.g. spawned from a Lead). */
  customerName?: string;
  lines: LineItem[];
  currency: Currency; // IDR / USD
  termin: InvoiceTermin;
  subtotal: number;
  tax: number;
  total: number;
  amountPaid: number;
  issueDate: string;
  dueDate: string;
  paymentStatus: PaymentStatus;
}

export type PaymentMethod = "card" | "bank" | "ewallet";

export interface Payment {
  id: string;
  invoiceId: string; // → Invoice
  amount: number;
  currency: Currency;
  method: PaymentMethod;
  reference: string;
  date: string;
}

/* ----------------------------------------------------------------------
 * NOTE: Altab `Project`/`Task` were removed — consolidated into the canonical
 * `WorkProject`/`WorkTask` (lifecycle 7-stage) in `types/odama.ts`.
 * -------------------------------------------------------------------- */

/* ---------------------- Timeline & notifications -------------------- */

export type ActivityType = "email" | "call" | "meeting" | "note" | "task";
export type RelatedType = "contact" | "company" | "deal" | "project";

/** Polymorphic link — one timeline across every record (PRD §11). */
export interface ActivityRef {
  type: RelatedType;
  id: string;
}

export interface Activity {
  id: string;
  type: ActivityType;
  summary: string;
  body?: string;
  userId: string; // → User
  relatedTo: ActivityRef;
  createdAt: string;
}
