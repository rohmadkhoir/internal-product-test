import type {
  Activity,
  Company,
  Contact,
  Deal,
  Pipeline,
  Product,
} from "@/types";

export const companies: Company[] = [
  { id: "co_1", name: "Northwind Labs", domain: "northwind.io", industry: "SaaS", size: 120, ownerId: "u_2", createdAt: "2026-01-12" },
  { id: "co_2", name: "Helios Retail", domain: "helios.com", industry: "Retail", size: 540, ownerId: "u_2", createdAt: "2026-02-03" },
  { id: "co_3", name: "Volt Manufacturing", domain: "voltmfg.com", industry: "Manufacturing", size: 2100, ownerId: "u_3", createdAt: "2026-02-20" },
  { id: "co_4", name: "Cedar Health", domain: "cedarhealth.org", industry: "Healthcare", size: 320, ownerId: "u_3", createdAt: "2026-03-08" },
  { id: "co_5", name: "Brightwave Agency", domain: "brightwave.co", industry: "Marketing", size: 45, ownerId: "u_2", createdAt: "2026-03-22" },
];

export const contacts: Contact[] = [
  { id: "ct_1", name: "Maria Gomez", email: "maria@northwind.io", phone: "+1 415 555 0101", title: "VP Sales", lifecycleStage: "customer", companyId: "co_1", ownerId: "u_2", createdAt: "2026-01-15" },
  { id: "ct_2", name: "Tom Becker", email: "tom@helios.com", phone: "+1 312 555 0144", title: "COO", lifecycleStage: "opportunity", companyId: "co_2", ownerId: "u_2", createdAt: "2026-02-05" },
  { id: "ct_3", name: "Priya Nair", email: "priya@voltmfg.com", phone: "+1 408 555 0190", title: "Procurement Lead", lifecycleStage: "sql", companyId: "co_3", ownerId: "u_3", createdAt: "2026-02-22" },
  { id: "ct_4", name: "Daniel Cho", email: "daniel@cedarhealth.org", phone: "+1 206 555 0177", title: "CTO", lifecycleStage: "customer", companyId: "co_4", ownerId: "u_3", createdAt: "2026-03-10" },
  { id: "ct_5", name: "Lena Fischer", email: "lena@northwind.io", phone: "+1 415 555 0102", title: "Ops Manager", lifecycleStage: "lead", companyId: "co_1", ownerId: "u_2", createdAt: "2026-03-18" },
  { id: "ct_6", name: "Owen Park", email: "owen@brightwave.co", phone: "+1 646 555 0123", title: "Founder", lifecycleStage: "mql", companyId: "co_5", ownerId: "u_2", createdAt: "2026-03-25" },
];

export const pipelines: Pipeline[] = [
  {
    id: "pipe_1",
    name: "Sales Pipeline",
    // Closing stages only — qualification happens upstream on the Lead board.
    stages: [
      { id: "s_proposal", name: "Proposal", probability: 50, order: 0 },
      { id: "s_negotiation", name: "Negotiation", probability: 75, order: 1 },
      { id: "s_won", name: "Closed Won", probability: 100, order: 2 },
      { id: "s_lost", name: "Closed Lost", probability: 0, order: 3 },
    ],
  },
];

export const deals: Deal[] = [
  { id: "d_1", name: "Northwind — Platform license", amount: 53000, pipelineId: "pipe_1", stageId: "s_won", probability: 100, lifecycleStage: "customer", contactId: "ct_1", companyId: "co_1", ownerId: "u_2", closeDate: "2026-05-28", createdAt: "2026-04-02", lastActivityAt: "2026-06-01" },
  { id: "d_2", name: "Helios — Rollout phase 1", amount: 125000, pipelineId: "pipe_1", stageId: "s_proposal", probability: 50, lifecycleStage: "opportunity", contactId: "ct_2", companyId: "co_2", ownerId: "u_2", closeDate: "2026-08-15", createdAt: "2026-04-10", lastActivityAt: "2026-06-12" },
  { id: "d_3", name: "Volt — Supplier integration", amount: 92000, pipelineId: "pipe_1", stageId: "s_proposal", probability: 50, lifecycleStage: "sql", contactId: "ct_3", companyId: "co_3", ownerId: "u_3", closeDate: "2026-09-01", createdAt: "2026-05-01", lastActivityAt: "2026-05-20" },
  { id: "d_4", name: "Cedar — Pilot", amount: 21000, pipelineId: "pipe_1", stageId: "s_won", probability: 100, lifecycleStage: "customer", contactId: "ct_4", companyId: "co_4", ownerId: "u_3", closeDate: "2026-05-22", createdAt: "2026-03-25", lastActivityAt: "2026-05-22" },
  { id: "d_5", name: "Northwind — Expansion", amount: 64000, pipelineId: "pipe_1", stageId: "s_proposal", probability: 50, lifecycleStage: "lead", contactId: "ct_5", companyId: "co_1", ownerId: "u_2", closeDate: "2026-10-10", createdAt: "2026-05-30", lastActivityAt: "2026-06-10" },
  { id: "d_6", name: "Helios — Analytics add-on", amount: 30000, pipelineId: "pipe_1", stageId: "s_lost", probability: 0, lifecycleStage: "opportunity", contactId: "ct_2", companyId: "co_2", ownerId: "u_3", closeDate: "2026-04-30", createdAt: "2026-03-12", lastActivityAt: "2026-04-28" },
  { id: "d_7", name: "Brightwave — Retainer", amount: 54000, pipelineId: "pipe_1", stageId: "s_negotiation", probability: 75, lifecycleStage: "opportunity", contactId: "ct_6", companyId: "co_5", ownerId: "u_2", closeDate: "2026-06-30", createdAt: "2026-05-05", lastActivityAt: "2026-06-12" },
  { id: "d_8", name: "Volt — Tooling expansion", amount: 36000, pipelineId: "pipe_1", stageId: "s_proposal", probability: 50, lifecycleStage: "sql", contactId: "ct_3", companyId: "co_3", ownerId: "u_3", closeDate: "2026-07-20", createdAt: "2026-05-18", lastActivityAt: "2026-06-09" },
];

export const products: Product[] = [
  { id: "p_1", name: "Web Development (Landing Page)", sku: "DEV-LP", type: "service", price: 10000, cost: 3500, tax: 11, uom: "project", trackInventory: false, category: "development", createOnOrder: true,
    template: [
      { id: "tt_1", title: "Kirim brief form ke client", estimateHours: 2, priority: "high" },
      { id: "tt_2", title: "Buat mockup", estimateHours: 16, priority: "high" },
      { id: "tt_3", title: "Buat copywriting", estimateHours: 8, priority: "medium" },
      { id: "tt_4", title: "Buat design visual", estimateHours: 24, priority: "medium" },
    ] },
  { id: "p_2", name: "Brand Identity Package", sku: "CRT-BRAND", type: "service", price: 7000, cost: 2000, tax: 11, uom: "project", trackInventory: false, category: "creative", createOnOrder: true,
    template: [
      { id: "tt_5", title: "Discovery & moodboard", estimateHours: 8, priority: "high" },
      { id: "tt_6", title: "Logo concepts", estimateHours: 20, priority: "high" },
      { id: "tt_7", title: "Brand guideline", estimateHours: 16, priority: "medium" },
    ] },
  { id: "p_3", name: "Social Media Management", sku: "MKT-SMM", type: "service", price: 3000, cost: 900, tax: 11, uom: "month", trackInventory: false, category: "marketing" },
  { id: "p_4", name: "Content Writing", sku: "CNT-WRITE", type: "service", price: 1500, cost: 400, tax: 11, uom: "package", trackInventory: false, category: "content" },
  { id: "p_5", name: "Premium Support", sku: "ALT-SUP", type: "service", price: 800, cost: 150, tax: 11, uom: "month", trackInventory: false, category: "services" },
  { id: "p_6", name: "Hardware Gateway", sku: "ALT-HW", type: "good", price: 450, cost: 220, tax: 11, uom: "unit", trackInventory: true, category: "services" },
];

export const activities: Activity[] = [
  { id: "a_1", type: "call", summary: "Discovery call with Maria — strong intent", userId: "u_2", relatedTo: { type: "deal", id: "d_1" }, createdAt: "2026-06-01T09:30:00Z" },
  { id: "a_2", type: "email", summary: "Sent proposal to Helios", userId: "u_2", relatedTo: { type: "deal", id: "d_2" }, createdAt: "2026-06-12T14:05:00Z" },
  { id: "a_3", type: "meeting", summary: "Procurement review with Volt", userId: "u_3", relatedTo: { type: "deal", id: "d_3" }, createdAt: "2026-05-20T11:00:00Z" },
  { id: "a_4", type: "note", summary: "Cedar pilot signed — kickoff scheduled", userId: "u_3", relatedTo: { type: "deal", id: "d_4" }, createdAt: "2026-05-22T16:40:00Z" },
  { id: "a_5", type: "email", summary: "Quote Q-1001 accepted by Northwind", userId: "u_2", relatedTo: { type: "deal", id: "d_1" }, createdAt: "2026-05-28T10:12:00Z" },
  { id: "a_6", type: "note", summary: "Project kickoff completed", userId: "u_4", relatedTo: { type: "project", id: "pr_1" }, createdAt: "2026-06-06T15:00:00Z" },
  { id: "a_7", type: "call", summary: "Weekly sync with Cedar", userId: "u_4", relatedTo: { type: "project", id: "pr_2" }, createdAt: "2026-06-10T13:30:00Z" },
  { id: "a_8", type: "email", summary: "Follow-up on retainer terms", userId: "u_2", relatedTo: { type: "contact", id: "ct_6" }, createdAt: "2026-06-12T09:00:00Z" },
  { id: "a_9", type: "meeting", summary: "Quarterly business review with Northwind", userId: "u_2", relatedTo: { type: "company", id: "co_1" }, createdAt: "2026-06-09T17:00:00Z" },
  { id: "a_10", type: "note", summary: "Logged payment for INV-3001", userId: "u_5", relatedTo: { type: "deal", id: "d_1" }, createdAt: "2026-06-10T11:20:00Z" },
  { id: "a_11", type: "task", summary: "Prepare expansion proposal", userId: "u_2", relatedTo: { type: "contact", id: "ct_5" }, createdAt: "2026-06-10T08:45:00Z" },
  { id: "a_12", type: "call", summary: "Intro call with Brightwave", userId: "u_2", relatedTo: { type: "deal", id: "d_7" }, createdAt: "2026-06-08T10:30:00Z" },
];

export const stageById = (id: string) =>
  pipelines[0].stages.find((s) => s.id === id);
export const companyById = (id: string) => companies.find((c) => c.id === id);
export const contactById = (id: string) => contacts.find((c) => c.id === id);
export const dealById = (id: string) => deals.find((d) => d.id === id);
export const productById = (id: string) => products.find((p) => p.id === id);
