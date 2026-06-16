# Altab — Backend Handoff Contract

**Tanggal:** 2026-06-14 · **Untuk:** Agent Backend · **Dari:** Frontend (`frontend-react/`)
**Tujuan:** kontrak yang jelas agar backend dibangun **tanpa bentrok** dengan frontend.

> **Prinsip:** Frontend sudah lengkap sebagai **clickable prototype** (mock +
> localStorage). Backend hanya perlu **menyediakan API yang cocok dengan kontrak
> di bawah**. Frontend TIDAK menulis kode backend & TIDAK mengikat keputusan
> infrastruktur — kamu bebas memilih NestJS/Express/dll, Postgres, dll (PRD3 §27).

---

## 1. Titik integrasi tunggal (the seam)

Semua data mock mengalir lewat **`src/services/client.ts`**:

```ts
const USE_MOCKS = import.meta.env.VITE_USE_MOCKS !== "false";
export async function mockResource<T>(path, mock): Promise<T> {
  if (USE_MOCKS) return delay(mock);   // fixtures
  return request<T>(path);             // real fetch(BASE_URL + path)
}
```

**Untuk go-live:** set `.env.local` →
```
VITE_API_BASE_URL=https://api.altab.app
VITE_USE_MOCKS=false
```
Lalu `request()` (real `fetch`) menggantikan mock. **Auth header** (Bearer JWT)
perlu ditambahkan di `request()` saat auth siap.

> ⚠️ **Penting (lihat §4):** beberapa data sudah pindah ke **writable Zustand
> store** yang memutasi localStorage langsung (bukan lewat `client.ts`). Saat
> backend siap, **action store diarahkan ke API**. Ini pekerjaan terdefinisi,
> bukan bentrok.

## 2. Data contract (DTO) = TypeScript types

Sumber kebenaran bentuk data ada di `src/types/`. Backend sebaiknya **match
nama field** ini (atau sediakan mapping). Entitas inti:

| Entitas | File | Catatan |
|---|---|---|
| `Contact`, `Company`, `Product`, `Deal`, `Quote`, `Order`, `Invoice`, `Payment`, `Activity`, `User`, `Pipeline`, `Stage`, `LineItem` | `types/index.ts` | Altab CRM / Quote-to-Cash. `Invoice.currency: "IDR"|"USD"`, `termin`, `customerName?` |
| `WorkMember`(+`WorkRole`), `WorkProject`(+`ProjectStage`,`Milestone`,`Deliverable`), `WorkTask`, `CheckIn`, `LeaveRequest`, `WorkNotification` | `types/odama.ts` | Workspace / delivery (PRD2/3) |
| `Lead`(+`LeadChannel`,`LeadStatus`) | `types/leads.ts` | Sales pipeline (PRD3) |
| `ApprovalRequest`(+`ApprovalType`,`AuditEntry`) | `types/approvals.ts` | DOA |
| `OKR`,`KeyResult`,`KPIResult` | `types/performance.ts` | |
| `SOPDoc` | `types/knowledge.ts` | |
| `OnboardingJourney`,`OnboardingTask` | `types/onboarding.ts` | |
| `Proposal` | `types/proposals.ts` | |
| `Candidate` | `types/recruitment.ts` | ATS |
| `Freelancer` | `types/freelancers.ts` | |

Semua relasi = **typed foreign keys** (mis. `contact.companyId`, `deal.contactId`,
`invoice.orderId`, `task.projectId`, `deal.leadId`).

**Pipeline = satu alur, dua tahap dengan stage TERPISAH (graduation model):**
`Lead` dan `Deal` = satu pipeline berkelanjutan di FE (surface `/pipeline`, tab
Leads|Deals).
- **Lead = penyaringan:** `status ∈ {new, contacted, qualified, disqualified}`.
  Lead **tidak punya "won"**. `disqualified` butuh alasan (`lostReason`).
- **Handoff di `qualified`:** `Lead.status = qualified` ⇒ **buat `Deal` baru**
  (`deal.leadId`, mulai `stageId = s_proposal`).
- **Deal = penutupan:** stage `s_proposal → s_negotiation → s_won → s_lost`.
  `Deal.stageId = s_won` (Closed Won) ⇒ jadi client ⇒ **spawn Project + draft DP
  invoice** (sekali jalan; satu-satunya trigger downstream).

## 3. Endpoint yang perlu dibuat (`/v1/...`)

Path ini sudah dipakai di `services/*Service.ts` (mock) — jadikan **REST routes**:

```
# CRM (PRD1)
GET/POST/PATCH/DELETE  /v1/contacts            (+ /:id)
GET/POST/PATCH/DELETE  /v1/companies           (+ /:id)
GET/POST/PATCH/DELETE  /v1/products            (+ /:id)
GET/POST/PATCH         /v1/deals               (+ /:id, stage change; POST = graduate dari lead, set leadId; Closed Won → spawn project+invoice)
GET                    /v1/pipelines
GET                    /v1/activities

# Quote-to-Cash (PRD1)
GET/POST               /v1/quotes
GET/POST               /v1/orders
GET/POST/PATCH         /v1/invoices            (generate, mark-paid)
GET/POST               /v1/payments

# Workspace / Delivery (PRD2/3)
GET/POST/PATCH/DELETE  /v1/work/tasks          (status, notes, history)
GET/POST/PATCH/DELETE  /v1/work/projects       (stage, milestones, sign-off)
GET/POST               /v1/work/checkins
GET/POST/PATCH         /v1/work/leave
GET                    /v1/work/members
GET                    /v1/work/notifications

# Sales (PRD3)
GET/POST/PATCH/DELETE  /v1/leads               (status new|contacted|qualified|disqualified; Qualified → create Deal w/ leadId)
GET/POST/PATCH/DELETE  /v1/proposals

# People / Ops (PRD3)
GET/POST/PATCH         /v1/approvals           (DOA decide + audit)
GET/PATCH              /v1/okrs
GET                    /v1/kpis
GET/PATCH              /v1/onboarding
GET/POST/PATCH/DELETE  /v1/candidates          (ATS stage)
GET                    /v1/freelancers
GET                    /v1/sops

# Cross-cutting
POST                   /v1/auth/login          (email+password → JWT)  ← belum di FE
GET                    /v1/dashboard/exec      (atau agregasi FE)
```

**Domain events (untuk automation, PRD3 §18/§26):** `lead.qualified`, `deal.won`,
`milestone.completed`, `invoice.paid`, `capacity.exceeded`, `task.blocked`,
`task.overdue`. FE saat ini menjalankan dua automasi di client:
`lead.qualified → buat Deal` (`leadsDataStore` → `dealsDataStore.addDealFromLead`)
dan `deal.won (Closed Won) → spawn Project + draft DP invoice` (`dealsDataStore`).
Pindahkan keduanya ke backend event handler (spawn final hanya di `deal.won`).

## 4. Store → Endpoint mapping (yang perlu di-rewire saat backend siap)

Writable store yang **kini memutasi localStorage** (kunci `altab.*.data`):

| Store | localStorage key | Endpoint target |
|---|---|---|
| `crmDataStore` | `altab.crm.data` | `/v1/contacts,companies,products` |
| `dealsDataStore` | `altab.deals.data` | `/v1/deals` |
| `financeDataStore` | `altab.finance.data` | `/v1/invoices,payments` |
| `odamaDataStore` | `altab.odama.data` | `/v1/work/tasks,projects,checkins,leave` |
| `leadsDataStore` | `altab.leads.data` | `/v1/leads` |
| `approvalsDataStore` | `altab.approvals.data` | `/v1/approvals` |
| `performanceDataStore` | `altab.performance.data` | `/v1/okrs` |
| `onboardingDataStore` | `altab.onboarding.data` | `/v1/onboarding` |
| `proposalsDataStore` | `altab.proposals.data` | `/v1/proposals` |
| `recruitmentDataStore` | `altab.recruitment.data` | `/v1/candidates` |
| `workspaceStore` (session) | `altab.memberId`, `altab.authed` | `/v1/auth/*` |

**Pola rewire (bukan rebuild):** action seperti `addContact()` yang sekarang
`set(local)` → diubah jadi `await POST /v1/contacts` lalu refetch/update. UI &
komponen **tidak berubah**.

## 5. RBAC contract (PRD3 §22)

Model role + matrix permission **sudah dikodekan** di `src/lib/permissions.ts`:
- Roles: `founder, coo, vp, lead_pm, pm, cd, ad, designer, developer, hr, finance, sales, client`.
- Module: `exec, sales, projects, capacity, finance, payroll, people, knowledge, manage, workspace, admin`.
- `access(role, module) → none|view|edit|full`.

**Backend harus enforce ini server-side** (FE gating = UX saja, bukan keamanan).
Tambahan: row-level security utk finance/HR/gaji (PRD3 §28); `client` hanya akses
data proyeknya sendiri.

## 6. Auth contract

- FE sekarang: mock login (pilih akun, password tidak divalidasi), session di
  localStorage. **Backend sediakan:** OAuth2/OIDC (Google SSO, PRD3 §26) atau
  email+password → JWT; FE `services/client.ts request()` menambah `Authorization:
  Bearer`. `workspaceStore.signIn` diarahkan ke `/v1/auth/login`.

## 7. Currency & money

- FX statis di FE: `lib/currency.ts` `USD_TO_IDR = 17378`. Backend sebaiknya
  sediakan rate dinamis + `toIDR` roll-up server-side untuk angka authoritative
  (PRD3 §15.4: cashbook GSheet tetap sumber kebenaran di MVP).

## 8. Integrasi eksternal (PRD3 §17, §30) — backend
HubSpot (lead/deal sync), GSheet (cashbook 2-arah hati-hati), Discord/Slack
(notif outbound), Google Calendar (leave/meeting), payment (Stripe/Xendit/
Midtrans), e-sign (proposal/quote). FE sudah menyiapkan field statusnya.

**Finance module (FE baru, Fase 6 — `/finance/cashbook`, `/finance/margins`):**
- **Cashbook** = `cashbookDataStore` (mock) → ganti dgn **GSheet/DB** sumber
  kebenaran. Model: `CashEntry{date,description,account,direction:in|out,amount}`
  per 7 akun (lihat `lib/cashbook.ts CASH_ACCOUNTS`) + opening balance; saldo
  berjalan dihitung FE. Backend: persist + **auto-import invoice `paid` → entry
  pemasukan**, e-Faktur code.
- **Real Margins** pivot pakai `fixtures/cashbook.ts projectMargins` (mock) →
  hitung server dari timesheet (cost) vs order/invoice (revenue) per project.

**Appointments (FE baru — `/appointments`, dari `PRD-altab-appointments-payroll.md` §A):**
- FE = `appointmentsDataStore` (types + bookings, status pipeline). Backend:
  **slot engine** (availability − bookings − buffers − leave), **public booking
  page** `/(book)/:tenant/:type` (no-auth), reminder email/WA, paid type → invoice
  + payment link, calendar sync (Google/Outlook). Events: `appointment.booked/
  canceled/completed/no_show`.

**Payroll (FE baru — `/payroll`, §B):**
- FE = `payrollDataStore` (employees + runs + payslips + disbursement) dengan calc
  **PPh21/BPJS SIMPLIFIED placeholder** di `lib/payroll.ts` (`computePayslip`).
  Backend WAJIB ganti dengan **rate table editable** (PPh21 TER PMK 168/2023, BPJS
  tiers/ceilings, OT PP 35/2021 — semua ⚠ verify). **Disbursement** sudah
  format **BCA/`payroleg.json`** (kolom No/Transaction ID/Transfer Type/Credited
  Account/Receiver Name/Amount/NIP/Remark; mix GAJI/FREELANCE, NIP "-") + export
  CSV client-side → backend: XLSX + Xendit bulk disbursement. Sisa backend:
  payslip PDF, journal push Xero/QBO, statutory reports (1721-A1/BPJS/THR),
  attendance→payroll feed (pakai check-in/leave/overtime yang sudah ada).
  Events: `payroll.calculated/approved`, `payslip.published/paid`, `disbursement.exported`.

**Team Chat (FE baru — `/chat`, dari `PRD-altab-content-chat.md` §E):**
- FE = `chatDataStore` (channels + DMs + messages + reactions, persist localStorage).
  Backend: **WebSocket** realtime feed/typing/presence (base §10), threads, huddles,
  global search, drafts/scheduled-send, file uploads. **Record-native wedge**:
  channel↔deal/project link, `/share` record preview, `@mention` record, **system
  bot** posts domain events (`deal.won`/`invoice.paid`/`appointment.booked`/
  `payroll.approved`) ke channel. **Standup⇄check-in**: post `#daily-standup`
  (kind=standup) harus menulis attendance/availability (v1.1 §B4.2). Channel CRUD
  sudah ada di FE Settings (founder).
- Events: `message.sent`, `channel.created`, `huddle.started`.

**Web Analytics (FE baru — `/web-analytics`):** `analyticsDataStore` = entry manual
visits/unique per bulan (mock). Backend: **integrasi Google Analytics** (GA4 Data
API) untuk traffic real → feed Owner Dashboard (Website Visits, Unique Users).

**Client Success / Retention (FE baru — `/client-success`):** `clientSuccessDataStore`
per-client (firstEngaged, lastRenewal, renewalStatus, reviewScore 1–5, lifetime
revenue). Backend: hitung otomatis dari order/invoice history + renewal events +
client review submissions (bukan input manual). Feeds Owner Dashboard:
Retention/Reactivated/Retained/Review/CLV/CAC.

**Owner Dashboard (`/executive`) — semua metrik dihitung di FE dari store mock.**
Backend: ganti sumber dengan query agregat server (GA untuk traffic; order/invoice
untuk revenue/CLV; payroll untuk CAC; capacity untuk utilization).

**Content Scheduling (FE baru — `/content`, §D):**
- FE = `contentDataStore` (items + status + approval gate). Backend: asset
  versioning (object storage), **workload heatmap/WIP limit**, link ke Project/
  Campaign (+ spawn task), **publish-back metrics** (URL + per-channel views/likes),
  recurring series, CSV/XLSX export, AI assist. Taxonomy (category/type) →
  tenant-managed dropdowns. Events: `content.created/approved/published`.

## 9. Yang TIDAK perlu dikhawatirkan bentrok
- FE tidak punya migrasi DB, skema, atau kode server — nol overlap.
- Konsolidasi duplikasi (jika dilakukan di FE) **mengurangi** entitas → skema lebih sederhana.
- `mockResource` + `/v1` paths + `types/` = kontrak; ikuti itu, integrasi mulus.

---

**Ringkas untuk Agent Backend:** bangun REST API sesuai §3 dengan bentuk data §2,
enforce RBAC §5, sediakan auth §6 & events §3. Lalu FE tinggal flip
`VITE_USE_MOCKS=false` + rewire store actions (§4) ke endpoint. Tidak ada
pekerjaan FE yang harus dibatalkan.
