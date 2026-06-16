import type { WorkRole } from "@/types/odama";

/**
 * Page-level permission modules (Revision 2026-06-14).
 * The old coarse `sales` module was split per page so each surface can carry its
 * own access list. COO & VP were removed from operational surfaces per the
 * revision (they keep only the shared employee surfaces: workspace + knowledge).
 */
export type PermModule =
  | "exec" // Owner Dashboard (executive + sales overview merged)
  | "crm" // Contacts + Companies
  | "products" // Product catalog
  | "activity" // CRM activity log
  | "pipeline" // Leads + Deals pipeline
  | "proposals" // Proposals / e-sign
  | "sales_analytics" // Sales analytics
  | "appointments" // Appointments & scheduling (bookings + types)
  | "billing" // Quotes + Orders + Invoices + Payments
  | "finance" // Cashbook + Real Margins
  | "payroll" // Employees + payroll runs + disbursement
  | "workspace" // Internal employee area (Today, Check-in, Projects, My Tasks, AI)
  | "chat" // Team chat (all staff)
  | "content" // Content scheduling / production calendar (all staff)
  | "approvals" // Approval decisions (submit handled per-user in page)
  | "pm" // PM Dashboard + Capacity + Team
  | "people" // Performance + Onboarding + Recruitment
  | "freelancers" // Freelancer directory
  | "knowledge" // SOP library
  | "admin"; // Settings

export type AccessLevel = "none" | "view" | "edit" | "full";

export const ROLE_LABEL: Record<WorkRole, string> = {
  founder: "Founder/CEO",
  coo: "COO",
  vp: "VP / Account Lead",
  lead_pm: "Lead PM",
  pm: "Project Manager",
  cd: "Creative Director",
  ad: "Art Director",
  designer: "Designer",
  developer: "Developer",
  hr: "HR",
  finance: "Finance",
  sales: "Sales",
  client: "Client",
};

/** Roles that get manager-level affordances inside workspace (project create). */
const MANAGER_ROLES: WorkRole[] = ["founder", "coo", "vp", "lead_pm", "pm", "cd"];
export const isManagerRole = (role: WorkRole) => MANAGER_ROLES.includes(role);

/** Roles that carry project workload (counted in capacity planning). */
const DELIVERY_ROLES: WorkRole[] = ["lead_pm", "pm", "cd", "ad", "designer", "developer"];
export const isDeliveryRole = (role: WorkRole) => DELIVERY_ROLES.includes(role);

/** Every internal (non-client) role — used for "all employees" surfaces. */
const ALL_STAFF: WorkRole[] = [
  "founder", "coo", "vp", "lead_pm", "pm", "cd", "ad",
  "designer", "developer", "hr", "finance", "sales",
];
const staffView = (overrides: Partial<Record<WorkRole, AccessLevel>> = {}) =>
  Object.fromEntries([
    ...ALL_STAFF.map((r) => [r, "view" as AccessLevel]),
    ...Object.entries(overrides),
  ]) as Partial<Record<WorkRole, AccessLevel>>;

/**
 * Permission matrix. Unlisted (role,module) = "none".
 * full = approve/own · edit = responsible · view = informed.
 */
const MATRIX: Record<PermModule, Partial<Record<WorkRole, AccessLevel>>> = {
  // Sales / CRM (per-page access per revision §3)
  exec: { founder: "full" },
  crm: { founder: "full", sales: "edit", lead_pm: "edit", hr: "view" },
  products: { founder: "full", sales: "edit", lead_pm: "edit" },
  activity: { founder: "full", sales: "edit", lead_pm: "view" },
  pipeline: { founder: "full", sales: "edit" },
  proposals: { founder: "full", sales: "edit", lead_pm: "edit" },
  sales_analytics: { founder: "full", sales: "view", lead_pm: "view" },
  appointments: { founder: "full", sales: "edit", lead_pm: "edit" },
  billing: { founder: "full", sales: "edit", finance: "view" },
  finance: { founder: "full", finance: "full" },
  payroll: { founder: "full", finance: "full", hr: "full" },

  // Workspace / People
  workspace: staffView(), // all employees, excludes clients
  chat: staffView(), // all employees (channel CRUD gated to founder in Settings)
  content: staffView(), // all employees
  approvals: { founder: "full", hr: "full" }, // decisions; submitting is per-user in page
  pm: { founder: "full", lead_pm: "full", hr: "view" },
  people: { founder: "full", hr: "full" },
  freelancers: { founder: "full", lead_pm: "edit", hr: "view" },
  knowledge: staffView({ founder: "full", hr: "full" }), // all view, founder/hr edit

  admin: { founder: "full" },
};

export function access(role: WorkRole, module: PermModule): AccessLevel {
  return MATRIX[module][role] ?? "none";
}

export const canView = (role: WorkRole, module: PermModule) =>
  access(role, module) !== "none";

export const canEdit = (role: WorkRole, module: PermModule) =>
  access(role, module) === "edit" || access(role, module) === "full";
