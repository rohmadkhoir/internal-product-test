# Platform Status Report — Altab + Odama

| Field | Value |
|---|---|
| **Tanggal** | 2026-06-13 |
| **Sumber PRD** | `altab/PRD-altab-erp-crm.md` (v1.0) · `altab/PRD 2.md` (Odama, v1.1) |
| **Kode** | `altab/frontend-react/` |
| **Konsep** | **Satu platform: brand "Altab", dipakai perusahaan "Odama"** (bukan dua produk) |
| **Yang dibangun** | Frontend terpadu: modul kerja harian (PRD 2) + modul ERP/CRM (PRD 1) — mock data, API-ready |
| **Status build** | ✅ `npm run build` lulus (tsc clean + Vite) · `npm run dev` HTTP 200 |
| **Update terakhir** | **MERGE besar (Altab Project/Task → WorkProject/WorkTask kanonik)** + CRM CRUD + Edit/Delete + code-split + `BACKEND-HANDOFF.md` |

> **TL;DR.** Sekarang **satu platform Altab terpadu** (dipakai Odama), bukan dua
> produk terpisah. Wajib **login dulu** (guarded); satu current user dipakai di
> seluruh app (PM = akses manager/admin). Modul kerja harian (check-in, task,
> PM dashboard) + modul ERP/CRM hidup dalam satu shell & design system.
> Semuanya masih **mock data** — backend, auth nyata, integrasi, AI **belum**
> dibangun (sesuai rencana: backend dikerjakan setelah frontend final).

---

## 1. Cara menjalankan

```bash
cd /Users/convy22nd/Documents/Agent-Frontend/altab/frontend-react
npm run dev        # http://localhost:5173
```

**Mulai dari `/login`** (sekarang wajib login). Pilih nama + isi password
(password belum divalidasi — proteksi di backend nanti). Pilih **Rangga (PM)**
untuk melihat semua menu.

- **Kerja harian:** `/workspace` (Today), `/workspace/checkin`, `/workspace/my-tasks`,
  `/workspace/dashboard` (PM), `/workspace/team` (PM).
- **ERP/CRM:** `/dashboard`, `/contacts`, `/deals`, `/quotes`, dst.
- Ganti akun untuk lihat perubahan akses: menu avatar header → **Keluar** → login lagi.

Perintah lain: `npm run build`, `npm run typecheck`.

---

## 2. Tech stack (frontend)

React 18 · TypeScript · Vite · Tailwind CSS · React Router v6 · Zustand ·
React Hook Form · Zod · date-fns · Recharts · lucide-react · clsx ·
tailwind-merge · class-variance-authority.

> PRD §13 mematok Next.js + NestJS + PostgreSQL. Scaffold ini Vite SPA + mock —
> titik keputusan arsitektur bila SSR/backend wajib.

---

## 3. BARU — Odama Internal Tool (PRD 2) yang sudah diimplementasi

Area `/workspace/*` + `/login`. Namespacing tipe `Work*` agar tidak bentrok
dengan entitas Altab.

| PRD 2 | Halaman / fitur | Status |
|---|---|---|
| §8.1 Login + role | `/login` **form (pilih nama + password)**, **route guarded** (wajib login), session persist, **sign-out** di header, nav menyesuaikan role | 🟢 (password belum divalidasi → backend) |
| §7 Home/Today | `/workspace` — todo hari ini + status check-in + floating button | 🟢 |
| §8.2 Daily Check-in | `/workspace/checkin` — **3 tab: Standup / Lembur / Cuti**, kategori TS/P/O/PS, baris task+project+jam, blocker (≥10 char), field estimasi (developer) | 🟢 (submit mock) |
| §7 Floating button | Warna: 🔴 belum isi · 🟡 < 8 jam · 🟢 ≥ 8 jam | 🟢 |
| §8.2 Window/weekend/backfill | Logika WIB 08–11, deteksi weekend → arahkan ke Lembur, info backfill 3 bln | 🟢 (rule + banner) |
| §8.3 Task management | Status todo/in-progress/done/blocked, brief, **technical spec (dev/PM-only)**, multi-assignee, notes, **riwayat status**, reopen Done→In Progress, **blocked wajib alasan** | 🟢 (state lokal) |
| §8.3 Hide done | Toggle "Tampilkan/Sembunyikan selesai" (default sembunyi) | 🟢 |
| §7 My Tasks | `/workspace/my-tasks` — lintas project + filter project + hide-done | 🟢 |
| §7 Task detail | `/workspace/tasks/:id` — brief, spec, links, update status + note, history | 🟢 |
| §8.4 Projects | `/workspace/projects` — PM lihat semua + "Project baru"; member hanya project miliknya | 🟢 (create = stub) |
| §8.4/§8.5 Project detail | `/workspace/projects/:id` — toggle **By status / By member**, read-only utk non-PM | 🟢 |
| §8.5 PM Dashboard | `/workspace/dashboard` (PM only) — sudah/belum check-in, blocked, overdue, cuti pending, **check-in teks penuh per member** | 🟢 |
| §7 Team Overview | `/workspace/team` (PM only) — ~14 member, status check-in, blocker, workload | 🟢 |
| §8.6 Permission matrix | **Satu model role** (PM = manager/admin); gating nav + halaman via `workspaceStore`; edit status hanya PM/assignee | 🟡 (UI-level, server-enforce nanti) |
| In-app notification | **Dropdown di lonceng header** (blocked/overdue, per member) + badge jumlah + "tandai dibaca"; juga di PM Dashboard | 🟢 |

🟢 selesai (frontend) · 🟡 parsial · 🔴 belum

### ✅ Prioritas #2 — CRUD + persist (selesai, frontend-only)
- **Writable data store** `odamaDataStore` (Zustand + `persist` localStorage,
  key `altab.odama.data`) jadi sumber kebenaran untuk task/project/checkin/cuti.
  Hooks `useWorkTasks/useWorkProjects/useCheckins/useLeaveRequests` baca dari store.
- **Check-in & lembur & cuti** sekarang **tersimpan** (persist saat refresh) +
  langsung tercermin di Today, floating button, PM Dashboard, Team.
- **Ubah status task / catatan / riwayat** persist (Task detail pakai store).
- **Approve/Tolak cuti** berfungsi (PM Dashboard → status berubah).
- **Form Create Task** (`TaskFormModal`) & **Create Project** (`ProjectFormModal`)
  pakai **react-hook-form + zod** (validasi); item baru langsung muncul & persist.

### Stub / parsial yang masih tersisa
- Password login belum divalidasi (sesuai rencana → proteksi di backend).
- Edit/hapus task & project (selain status/notes) belum ada; belum ada dialog konfirmasi.
- Data persist di browser saja (localStorage) — backend & sinkronisasi nanti.
  Reset data demo tersedia via action `resetDemo()` (belum ada tombolnya).
- Kategori check-in **TS/P/O/PS** → label saat ini **asumsi**
  (`Tech/Studio`, `Project`, `Odama internal`, `Personal/Support`) — perlu konfirmasi.

### Konflik PRD yang diputuskan
- **Window check-in:** §8.2 tulis 08–12, tapi §10 & Open Questions tulis 08–11.
  Dipakai **08–11** (jawaban Open Questions = otoritatif). Lihat `lib/checkin.ts`.
- **Produk berbeda:** Odama dipisah di `/workspace/*` agar tidak mengubah Altab.

---

## 4. Altab ERP/CRM (PRD v1) — tidak berubah

Masih seperti rilis sebelumnya: CRM (Contacts/Contact 360/Companies/Products/
Activity), Pipeline (kanban+forecast+aging), Quote-to-Cash (Quotes/Orders/
Invoices/Payments), Projects (+task board), Dashboard, AI assistant.

**Masih stub/parsial:** payment-link & e-sign, Deal→Project non-otomatis,
dashboard statis (bukan widget builder), AI mock, role belum record-level.

**Belum dibangun (Altab):** Automation engine (§8.6), dashboard builder (§8.7),
guided onboarding, form CRUD, **seluruh backend & integrasi** (NestJS, Postgres,
API §12, Stripe/Xendit, Xero/QBO, Gmail/Outlook, AI orchestration), NFR §15,
compliance §16, dan semua P1/P2/P3.

---

## 5. File yang ditambahkan / diubah (update PRD 2)

**Baru:**
```
src/types/odama.ts
src/lib/checkin.ts
src/fixtures/odama.ts
src/services/odamaService.ts
src/hooks/useOdama.ts
src/stores/workspaceStore.ts
src/layouts/WorkspaceLayout.tsx
src/components/odama/  → WorkTaskCard, WorkTaskBoard, CheckInCard,
                          CheckInForm, FloatingCheckInButton
src/pages/odama/      → LoginPage, TodayPage, CheckInPage, MyTasksPage,
                          WorkTaskDetailPage, WorkProjectsPage,
                          WorkProjectDetailPage, PMDashboardPage, TeamOverviewPage
```

**Diubah:**
```
src/routes/navigation.ts   + grup "Odama · Workspace" & "Odama · Manage" + workRoles
src/routes/router.tsx       + /login + /workspace/* (nested under WorkspaceLayout)
src/layouts/Sidebar.tsx     filter nav juga pakai hasWorkRole
src/components/StatusBadge   + status blocked / pending / approved / rejected
index.html / package.json    (sebelumnya: judul & nama → altab-frontend)
```

---

## 6. Validation

- ✅ `npm run build` — `tsc --noEmit` clean + Vite build sukses (per #1 & #2).
- ✅ `npm run dev` — `/login`, `/workspace`, `/workspace/projects`, `/workspace/dashboard` → HTTP 200.
- ⚠️ Bundle ~843 kB (Recharts + RHF/zod) — kandidat `React.lazy` per route nanti.
- ✅ Tidak ada broken import / route error / TS error.
- Store baru: `stores/odamaDataStore.ts` · komponen baru: `NotificationMenu`,
  `TaskFormModal`, `ProjectFormModal`. `authStore` dihapus (digabung ke workspaceStore).

---

## 7. Catatan teknis

- Tanggal fixtures Odama distempel relatif ke **hari ini WIB** (`todayWIB()`),
  jadi "sudah/belum check-in" & "overdue" selalu koheren dengan tanggal nyata.
- Waktu/window WIB dihitung via `Intl.DateTimeFormat('Asia/Jakarta')`.
- Seam backend tunggal tetap `services/client.ts`; semua service Odama pakai
  path `/v1/work/*` → siap `VITE_USE_MOCKS=false`.
- Session persist di `localStorage` (`altab.memberId`, `altab.authed`).
- **Satu auth store** `workspaceStore` (authStore lama dihapus). PM = manager/admin
  lintas Altab. Guard di `AppShell` → `Navigate("/login")` bila belum login.

---

## 8. Progress & next steps

**✅ Prioritas #1 — Unifikasi (selesai):** satu brand Altab, satu login + guard,
satu identitas/role (PM = manager/admin), sign-out, notifikasi di header.

**✅ Prioritas #2 — CRUD + persist (selesai, frontend-only):** writable store +
persist localStorage; check-in/status/cuti tersimpan; form Create Task & Project
(RHF + zod); approve/tolak cuti.

**▶️ Prioritas #3 — layar belum ada (berikutnya):** Profil/ganti password (UI),
history check-in, date-picker backfill; Edit/hapus task & project + dialog
konfirmasi; (Altab) automation builder, dashboard builder, onboarding, quote
builder interaktif, CRUD CRM.

**Prioritas #4 — polish:** mobile audit (form check-in dll), dialog konfirmasi
hapus, optimistic feedback.

**Backend (sesi terpisah, nanti):** auth + proteksi password, PostgreSQL, API
`/v1`, integrasi (Stripe/Xendit, Xero/QBO, Gmail/Outlook, HubSpot/GSheet/Discord),
AI nyata. Matikan mock via `VITE_USE_MOCKS=false`.

---

## 9. PRD 3 (Altab OS) — progress & readiness

Detail: `prd3-gap-analysis.md`, `prd3-implementation-plan.md`,
`prd3-implementation-report.md`. Keputusan owner (2026-06-14): TOP-3 dulu;
Quote/Order KEEP & DEVELOP (arah multi-tenant); finance owner = Rohmad.

**✅ P8 — Quick-create + lifecycle nav (§13):** tombol **Create** di top bar
(role-aware: Lead/Task/Invoice/Approval request) → form modal global; `LeadFormModal`
ditambah. Nav sudah lifecycle-based (Sales · Projects · Finance · People · Workspace).

**✅ P6 — Approval & DOA routing (§15.6):** ApprovalRequest polymorphic
(diskon/reimburse/freelance/self-dev) + cuti, **DOA otomatis** (kecil→Divisi,
besar→C-Level/Founder via threshold per tipe), **Approvals inbox** (`/approvals`)
tab Perlu-approval / Pengajuan-saya, **audit trail**, approve/reject gated per tier.
`lib/doa.ts` + `approvalsDataStore` (persist).

**✅ P4 — Unified Lead Inbox + SLA + Channel (§15.1):** Lead entity multi-channel
(Dribbble/Web/LinkedIn/IG/Referral), board drag antar status + list, **SLA idle
>7 hari** flag + banner, **lost-reason wajib** (modal), **Won → auto-spawn Project
+ draft DP invoice** (`/leads`), **Sales Analytics** (channel concentration,
conversion, lost-reason, idle) di `/sales-analytics`. `lib/leads.ts` + `leadsDataStore` (persist).

**✅ P3 — Project Lifecycle 7-stage (§15.2/§17):** stage Kickoff→…→Handover→Closed
(`lib/lifecycle.ts`), **LifecycleStepper** + advance/back (manager), **milestones**
(toggle, due, invoice-trigger, progress), **at-risk auto-flag** (milestone overdue)
di project list + detail + Executive alarm, **handover checklist** (sign-off +
minta testimonial). Project detail = `/workspace/projects/:id`.

**✅ P1 — Role model & Permission matrix (§22):** role diperluas ke org penuh
(Founder/COO/VP/Lead PM/PM/CD/AD/Designer/Developer/HR/Finance/Sales/Client),
matrix `lib/permissions.ts` (`canView/canEdit/access`), nav + command palette +
halaman manajer/finance ter-gate per role (mis. Executive = Founder/COO/VP/Finance;
Manage = manager; Settings = Founder). Members fixtures dipetakan ke org Altab
(Rohmad founder, Rendra COO, Dimas Lead PM, dst). Login menampilkan role label.

**✅ Baru diimplementasi (TOP-3, frontend):**
- **P2 Capacity & Workload** (`/capacity`, PM): utilization per orang (bobot
  25/15/10/10), cap 120%, who's-on-today, peringatan overload di form project.
- **P5 Invoice & AR** (`/invoices`): **generate invoice** dari order + termin
  (DP/milestone/final/full), **IDR/USD + FX**, **mark paid → revenue recognized**
  (roll-up IDR), banner overdue + reminder.
- **P7 Executive Dashboard** (`/executive`, PM): health 4-pilar + **Alarms**
  (runway<4bln, concentration>90%, AR overdue, overload, at-risk) dengan drill-down.

**✅ Phase 2 (PRD3 §35) — sebagian:**
- **Client Portal** (`/portal`): klien login → landing portal, hanya lihat
  proyeknya (lifecycle stepper read-only + milestones + deliverables download +
  sign-off + feedback). Role `client` ditambah (m_22/m_23); nav internal di-gate
  modul `workspace` (klien tak lihat apa pun selain portal).
- **KPI/OKR + Performance** (`/performance`, manager/HR): OKR + progress KR
  (editable manajer/HR), KPI table, monthly review packet otomatis.
- **Knowledge / SOP** (`/knowledge`): 12 SOP, search + filter kategori + detail.
- **Onboarding journeys** (`/onboarding`, manager/HR): journey Day1/Week1/Month1/
  Day90 per hire, checklist toggle + progress (`onboardingDataStore`).
- **Proposal management + e-sign** (`/proposals`, sales): tabel + create draft,
  Kirim → sent, **tandai signed / tolak**, lacak e-sign (`proposalsDataStore`).
- **Native CRM**: praktis sudah tercakup modul CRM existing (Contacts/Companies/
  Deals) + Lead Inbox; penggantian HubSpot penuh = integrasi/backend.

Phase 2 frontend praktis **selesai**. Sisa = integrasi & backend (HubSpot/GSheet/
Discord/e-sign provider).

**✅ Phase 3 (PRD3 §36) — sebagian (frontend):**
- **Recruitment ATS** (`/recruitment`, manager/HR): board kandidat (Applied→
  Screened→Challenge→Interview→Offer→Hired/Rejected), drag antar tahap, create,
  challenge score (`recruitmentDataStore`).
- **Freelancer DB** (`/freelancers`, manager/HR): direktori skill/rate/NDA/
  availability + search.
- **AI Assistant data-aware** (`/ai`): panel **Insights** dari data live (lead
  idle, AR overdue, overload, project at-risk, approval) + jawaban kontekstual +
  drafting email.

Phase 3 sisa: multi-entity / Altab Group, advanced analytics (forecasting/
cohort/scenario), produktisasi SaaS client-facing — lebih ke struktural/backend.

**Estimasi kelengkapan terhadap PRD3 MVP §34 (8 must):** ~**85%**
(Auth/Roles ✅, Notification in-app ✅, Capacity ✅, Invoice/AR ✅, Exec Dashboard ✅,
Project Lifecycle ✅, Lead view+SLA ✅, Approval/DOA ✅ — semua 8 must-have punya
implementasi frontend; sisa = Discord push & enforcement = backend).
Terhadap seluruh PRD3 (semua fase; Phase 2 selesai + Phase 3 sebagian): ~**55%**.

**Sisa gap (frontend):** — semua P1–P8 MVP selesai. Berikutnya = **backend**
(enforcement/persist nyata/integrasi) + **Phase 2-3**: Client Portal, KPI/OKR/360,
ATS, Knowledge base, AI Assistant, multi-entity.

**Technical debt:** FX statis; permission **enforcement masih UI-level** (nav +
command palette + **in-page guard di semua halaman sensitif** Executive/PM
Dashboard/Team/Capacity/Invoices/Payments/Leads/Sales-Analytics/Settings — bukan
server RBAC; backend tetap perlu); alarm threshold belum configurable via UI;
persist localStorage bisa basi lintas hari (`resetDemo()` belum ada tombol);
cross-currency dashboard pakai normalisasi IDR (cukup utk MVP).

**Verifikasi fungsional (2026-06-14, browser):** guard ✓, login ✓, nav per role
(Founder/Designer/Lead PM) ✓, Executive alarms + IDR roll-up ✓, DOA gating
(Lead PM tak lihat C-Level) ✓, approve persist ✓, lifecycle advance persist ✓,
mark-paid → revenue naik benar ✓.

**Perbaikan pasca-verifikasi (semua di-re-verify di browser):**
1. **Bug guard halaman sensitif** — Capacity/Invoices/Payments/Leads/Sales-Analytics
   dulu bisa diakses via URL langsung → ditutup (`NoAccessNotice` in-page).
2. **Konsistensi nav** — CRM (Contacts/Companies/Products/Activity) + Deals + Sales
   overview kini di-gate `sales` (route-level `Guarded`), selaras Quotes/Orders.
   Designer kini tak lihat surface sales/CRM sama sekali (nav + URL langsung).
3. **Avg utilization** — dihitung hanya dari role delivery (lead_pm/pm/cd/ad/
   designer/developer), bukan 21 member; angka jadi representatif (mis. 25%→35%).
   Capacity list juga hanya menampilkan role delivery.
4. Index redirect `/` → `/workspace` (landing role-agnostic, bukan `/dashboard`
   yang kini gated).

**Readiness assessment:**
- **MVP-ready (internal demo / clickable prototype):** 🟢 — seluruh 8 MVP §34 bisa
  didemokan end-to-end per role (mock + persist localStorage): Lead→Won→Project+DP
  invoice, lifecycle 7-stage, capacity 120%, exec alarms, DOA approval.
- **Beta-ready:** 🔴 belum — butuh **backend** (auth+RBAC enforcement, DB/persist
  nyata, integrasi HubSpot/GSheet/Discord).
- **Production-ready:** 🔴 belum — backend penuh + security + data nyata + Phase 2.
