# Altab Frontend — Pre-QA Audit

**Tanggal:** 2026-06-14 · **Auditor:** Frontend Agent (mode: brutal/objektif) ·
**Basis:** PRD1/PRD2/PRD3 + platform-status + codebase (`frontend-react/`).
**Tujuan:** temukan semua masalah sebelum QA manual & UAT.

> **Disclaimer kejujuran:** platform ini **clickable prototype frontend** (mock +
> localStorage). Banyak alur "berfungsi" hanya di sisi browser. Audit ini sengaja
> keras: fitur dianggap COMPLETE hanya jika UI + interaksi + state + flow + sesuai
> PRD. Selebihnya = PARTIAL / UI-ONLY / BROKEN / DUPLICATE.

---

## 1. Executive Summary

Platform tumbuh dari **3 PRD berbeda yang ditumpuk** (PRD1 Altab ERP/CRM SaaS,
PRD2 Odama internal tool, PRD3 Altab OS). Hasilnya: **fitur kaya & lintas-modul
yang bisa di-demo per role**, tapi dengan **utang arsitektur besar** —
**dua sistem Project, dua sistem Task, dua pipeline sales, tiga dashboard**, dan
banyak entitas pelanggan yang tumpang tindih.

Sisi **PRD3/Odama** (workspace, capacity, lifecycle, lead inbox, invoice IDR/USD,
DOA, exec dashboard, portal, performance, ATS) **paling matang** — mutasi
tersimpan (persist) & terverifikasi. Sisi **PRD1 Altab CRM/Quote-to-Cash**
(Contacts/Companies/Products/Deals/Quotes/Orders) **mayoritas UI-ONLY** — hanya
menampilkan fixtures, tombol "New ..." tidak berfungsi, drag Deals tidak persist.

**Blocker UAT utama:** (1) **tidak ada navigasi mobile** (sidebar desktop-only) —
PRD mewajibkan mobile; (2) **CRUD Altab CRM kosong** (create/edit/delete stub);
(3) enforcement permission masih UI-only (beberapa route bocor via URL langsung);
(4) metrik dashboard sebagian **dummy/hardcoded**.

## 2. Platform Health Score

| Dimensi | Skor | Catatan |
|---|---|---|
| **Platform Health** | **62 / 100** | Build & typecheck hijau; banyak fitur jalan+persist; tapi mobile rusak, CRM UI-only, dummy metrics |
| **Architecture Cleanliness** | **45 / 100** | Duplikasi besar (2 Project, 2 Task, 2 pipeline, 3 dashboard), multiple source of truth, persistensi campur |
| **PRD Compliance** | **63 / 100** | PRD3 MVP §34 ~85%, tapi PRD1 quote-to-cash UI-only; banyak "Partial" |
| **UAT Readiness** | **52 / 100** | **Internal Ready**, **belum UAT Ready** (mobile + CRUD + backend) |

**Kategori kesiapan: 🟡 INTERNAL READY** (bukan UAT Ready). Aman untuk demo
internal terpandu; belum aman untuk QA/PO mengklik bebas (mobile & CRM akan
langsung gagal).

> **Update 2026-06-14 — Critical fixes selesai (C1–C4 + H1/H2):** navigasi mobile,
> dead-button CRM (di-disable "segera"), Deals persist, dummy delta dihapus, label
> "Projects" ganda, route leak `/settings` `/approvals` ditutup. **UAT Readiness
> naik ~52 → ~68** (mendekati UAT Ready). Sisa menuju UAT Ready: lengkapi/sembunyikan
> CRM CRUD penuh, sort/pagination tabel, dialog konfirmasi hapus, konsolidasi duplikasi.
> Lihat `frontend-fix-list.md` (RESOLVED).
>
> **Update 2 — High fixes (H3 + H6):** `ConfirmDialog` + delete-with-confirm
> (Task/Project/Proposal), `DataTable` sort + pagination (Team/Invoices).
> **UAT Readiness ~68 → ~74.** Sisa: Edit entitas, CRM CRUD/sembunyikan,
> konsolidasi duplikasi (butuh keputusan PO).
>
> **Update 3 — CRM CRUD + Edit + Merge:** CRM **create/edit/delete** penuh
> (`crmDataStore`); Edit mode Task/Project; dead code dihapus; code-split.
> **MERGE BESAR:** Altab `Project`/`Task` duplikat **dihapus** → `WorkProject`/
> `WorkTask` kanonik (Pipeline/Dashboard sengaja dipertahankan = role-scoped, lihat
> cleanup doc). `BACKEND-HANDOFF.md` dibuat. **Architecture Cleanliness ~45 → ~65;
> UAT Readiness ~74 → ~80.**
>
> **Update 4 — Medium + a11y (M4/M5/M7/M8):** ESLint **0/0**, code-split, form
> mobile responsif, **a11y pass** (keyboard kanban + modal focus-trap + skip link).
> **UAT Readiness ~80 → ~83.** Sisa: WCAG manual + screen-reader testing; backend.

## 3. Working Features (COMPLETE — UI+interaksi+state+flow+persist)

- **Auth gate + login (mock) + sign-out + session persist** + role-aware landing.
- **Daily Check-in** (3 tab Standup/Lembur/Cuti) — submit & persist.
- **Workspace Task** (board, status, history, notes, reopen, hide-done) — persist.
- **Create Task / Create Project** (RHF+zod) — persist; capacity-warning saat assign.
- **Capacity engine** (utilization, cap 120%, who's-on-today) — delivery-only.
- **Project Lifecycle 7-stage** (advance/back, milestone toggle, at-risk, handover sign-off) — persist.
- **Lead Inbox** (board drag, SLA idle, lost-reason wajib, Won→spawn Project+DP invoice) — persist.
- **Invoice & AR** (generate dari order, IDR/USD, termin, mark-paid→revenue) — persist.
- **Approval & DOA** (routing tier, approve/reject, audit) — persist.
- **Executive Dashboard + Alarms** (4-pilar, drill-down) — live roll-up.
- **Client Portal** (lifecycle read-only, deliverables, sign-off, feedback) — persist.
- **Performance OKR/KPI** (KR progress editable) · **Onboarding** (Day1-90 toggle) · **Recruitment ATS** (board drag) · **Freelancer DB** · **Knowledge/SOP** (search) — semua persist/jalan.
- **AI Assistant data-aware** (insights live + jawaban kontekstual).
- **Permission gating** (nav + route `Guarded` + in-page guard) — sebagian besar.

## 4. Partial Features (ada, belum lengkap)

| Fitur | Kurang |
|---|---|
| **Altab Deals (pipeline)** | Drag **tidak persist** (pakai `useState` lokal, bukan store) — refresh reset. Duplikat dengan Lead Inbox |
| Quote preview | Hanya preview; **tidak bisa create/edit quote** |
| Invoice "Send payment link" / "Reminder" | Tombol tanpa integrasi (mock toast) |
| AI Assistant | Jawaban rule-based mock (bukan LLM); drafting statis |
| Role enforcement | UI-only; sebagian route bocor via URL langsung (lihat §9) |
| Notifikasi | In-app only; tak ada Discord/email (backend); badge "belum check-in" tak ada |
| Dashboard metrics | Sebagian **dummy** (lihat §7) |
| Mobile | **Tidak ada navigasi** (lihat §8) |

## 5. UI-ONLY Features (tampil, tanpa fungsi)

- **Altab CRM create**: "New contact", "New company", "New product", "New deal",
  "New quote", "New order" → **tombol tanpa handler** (tidak membuka form).
- **Settings**: "Save changes" → tanpa handler; tab Team/Billing = placeholder.
- **Payment link / e-sign quote** (Altab) → stub.
- **Edit/Delete** di hampir semua modul (kecuali status changes) — **tidak ada**.

## 6. Broken / Risky Features

- **Mobile navigation: BROKEN** — Sidebar `hidden ... desktop:flex`; di <1024px
  sidebar tak pernah tampil, tombol Menu di Header toggle sidebar yang memang
  desktop-only → **user mobile tak punya navigasi sama sekali**. (PRD2 §9.2 &
  PRD3 §33 mewajibkan mobile: check-in/todo/status.)
- **Altab Deals drag** tidak persist (data loss saat refresh).
- **Direct-URL leak**: `/settings`, `/approvals`, `/products`(?) — beberapa route
  tanpa guard (lihat §9).

## 7. High-Risk Areas

1. **Mobile** — blocker UAT #1.
2. **Duplikasi arsitektur** (2 Project/2 Task/2 pipeline/3 dashboard) — membingungkan PO & sumber bug.
3. **Dummy metrics** — `delta={12/6/-4/0}` hardcoded di Sales overview; "Contacts 248", "Avg deal $2,262" hardcoded. PO akan menemukan angka tak match data.
4. **Persistensi campur** — sebagian modul persist (store), sebagian read-only fixtures (CRM), Deals lokal. User bingung "kenapa yang ini hilang saat refresh, yang itu tidak".
5. **No backend** — data tak lintas-user, reset via localStorage, password tak divalidasi.

## 8. Responsive Audit

| Viewport | Hasil |
|---|---|
| Desktop (≥1024) | 🟢 OK |
| Tablet (768–1023) | 🟡 **Sidebar hilang** (desktop-only) → tak ada nav; konten tetap render |
| Mobile (<768) | 🔴 **Tak ada navigasi**; form check-in grid-12 sempit; tabel overflow-x (bisa, tapi aksi mepet); Kanban perlu scroll horizontal |

**Wajib:** tambah drawer/hamburger nav untuk tablet+mobile.

## 9. Role & Permission Audit

> Catatan: role di platform = `founder/coo/vp/lead_pm/pm/cd/ad/designer/developer/
> hr/finance/sales/client` — **tidak sama** dengan daftar di brief (Admin/Manager/
> Sales/Finance/Operations/Employee). "Operations" tak ada (≈ Lead PM/PM).

| Aspek | Status |
|---|---|
| Nav per role (sidebar) | 🟢 Benar (terverifikasi Founder/Designer/Lead PM/HR/VP/Client) |
| Command palette per role | 🟢 Difilter `canView` |
| Route guard (`Guarded` / in-page) | 🟡 Sebagian — bocor: **`/settings`** (tak ada guard), **`/approvals`** (tak ada module guard), perlu cek `/products` |
| Enforcement nyata | 🔴 UI-only — backend RBAC belum ada |
| Client isolation | 🟢 Klien hanya lihat Portal (gate `workspace`), landing `/portal` |

## 10. Route Audit (38 route)

**Working (render + data):** `/login`, `/executive`, `/capacity`, `/leads`,
`/sales-analytics`, `/proposals`, `/invoices`, `/payments`, `/quotes`, `/orders`,
`/contacts`, `/contacts/:id`, `/companies`, `/products`, `/activity`, `/deals`,
`/dashboard`, `/ai`, `/knowledge`, `/performance`, `/onboarding`, `/recruitment`,
`/freelancers`, `/portal`, `/approvals`, `/projects`, `/projects/:id`,
`/workspace`, `/workspace/checkin`, `/workspace/my-tasks`, `/workspace/tasks/:id`,
`/workspace/projects`, `/workspace/projects/:id`, `/workspace/dashboard`,
`/workspace/team`, `/settings`.

**Partial/issue:** `/deals` (drag tak persist), `/settings` (UI-only + tak ter-guard),
`/dashboard` (dummy metrics), Altab CRM routes (UI-only create).
**Broken:** tidak ada blank/crash; "broken" = mobile nav (lintas-route).

## 11. Form Audit

| Form | Create | Edit | Delete | Validation | Status |
|---|---|---|---|---|---|
| Create Task (workspace) | ✅ | ❌ | ❌ | ✅ (zod) | PARTIAL (no edit/delete) |
| Create Project (workspace) | ✅ | ❌ | ❌ | ✅ | PARTIAL |
| Check-in (3 tab) | ✅ | ❌ (by design) | — | ✅ | COMPLETE-ish |
| Generate Invoice | ✅ | ❌ | ❌ | ✅ | PARTIAL |
| New Lead / Proposal / Candidate / Request | ✅ | ❌ | ❌ | ringan | PARTIAL |
| Altab CRM (contact/company/product/deal/quote/order) | ❌ stub | ❌ | ❌ | — | **UI ONLY** |
| Settings (profile/save) | ❌ stub | ❌ | — | — | **UI ONLY** |
| Konfirmasi hapus (NFR §9.2) | — | — | ❌ **tak ada** | — | MISSING |

## 12. Table Audit

`DataTable` dipakai luas. **Tidak ada:** sorting, pagination, bulk actions,
column filter bawaan (beberapa page tambah filter manual). **Ada:** row click,
empty state, loading state (sebagian), overflow-x. → **PARTIAL** untuk skala data
besar.

## 13. PRD Compliance Matrix (ringkas)

| Feature | PRD | Status | Notes |
|---|---|---|---|
| CRM core (Contacts/Companies/Activity timeline) | PRD1/3 | **UI ONLY** | display fixtures; no CRUD |
| Sales Pipeline (Deals) | PRD1 | **Partial** | board jalan, drag tak persist; duplikat Lead Inbox |
| Quote→Order→Invoice→Payment | PRD1 | **Partial/UI-ONLY** | invoice generate ✅; quote/order create ❌ |
| Lead Inbox + SLA + channel | PRD3 §15.1 | **Complete** | + Won automation |
| Project Lifecycle 7-stage | PRD3 §15.2 | **Complete** | |
| Capacity & Workload | PRD3 §15.3 | **Complete** | |
| Invoice & AR (IDR/USD) | PRD3 §15.4 | **Complete** | |
| Executive Dashboard + Alarms | PRD3 §15.5 | **Complete** | sebagian metric konstanta §40 |
| Approval & DOA | PRD3 §15.6 | **Complete** | UI-level |
| KPI/OKR + Performance | PRD3 §15.7 | **Partial** | 360 belum; self-view belum |
| Client Portal | PRD3 §15.8 | **Complete** | |
| Daily Check-in / Tasks (PRD2) | PRD2 | **Complete** | |
| Knowledge/SOP · Onboarding · ATS · Freelancer | PRD3 §35/36 | **Complete-ish** | read/CRUD ringan |
| AI Assistant | PRD3 §18/29 | **Partial** | data-aware mock, bukan LLM |
| Notification engine | PRD3 §19 | **Partial** | in-app only |
| Automation engine (rules) | PRD1/3 §8.6/§18 | **Missing** | hanya Won-automation hardcoded |
| Dashboard **builder** (widget) | PRD1 §8.7 | **Missing** | dashboard statis |
| Mobile (approve/status/standup) | PRD2/3 §33 | **Broken** | tak ada nav mobile |
| RBAC enforcement / SSO | PRD3 §28 | **Missing** | backend |

## 14. End-to-End Flow Audit

- **CRM flow** (Contact→Company→Deal→Pipeline): 🔴 **putus** — tak bisa create Contact/Deal; hanya fixtures.
- **Sales flow** (Deal→Quote→Order→Invoice→Payment): 🟡 **putus di hulu** — relasi ada di fixtures, tapi tak ada UI create Quote/Order; Invoice generate ✅ + mark-paid ✅.
- **Lead→Cash (PRD3)**: 🟢 **utuh** — Lead→Won→auto Project+DP invoice→mark-paid→revenue di Executive.
- **Project flow** (Project→Task→Completion): 🟢 (workspace) — lifecycle + task + milestone. 🟡 Altab `/projects` (deal→project) = display only.
- **Dashboard flow** (data update→dashboard): 🟢 untuk Executive/AI (live roll-up); 🔴 Sales overview pakai dummy delta.

## 15. Feature Duplication Audit (RINGKAS — detail di cleanup doc)

| Duplikasi | Bukti |
|---|---|
| **2 sistem Project** | `types/index.ts Project` (`/projects`) vs `types/odama.ts WorkProject` (`/workspace/projects`) — **nav label sama-sama "Projects"** |
| **2 sistem Task** | `Task`+`components/projects/TaskBoard` vs `WorkTask`+`WorkTaskBoard` |
| ~~**2 pipeline sales**~~ ✅ **MERGED** | Satu **Pipeline** (`/pipeline`, tab Leads\|Deals), stage **terpisah**: Lead = penyaringan (new→qualified→disqualified, tanpa "won"); **Qualified → Deal lahir** (di Proposal); Deal = penutupan (proposal→Closed Won → client+invoice). `/leads` & `/deals` redirect. |
| **3 dashboard** | `/dashboard` (Sales overview) + `/executive` + `/workspace/dashboard` (PM) — metrik tumpang tindih |
| **Quote vs Proposal** | keduanya dokumen pra-penjualan |
| **Entitas pelanggan ganda** | `Company`/`Contact` (CRM) vs `Lead.company` (string) vs client member (`WorkMember role=client`) — tak ada satu "Customer" |
| **2 Notification** | `Notification`+`notifications` fixture (**dead**) vs `WorkNotification` (aktif) |
| **TaskBoard ganda** | `projects/TaskBoard.tsx` vs `odama/WorkTaskBoard.tsx` |

## 16. Architecture Audit (RINGKAS — detail di cleanup doc)

- **Multiple source of truth**: pelanggan (CRM vs Lead vs client), project (Project vs WorkProject).
- **Persistensi tidak konsisten**: writable store (odama/finance/leads/approvals/performance/onboarding/proposals/recruitment) vs read-only fixtures (CRM) vs **Deals lokal `useState`**.
- **Dead code**: `workspaceStore.hasWorkRole` (tak dipakai), `isManager()` (tak pernah dipanggil), `Notification` type + `notifications` fixture (kemungkinan dead).
- **Build tooling**: **tidak ada ESLint** (`npm run lint` gagal — script tak ada); **tidak ada code-splitting** (bundle ~934 kB / gzip 265 kB satu chunk).
- **Naming**: campur **Indonesia/English** di UI (Contacts vs "Perlu approval"); campur **Altab/Odama** (folder `pages/odama/`, email `@altab.studio`, brand "Altab by Odama").
- **Folder**: page tersebar (`pages/odama/`, `pages/sales/`, root) tanpa pola konsisten.

## 17. Build Health

| Cek | Hasil |
|---|---|
| `npm run typecheck` | 🟢 0 error |
| `npm run build` (tsc + vite) | 🟢 sukses |
| `npm run lint` | 🟢 **ESLint flat config + script; 0 error, 0 warning** (fix M4) |
| Bundle | 🟢 code-split (recharts/react/forms terpisah; main app 283 kB) — fix M5 |
| Circular dep | tak terdeteksi (manual) |
| Dead code | beberapa (lihat §16) |

## 18. Accessibility Audit *(M7 — dedicated pass done)*

- 🟢 aria-label di icon-button; landmark `header/nav/main`; `:focus-visible` ring.
- 🟢 **Modal: focus-trap + return-focus + ESC + aria-labelledby/describedby** (WCAG 2.4.3/2.1.2).
- 🟢 **Skip-to-content link** ("Lewati ke konten" → `#main-content`).
- 🟢 **Kanban kini keyboard-accessible** — tiap kartu (Lead/Deal/Recruitment) punya
  `<select>` "Pindahkan ke…" (aria-label) sbg alternatif drag (WCAG 2.1.1);
  terverifikasi memicu otomasi yang sama (Lead→Won→spawn).
- 🟢 Tabel sort = `<button>` di header (keyboard-accessible).
- 🟡 **Sisa:** sebagian `<label>` form belum `htmlFor`/`id` programatik (label
  visual ada; nama aksesibel sebagian via aria-label) → sweep lanjutan; audit
  WCAG 2.1 AA penuh + screen-reader testing manual = rekomendasi sebelum produksi.

## 19. UAT Readiness

**Skor 52/100 → 🟡 INTERNAL READY (belum UAT Ready).**

**Penghalang menuju UAT Ready:**
1. Perbaiki **navigasi mobile** (drawer).
2. Lengkapi **CRUD Altab CRM** atau **sembunyikan** modul yang UI-only agar PO tak menemukan tombol mati.
3. **Persist Deals** (atau hapus duplikat dengan Lead Inbox).
4. Ganti **dummy metrics** dengan data nyata atau beri label "estimasi".
5. Tutup **route leak** (`/settings`, `/approvals`).
6. Tambah **dialog konfirmasi hapus** (NFR).

Setelah 6 hal di atas → **UAT Ready** (untuk QA klik bebas di happy-path
PRD3/Odama). **Beta/Production** tetap menunggu backend.

---

*Lihat `frontend-fix-list.md` (daftar fix berprioritas) & `frontend-architecture-cleanup.md` (rencana konsolidasi).*
