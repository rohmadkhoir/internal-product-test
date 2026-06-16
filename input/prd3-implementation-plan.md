# PRD 3 — Implementation Plan (frontend-first)

**Tanggal:** 2026-06-13 · **Scope sekarang:** frontend (mock + persist store).
Backend (SSO/RBAC/integrasi/DB) = sesi terpisah. Tiap fitur reuse arsitektur
existing (design system, `odamaDataStore`, `services/client.ts` seam, hooks).

Urutan = prioritas PRD3 MVP §34 + dependency. Complexity: L/M/H.

---

## Keputusan owner (2026-06-14)

1. **Scope = TOP-3 dulu** (bukan 8): **P2 Capacity → P5 Invoice IDR/USD → P7
   Executive Dashboard+Alarms** (urut dependency). P1/P3/P4/P6/P8 menyusul.
2. **Quote/Order/Products (eks-PRD1): KEEP & DEVELOP.** Override Non-Goal N5 —
   Altab **akan dijual** nanti, jadi quote-to-cash = core feature. Arsitektur
   diarahkan **multi-tenant / scalable** (frontend: jaga modularitas & data
   ter-scope; multi-tenancy nyata di backend session).
3. **Finance owner de-facto = Rohmad** (resolves Open Question §39 #1). Founder
   Rohmad juga memegang VP Keuangan → role `finance`/approval finance puncak = Rohmad.

> Konflik terdokumentasi: keputusan #2 menyimpang dari PRD3 N5 (bukan SaaS publik).
> Owner override → platform disiapkan untuk dijual; PRD3 tetap sumber utama untuk
> modul OS internal, tapi modul komersial PRD1 dipertahankan.

---

## P1 — Role model & Permission matrix (foundation)
- **Why:** semua modul lain bergantung gating role (PRD3 §22). Role sekarang (pm/designer/developer) terlalu sempit.
- **PRD:** §22, §23, §8.
- **Frontend:** perluas `WorkRole` → `founder|coo|vp|lead_pm|pm|cd|ad|designer|developer|hr|finance|client`; helper `can(module, action)` dari matrix; nav lifecycle-based.
- **Backend:** RBAC + row-level (deferred). **DB:** Role/Permission (deferred).
- **Complexity:** M.
- **Create:** `lib/permissions.ts` (matrix §22), `types/org.ts` (Role/Pillar).
- **Modify:** `types/odama.ts` (WorkRole), `fixtures/odama.ts` (members→role baru + pillar), `stores/workspaceStore.ts` (hasWorkRole→can), `routes/navigation.ts`, `Sidebar.tsx`.

## P2 — Capacity & Workload Engine (Missing, Must)
- **Why:** OKR "0 PM overload >120%"; alokasi manual 25/15/10/10 (§15.3). Belum ada.
- **PRD:** §15.3, §14, §40 (weights).
- **Frontend:** hitung utilization per orang dari project type weight; halaman Capacity (heatmap + "Who's On Today"); warning saat assign >120% di TaskFormModal.
- **Backend/DB:** none baru (derive dari project/task). 
- **Complexity:** M.
- **Create:** `lib/capacity.ts` (weights, utilization, 120% rule), `pages/CapacityPage.tsx`, `components/capacity/UtilizationBar.tsx`, `components/capacity/WhoOnToday.tsx`.
- **Modify:** `types/odama.ts` (WorkProject.type + weight; WorkMember.capacityWeight), `fixtures/odama.ts` (project type), `TaskFormModal.tsx` (cek 120%), `routes/*`.

## P3 — Project Lifecycle 7-stage (Partial→lengkap, Must)
- **Why:** jantung agency; status tak roll-up; client update manual (§15.2).
- **PRD:** §15.2, §17, §7.2.
- **Frontend:** tambah `stage` 7-tahap ke project; LifecycleStepper; milestone list + invoice_trigger; at-risk flag (milestone telat); handoff checklist + testimonial request. Reuse WorkProjectDetail.
- **Backend/DB:** Milestone, QCReview, stage history (deferred).
- **Complexity:** H.
- **Create:** `components/projects/LifecycleStepper.tsx`, `components/projects/MilestoneList.tsx`, `pages/odama/ProjectLifecyclePage.tsx` (atau perluas WorkProjectDetail).
- **Modify:** `types/odama.ts` (WorkProject.stage, Milestone), `fixtures/odama.ts`, `odamaDataStore.ts` (setStage, addMilestone, completeMilestone), `WorkProjectDetailPage.tsx`.

## P4 — Unified Lead Inbox + SLA + Channel (Partial, Must)
- **Why:** 59 lead no-status, channel silo, concentration risk (§15.1).
- **PRD:** §15.1, §17 (Lead state machine), §32.
- **Frontend:** Lead entity (channel, status, owner, sla_due, lost_reason); Lead Inbox board; idle>7d alarm; lost-reason wajib (modal); channel concentration metric; Won→spawn Project+DP (otomasi frontend).
- **Backend/DB:** Lead, HubSpot sync (deferred). 
- **Complexity:** H.
- **Create:** `types/sales.ts` (Lead, Channel), `fixtures/leads.ts`, `lib/sales.ts` (SLA/concentration), `pages/sales/LeadInboxPage.tsx`, `pages/sales/SalesAnalyticsPage.tsx`, `components/sales/LeadCard.tsx`.
- **Modify:** store (leads + convertWon), nav, router.

## P5 — Invoice & AR upgrade (Partial, Must)
- **Why:** invoice manual GDocs; IDR/USD; revenue recog (§15.4).
- **PRD:** §15.4, §17 (Invoice states), §16.1.
- **Frontend:** generate invoice dari deal/milestone (1-klik modal); currency IDR/USD + FX format; termin (DP/milestone/final); overdue>3d badge+reminder action; revenue recognition saat paid → feed Exec dashboard.
- **Backend/DB:** RevenueRecord, GSheet sync (deferred).
- **Complexity:** M.
- **Create:** `components/finance/InvoiceFormModal.tsx`, `lib/currency.ts` (IDR/USD + FX), `components/finance/CurrencyAmount.tsx`.
- **Modify:** `types/index.ts` (Invoice.currency, termin, source), `fixtures/sales.ts`, store/finance, `InvoicesPage.tsx`.

## P6 — Approval & DOA routing (Partial, Must)
- **Why:** approval via chat, bottleneck C-Level (§15.6).
- **PRD:** §15.6, §17, §22.
- **Frontend:** ApprovalRequest polymorphic (leave/discount/reimburse/freelance/self-dev); DOA routing (threshold→approver); Approvals inbox; audit trail (frontend log); reuse leave.
- **Backend/DB:** ApprovalRequest, AuditLog (deferred).
- **Complexity:** M.
- **Create:** `types/approvals.ts`, `lib/doa.ts` (routing rules), `pages/ApprovalsPage.tsx`, `components/approvals/ApprovalCard.tsx`, `components/approvals/RequestFormModal.tsx`.
- **Modify:** store (approvals), `PMDashboardPage.tsx` (link), nav, router.

## P7 — Executive Dashboard + Alarms (Partial, Must)
- **Why:** tidak ada real-time health; alarm runway/concentration (§15.5).
- **PRD:** §15.5, §20.
- **Frontend:** layar Executive 4-pilar (finance/sales/delivery/people) roll-up dari modul; AlarmList (runway<X, concentration>Y%, at-risk, overdue AR, PM overload); drill-down link; threshold config (frontend const).
- **Backend/DB:** none baru (agregasi). 
- **Complexity:** M (tergantung P2-P6 sebagai sumber data).
- **Create:** `lib/alarms.ts`, `components/dashboard/AlarmList.tsx`, `pages/ExecutiveDashboardPage.tsx`.
- **Modify:** router/nav (jadikan landing role-aware), reuse MetricCard/charts.

## P8 — Lifecycle navigation + quick-create + branding (UI)
- **Why:** §13 nav lifecycle-based + quick-create; rapikan nav campuran.
- **Frontend:** primary nav (Home/Sales/Projects/Clients/Finance/People/Knowledge), quick-create di topbar (lead/task/invoice/request), role-aware.
- **Complexity:** L-M.
- **Modify:** `routes/navigation.ts`, `Header.tsx` (quick-create), `Sidebar.tsx`.

---

## Deferred (backend session / Phase 2-3)
SSO + RBAC enforcement + row-level security; integrasi HubSpot/GSheet/Discord/
Calendar + webhook/event bus; Client Portal; KPI/OKR + Performance/360; ATS;
Onboarding journeys; Knowledge/SOP; Freelancer DB; AI Assistant; multi-entity.
DB schema (Postgres) + migrations untuk semua entitas §25.

## Strategi build
- **Backward compatible:** semua tambah field opsional / store action baru; tak menghapus modul/route existing (Altab ERP/CRM & Odama tetap jalan).
- **Reuse:** design system, `odamaDataStore` (extend), `services/client.ts` seam, StatusBadge, MetricCard, DataTable, Modal, RHF+zod.
- **Urutan eksekusi:** P1 → P2 → P3 → P4 → P5 → P6 → P7 → P8 (P7 paling akhir karena agregasi P2-P6). Build lulus tiap langkah.
