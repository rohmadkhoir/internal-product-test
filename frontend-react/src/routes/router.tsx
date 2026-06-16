import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppShell } from "@/layouts/AppShell";
import { WorkspaceLayout } from "@/layouts/WorkspaceLayout";
import { Guarded } from "@/components/Guarded";
import { IndexRedirect } from "@/components/IndexRedirect";
// Phase 2 (PRD3)
import { KnowledgePage } from "@/pages/KnowledgePage";
import { PerformancePage } from "@/pages/PerformancePage";
import { ClientPortalPage } from "@/pages/ClientPortalPage";
import { OnboardingPage } from "@/pages/OnboardingPage";
import { ProposalsPage } from "@/pages/sales/ProposalsPage";
import { RecruitmentPage } from "@/pages/RecruitmentPage";
import { FreelancersPage } from "@/pages/FreelancersPage";
// Altab ERP/CRM (PRD v1)
import { ContactsPage } from "@/pages/ContactsPage";
import { ContactDetailPage } from "@/pages/ContactDetailPage";
import { ProductsPage } from "@/pages/ProductsPage";
import { ProductDetailPage } from "@/pages/ProductDetailPage";
import { ActivityPage } from "@/pages/ActivityPage";
import { PipelinePage } from "@/pages/PipelinePage";
import { QuotesPage } from "@/pages/QuotesPage";
import { QuoteDetailPage } from "@/pages/QuoteDetailPage";
import { OrdersPage } from "@/pages/OrdersPage";
import { OrderDetailPage } from "@/pages/OrderDetailPage";
import { InvoicesPage } from "@/pages/InvoicesPage";
import { PaymentsPage } from "@/pages/PaymentsPage";
import { CashbookPage } from "@/pages/finance/CashbookPage";
import { MarginsPage } from "@/pages/finance/MarginsPage";
import { PayrollPage } from "@/pages/finance/PayrollPage";
import { AppointmentsPage } from "@/pages/AppointmentsPage";
import { ChatPage } from "@/pages/ChatPage";
import { ContentPage } from "@/pages/ContentPage";
import { WebAnalyticsPage } from "@/pages/WebAnalyticsPage";
import { ClientSuccessPage } from "@/pages/ClientSuccessPage";
import { AIPage } from "@/pages/AIPage";
import { CapacityPage } from "@/pages/CapacityPage";
import { ExecutiveDashboardPage } from "@/pages/ExecutiveDashboardPage";
import { SalesAnalyticsPage } from "@/pages/sales/SalesAnalyticsPage";
import { ApprovalsPage } from "@/pages/ApprovalsPage";
import { SettingsPage } from "@/pages/SettingsPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
// Odama Internal Tool (PRD 2)
import { LoginPage } from "@/pages/odama/LoginPage";
import { TodayPage } from "@/pages/odama/TodayPage";
import { CheckInPage } from "@/pages/odama/CheckInPage";
import { WorkPage } from "@/pages/odama/WorkPage";
import { WorkTaskDetailPage } from "@/pages/odama/WorkTaskDetailPage";
import { WorkProjectDetailPage } from "@/pages/odama/WorkProjectDetailPage";
import { PMDashboardPage } from "@/pages/odama/PMDashboardPage";
import { TeamOverviewPage } from "@/pages/odama/TeamOverviewPage";
import { HRAttendancePage } from "@/pages/odama/HRAttendancePage";
import { BookingPage } from "@/pages/BookingPage";

export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  { path: "/book/:typeId", element: <BookingPage /> },
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <IndexRedirect /> },
      // Altab CRM / Sales (per-page gating, Revision 2026-06-14)
      // Sales overview merged into Owner Dashboard (/executive).
      { path: "dashboard", element: <Navigate to="/executive" replace /> },
      { path: "contacts", element: <Guarded module="crm"><ContactsPage /></Guarded> },
      { path: "contacts/:id", element: <Guarded module="crm"><ContactDetailPage /></Guarded> },
      // Companies merged into unified Contacts (Fase 1).
      { path: "companies", element: <Navigate to="/contacts" replace /> },
      { path: "products", element: <Guarded module="products"><ProductsPage /></Guarded> },
      { path: "products/:id", element: <Guarded module="products"><ProductDetailPage /></Guarded> },
      { path: "activity", element: <Guarded module="activity"><ActivityPage /></Guarded> },
      // Unified pipeline (Leads → Deals graduation). Legacy paths redirect in.
      { path: "pipeline", element: <Guarded module="pipeline"><PipelinePage /></Guarded> },
      { path: "deals", element: <Navigate to="/pipeline?tab=deals" replace /> },
      { path: "quotes", element: <Guarded module="billing"><QuotesPage /></Guarded> },
      { path: "quotes/:id", element: <Guarded module="billing"><QuoteDetailPage /></Guarded> },
      { path: "orders", element: <Guarded module="billing"><OrdersPage /></Guarded> },
      { path: "orders/:id", element: <Guarded module="billing"><OrderDetailPage /></Guarded> },
      { path: "invoices", element: <Guarded module="billing"><InvoicesPage /></Guarded> },
      { path: "payments", element: <Guarded module="billing"><PaymentsPage /></Guarded> },
      // Finance (Cashbook + Real Margins) — gated finance
      { path: "finance/cashbook", element: <Guarded module="finance"><CashbookPage /></Guarded> },
      { path: "finance/margins", element: <Guarded module="finance"><MarginsPage /></Guarded> },
      { path: "payroll", element: <Guarded module="payroll"><PayrollPage /></Guarded> },
      { path: "appointments", element: <Guarded module="appointments"><AppointmentsPage /></Guarded> },
      // Legacy Altab project routes → canonical workspace projects (merged).
      { path: "projects", element: <Navigate to="/workspace/projects" replace /> },
      { path: "projects/:id", element: <Navigate to="/workspace/projects" replace /> },
      { path: "ai", element: <Guarded module="workspace"><AIPage /></Guarded> },
      { path: "chat", element: <Guarded module="chat"><ChatPage /></Guarded> },
      { path: "content", element: <Guarded module="content"><ContentPage /></Guarded> },
      { path: "capacity", element: <Guarded module="pm"><CapacityPage /></Guarded> },
      { path: "executive", element: <Guarded module="exec"><ExecutiveDashboardPage /></Guarded> },
      { path: "leads", element: <Navigate to="/pipeline?tab=leads" replace /> },
      { path: "sales-analytics", element: <Guarded module="sales_analytics"><SalesAnalyticsPage /></Guarded> },
      { path: "web-analytics", element: <Guarded module="sales_analytics"><WebAnalyticsPage /></Guarded> },
      { path: "client-success", element: <Guarded module="crm"><ClientSuccessPage /></Guarded> },
      { path: "approvals", element: <Guarded module="workspace"><ApprovalsPage /></Guarded> },
      // Settings visible to all (profile pic); member management gated inside (founder).
      { path: "settings", element: <Guarded module="workspace"><SettingsPage /></Guarded> },
      // Phase 2 (PRD3)
      { path: "knowledge", element: <Guarded module="knowledge"><KnowledgePage /></Guarded> },
      { path: "performance", element: <Guarded module="people"><PerformancePage /></Guarded> },
      { path: "onboarding", element: <Guarded module="people"><OnboardingPage /></Guarded> },
      { path: "recruitment", element: <Guarded module="people"><RecruitmentPage /></Guarded> },
      { path: "freelancers", element: <Guarded module="freelancers"><FreelancersPage /></Guarded> },
      { path: "hr-attendance", element: <Guarded module="people"><HRAttendancePage /></Guarded> },
      { path: "proposals", element: <Guarded module="proposals"><ProposalsPage /></Guarded> },
      { path: "portal", element: <ClientPortalPage /> },
      // Odama workspace (employees only)
      {
        path: "workspace",
        element: <Guarded module="workspace"><WorkspaceLayout /></Guarded>,
        children: [
          { index: true, element: <TodayPage /> },
          { path: "checkin", element: <CheckInPage /> },
          // My Tasks merged into the tabbed Work surface.
          { path: "my-tasks", element: <Navigate to="/workspace/projects?tab=tasks" replace /> },
          { path: "tasks/:id", element: <WorkTaskDetailPage /> },
          { path: "projects", element: <WorkPage /> },
          { path: "projects/:id", element: <WorkProjectDetailPage /> },
          { path: "dashboard", element: <PMDashboardPage /> },
          { path: "team", element: <TeamOverviewPage /> },
        ],
      },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);
