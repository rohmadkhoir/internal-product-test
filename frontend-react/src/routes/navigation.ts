import {
  LayoutDashboard,
  Users,
  Package,
  Activity,
  Target,
  FileText,
  ShoppingCart,
  Receipt,
  CreditCard,
  Wallet,
  PieChart,
  Banknote,
  CalendarClock,
  MessagesSquare,
  CalendarRange,
  Globe,
  Sparkles,
  Bot,
  Settings,
  Home,
  ClipboardCheck,
  Layers,
  Gauge,
  BarChart3,
  ShieldCheck,
  Trophy,
  BookOpen,
  PanelsTopLeft,
  GraduationCap,
  FileSignature,
  UserPlus,
  Briefcase,
  type LucideIcon,
} from "lucide-react";
import type { PermModule } from "@/lib/permissions";

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  /** Permission gate (PRD3 §22). Omit = visible to every signed-in user. */
  module?: PermModule;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

/**
 * Navigation, role-aware via the §22 permission matrix (`item.module`).
 * Leadership/manager surfaces (Executive, Capacity, Manage, Finance, Admin)
 * are gated; personal & product surfaces stay visible to all.
 */
export const navigation: NavGroup[] = [
  {
    label: "Dashboards",
    items: [
      { label: "Owner Dashboard", to: "/executive", icon: LayoutDashboard, module: "exec" },
    ],
  },
  {
    label: "CRM",
    items: [
      { label: "Contacts", to: "/contacts", icon: Users, module: "crm" },
      { label: "Products", to: "/products", icon: Package, module: "products" },
      { label: "Activity", to: "/activity", icon: Activity, module: "activity" },
      { label: "Client Success", to: "/client-success", icon: Sparkles, module: "crm" },
    ],
  },
  {
    label: "Sales",
    items: [
      { label: "Pipeline", to: "/pipeline", icon: Target, module: "pipeline" },
      { label: "Appointments", to: "/appointments", icon: CalendarClock, module: "appointments" },
      { label: "Proposals", to: "/proposals", icon: FileSignature, module: "proposals" },
      { label: "Sales Analytics", to: "/sales-analytics", icon: BarChart3, module: "sales_analytics" },
      { label: "Web Analytics", to: "/web-analytics", icon: Globe, module: "sales_analytics" },
    ],
  },
  {
    label: "Sales & Billing",
    items: [
      { label: "Quotes", to: "/quotes", icon: FileText, module: "billing" },
      { label: "Orders", to: "/orders", icon: ShoppingCart, module: "billing" },
      { label: "Invoices", to: "/invoices", icon: Receipt, module: "billing" },
      { label: "Payments", to: "/payments", icon: CreditCard, module: "billing" },
    ],
  },
  {
    label: "Finance",
    items: [
      { label: "Cashbook", to: "/finance/cashbook", icon: Wallet, module: "finance" },
      { label: "Real Margins", to: "/finance/margins", icon: PieChart, module: "finance" },
      { label: "Payroll", to: "/payroll", icon: Banknote, module: "payroll" },
    ],
  },
  {
    label: "Intelligence",
    items: [{ label: "AI Assistant", to: "/ai", icon: Bot, module: "workspace" }],
  },
  {
    label: "Chat",
    items: [{ label: "Team Chat", to: "/chat", icon: MessagesSquare, module: "chat" }],
  },
  {
    label: "Content",
    items: [{ label: "Content Calendar", to: "/content", icon: CalendarRange, module: "content" }],
  },
  // ---- Daily workspace (PRD 2) ----
  {
    label: "Workspace",
    items: [
      { label: "Home", to: "/workspace", icon: Home, module: "workspace" },
      { label: "Projects & Tasks", to: "/workspace/projects", icon: Layers, module: "workspace" },
      { label: "Approvals", to: "/approvals", icon: ShieldCheck, module: "workspace" },
    ],
  },
  {
    label: "Manage",
    items: [
      { label: "PM Dashboard", to: "/workspace/dashboard", icon: LayoutDashboard, module: "pm" },
      { label: "Capacity", to: "/capacity", icon: Gauge, module: "pm" },
      { label: "Team", to: "/workspace/team", icon: Users, module: "pm" },
      { label: "Performance", to: "/performance", icon: Trophy, module: "people" },
      { label: "Onboarding", to: "/onboarding", icon: GraduationCap, module: "people" },
      { label: "Recruitment", to: "/recruitment", icon: UserPlus, module: "people" },
      { label: "Freelancers", to: "/freelancers", icon: Briefcase, module: "freelancers" },
      { label: "HR Attendance", to: "/hr-attendance", icon: ClipboardCheck, module: "people" },
    ],
  },
  {
    label: "Knowledge",
    items: [{ label: "SOP Library", to: "/knowledge", icon: BookOpen, module: "knowledge" }],
  },
  {
    label: "Client",
    items: [{ label: "Client Portal", to: "/portal", icon: PanelsTopLeft }],
  },
  {
    label: "System",
    items: [
      { label: "Settings", to: "/settings", icon: Settings, module: "workspace" },
    ],
  },
];

/** Flat list of all destinations — used by the command palette. */
export const allNavItems: NavItem[] = navigation.flatMap((g) => g.items);
