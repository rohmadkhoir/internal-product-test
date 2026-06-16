# PRD 3 — Implementation Report

**Tanggal:** 2026-06-14 · **Scope dieksekusi:** **P1–P8 lengkap** (roles, capacity,
lifecycle, lead inbox, invoice, approval/DOA, exec dashboard, quick-create) ·
**Build:** ✅ clean. **Seluruh 8 MVP must-have §34 punya implementasi frontend.**

## Addendum — P8: Quick-create + lifecycle nav (§13)
- `components/QuickCreate.tsx` di top bar (role-aware: Lead/Task/Invoice/Request)
  + `LeadFormModal` baru. Nav sudah lifecycle-based.

## Addendum — Phase 2 sebagian (§35) + hardening
- **Client Portal** (`/portal`): role `client` (m_22/m_23), landing portal,
  lifecycle read-only + milestones + deliverables + sign-off + feedback;
  modul `workspace` baru meng-gate seluruh area internal dari klien;
  `IndexRedirect` (client→portal, employee→workspace).
- **Performance** (`/performance`): OKR + KR progress (editable), KPI table,
  monthly packet — `performanceDataStore` (persist).
- **Knowledge** (`/knowledge`): 12 SOP, search + filter kategori.
- **Onboarding** (`/onboarding`): journey Day1-90 + checklist toggle (`onboardingDataStore`).
- **Proposals** (`/proposals`): create draft → kirim → e-sign tracking (`proposalsDataStore`).
- Native CRM dianggap tercakup oleh CRM existing + Lead Inbox; sisanya integrasi.

## Addendum — Phase 3 sebagian (§36)
- **Recruitment ATS** (`/recruitment`): board kandidat 7-tahap + drag + create
  (`recruitmentDataStore`).
- **Freelancer DB** (`/freelancers`): direktori skill/rate/NDA/availability + search.
- **AI Assistant data-aware** (`/ai`): insights live (lead idle/AR overdue/overload/
  at-risk/approval) + jawaban kontekstual + drafting. Semua diverifikasi browser.
- Sisa Phase 3: multi-entity, advanced analytics, SaaS productization (struktural/backend).
- **Hardening pasca-verifikasi:** in-page guard halaman sensitif + route-level
  `Guarded` untuk CRM/Sales; CRM/Deals/Sales-overview gated `sales`; avg
  utilization hanya role delivery; `useMembers` exclude klien; **bump
  `odamaDataStore` version→2** agar persisted state lama (tanpa stage/milestone/
  clientId) di-re-seed.

## Addendum — P6: Approval & DOA routing (§15.6)
- `types/approvals.ts`, `lib/doa.ts` (threshold per tipe → tier division/clevel,
  `canApprove`), `fixtures/approvals.ts`, `approvalsDataStore` (persist).
- `ApprovalsPage` (`/approvals`): tab Perlu-approval / Pengajuan-saya, DOA tier
  badge, audit trail, approve/reject gated; cuti (leave) ikut tampil & bisa di-approve.
- `RequestFormModal` (ajukan diskon/reimburse/freelance/self-dev) dengan preview DOA.

## Addendum — P4: Unified Lead Inbox + SLA + Channel (§15.1)
- `types/leads.ts`, `lib/leads.ts` (SLA idle>7d, channel concentration, conversion),
  `fixtures/leads.ts` (14 lead, Dribbble-dominant + beberapa idle), `leadsDataStore` (persist).
- `LeadInboxPage` (`/leads`): board drag antar status + list, banner idle, **lost-reason
  wajib** (modal), **Won → auto-spawn Project + draft DP invoice** (cross-store).
- `SalesAnalyticsPage` (`/sales-analytics`): channel concentration (alarm >60%),
  conversion, lost-reason breakdown, idle count.
- `Invoice.customerName?` ditambah untuk invoice non-CRM (dari lead).
- Nav grup "Pipeline" → "Sales" (Leads + Deals + Analytics), gated `sales`.

## Addendum — P3: Project Lifecycle 7-stage (§15.2/§17)
- `lib/lifecycle.ts` (STAGES, advance/prev, `isProjectAtRisk`, `milestoneProgress`).
- `WorkProject` + `stage`, `deadline`, `milestones[]`, `signedOff`, `testimonialRequested`.
- `LifecycleStepper` + `MilestoneList` components; project detail = stepper +
  advance/back (manager) + milestone toggle (invoice-trigger) + at-risk flag +
  handover checklist (sign-off + minta testimonial).
- Store: `setProjectStage`, `toggleMilestone`; project list menampilkan stage + at-risk.
- Executive at-risk alarm kini **milestone-aware** (`isProjectAtRisk`).

## Addendum — P1: Role model & Permission matrix (§22)
- `WorkRole` diperluas: founder/coo/vp/lead_pm/pm/cd/ad/designer/developer/hr/finance/sales/client.
- `lib/permissions.ts` — matrix §22 (`access/canView/canEdit`, `isManagerRole`, `ROLE_LABEL`).
- Nav, command palette, dan halaman (Executive=`exec`, Capacity=`capacity`,
  PM Dashboard/Team=`manage`, Invoices/Payments=`finance`, Quotes/Orders=`sales`,
  Settings=`admin`) di-gate per role.
- Members fixtures dipetakan ke org Altab nyata (+ leadership m_15–m_21:
  Rohmad/Rendra/Nayu/Cyntia/Tyas/Aqila/Dicky).
- Mengganti gating lama berbasis `workRoles:['pm']` → `module` + matrix.
- Catatan: enforcement masih UI-level (akses URL langsung belum diblok → backend RBAC).

## Executive Summary

Implementasi iteratif PRD 3 ("Altab OS") tahap pertama: tiga modul MVP berdampak
tertinggi — **Capacity & Workload Engine (P2)**, **Invoice & AR IDR/USD (P5)**,
**Executive Dashboard + Alarms (P7)** — sesuai sikap arsitektur PRD3 §34
("Visibility & Money & Capacity"). Semua frontend, mock-first, persist di
localStorage, API-ready. Tidak ada modul existing yang dihapus; Altab ERP/CRM &
workspace harian tetap berjalan. Keputusan owner: Quote/Order/Products
dipertahankan & dikembangkan (core untuk dijual), arsitektur diarahkan
multi-tenant; finance owner = Rohmad.

## Features Added

| Fitur | PRD | Bukti |
|---|---|---|
| **Capacity & Workload Engine** | §15.3 | `lib/capacity.ts` (weight 25/15/10/10, cap 120%, utilization, who's-on-today), `pages/CapacityPage.tsx`, `components/capacity/UtilizationBar.tsx` |
| Overload warning saat assign project | §15.3 | `ProjectFormModal` — tipe project + peringatan >120% per member |
| **Invoice generate + termin + IDR/USD** | §15.4 | `lib/currency.ts` (IDR/USD + FX), `components/finance/InvoiceFormModal.tsx`, `stores/financeDataStore.ts` |
| **Revenue recognition (mark paid)** | §15.4 | `financeDataStore.markPaid` → Payment + roll-up IDR |
| Overdue >3d reminder (UI) | §15.4 | InvoicesPage banner + reminder action |
| **Executive Dashboard 4-pilar** | §15.5/§20 | `pages/ExecutiveDashboardPage.tsx` |
| **Alarms engine** (runway/concentration/AR/overload/at-risk) | §15.5/§18 | `lib/alarms.ts`, `components/dashboard/AlarmList.tsx` (drill-down) |
| Grounded company financials | §3/§40 | `lib/company.ts` |

## Features Updated

- `Invoice`/`Payment` types → tambah `currency`, `termin` (backward compatible; fixtures di-backfill `USD`).
- `WorkProject` → tambah `type` (capacity weight); fixtures + `NewProjectInput` + `ProjectFormModal`.
- `useInvoices/usePayments` → baca dari `financeDataStore` (writable, persist).
- `LineItemsTable` → currency-aware (`currency?` prop).
- Navigation → grup "Dashboards" (Executive PM-only + Sales overview), "Manage" + Capacity.
- PaymentsPage/InvoicesPage → format currency per-invoice.

## Features Reused (tanpa duplikasi)

Design system (`components/ui`), `MetricCard`, `StatusBadge`, `DataTable`,
`Modal`, RHF+zod (ProjectForm/Invoice/Task), `odamaDataStore` pattern,
`services/client.ts` seam, app shell + guard + role gating.

## Features Deferred (next iterations)

P1 Role model penuh §22 · P3 Project Lifecycle 7-stage · P4 Lead Inbox+SLA+channel ·
P6 Approval/DOA lintas tipe · P8 lifecycle nav + quick-create. Phase 2-3: Client
Portal, KPI/OKR/360, ATS, Knowledge, AI, multi-entity.

## Database Changes
Tidak ada (frontend). Perubahan tipe (`currency`, `termin`, project `type`)
mendahului schema backend §25; persist sementara di localStorage.

## API Changes
Tidak ada endpoint baru (deferred). Service seam tetap `/v1/...`; writable store
akan diarahkan ke API saat backend siap (zero UI refactor).

## Frontend Changes
+9 file baru (`lib/capacity.ts`, `lib/currency.ts`, `lib/company.ts`,
`lib/alarms.ts`, `pages/CapacityPage.tsx`, `pages/ExecutiveDashboardPage.tsx`,
`components/capacity/UtilizationBar.tsx`, `components/finance/InvoiceFormModal.tsx`,
`components/dashboard/AlarmList.tsx`, `stores/financeDataStore.ts`).
~10 file diubah (types, fixtures, hooks, nav, router, ProjectFormModal,
LineItemsTable, InvoicesPage, PaymentsPage).

## Backend Changes
Tidak ada (sesi terpisah).

## Risks
- **Cross-currency roll-up** memakai FX statis (Rp17.378). Cukup untuk MVP;
  butuh rate dinamis saat backend.
- **Capacity demo data**: m_4 sengaja overload (>120%) — angka mock, bukan real.
- **Persist localStorage**: data bisa basi lintas hari (tanggal fixtures relatif).
  `resetDemo()` tersedia (belum ada tombol).
- **Role gating** masih UI-level (Executive/Capacity = `pm`); enforcement nyata
  butuh P1 + backend RBAC.
- **Alarm thresholds** statis di `lib/alarms.ts` (PRD minta configurable — UI config menyusul).

## Recommendations
1. Lanjut **P1 (role model §22)** agar Executive/finance gating benar (Founder/COO/Finance, bukan pm).
2. **P4 Lead Inbox + channel** untuk membuat concentration alarm berbasis data nyata (kini dari konstanta §40).
3. **P3 Project Lifecycle 7-stage** → sumber at-risk yang lebih kaya untuk alarm & exec dashboard.
4. Jawab Open Questions §39 #2 (build vs configure) sebelum memperdalam native modules.
