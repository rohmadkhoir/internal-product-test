# Revision — Execution Plan & Analysis

**Sumber:** `Revision-agent-frontend.md` + `finance.json`
**Tanggal:** 2026-06-14 · **Status:** belum dieksekusi (menunggu keputusan di §9)
**Penulis:** Frontend Agent

> Dokumen ini men-triage seluruh revisi, menandai konflik/keputusan, dan
> mengusulkan urutan eksekusi. **Belum ada kode yang diubah.**

---

## 1. Ringkasan — apa sebenarnya isi revisi ini

Revisimu mencampur **3 jenis pekerjaan** yang berbeda penanganannya:

| Jenis | Maksudnya | Contoh dari revisimu |
|---|---|---|
| **A. Penjelasan (docs)** | kamu minta dijelaskan workflow-nya | "jelaskan workflow" PM Dashboard, Capacity, Proposal, Quote-to-cash, Client Portal, dll |
| **B. Ubah hak akses** | siapa boleh buka fitur apa | hampir **tiap fitur** kamu kasih daftar role baru |
| **C. Rebuild / fitur baru** | bangun ulang UI atau bikin baru | Contacts (gaya Odoo), Products→Template→Task, Finance cashbook, Approvals table, dll |

**Tema besar yang jelas:** kamu memodelkan banyak fitur ke **gaya Odoo** —
*smart buttons*, *chatter/log activity di kanan*, *record view*, *kanban
grouping*, *pivot table*, *breadcrumbs*, *view switcher (kanban/list/calendar)*.
Ini keputusan desain besar (lihat §2.1).

**Skala jujur:** ini setara membangun ulang ~60% platform. Tidak realistis
sebagai "satu eksekusi". Harus difase. Rekomendasi fase ada di §8.

---

## 2. KEPUTUSAN BESAR (harus kamu putuskan sebelum mulai)

### 2.1 — Seberapa "Odoo" UI-nya? 🔴 paling menentukan effort

Spesifikasimu sangat detail meniru Odoo (smart buttons, chatter, pivot, record
view, view switcher). Dua pilihan:

- **(A) Adaptasi ke design system Altab** *(rekomendasi)* — ambil **konsep**-nya
  (detail record + tab + log activity + kanban grouping + pivot) tapi pakai
  komponen & look Altab yang sudah ada. Konsisten, lebih cepat, tetap rapi.
- **(B) Clone Odoo setia** — bikin ulang komponen mirip Odoo (chatter widget,
  smart-button bar, view switcher universal, pivot engine). **Effort 3–4×**,
  dan beberapa hal (timesheet tracker, pivot interaktif, e-faktur) berat.

> Dampak: pilihan ini menentukan hampir semua estimasi di bawah.

### 2.2 — Hak akses sekarang **per-modul**, kamu minta **per-halaman** 🔴

Sekarang Contacts/Companies/Products/Pipeline/Proposals/Activity/Quotes/Orders
**semua** di bawah satu modul `sales`. Tapi kamu minta akses **berbeda-beda**
per halaman (lihat §3). Artinya modul `sales` harus **dipecah** jadi modul
halus: `crm`, `products`, `pipeline`, `proposals`, `activity`, `billing`,
`dashboard`. Ini refactor `lib/permissions.ts` + `navigation.ts` + guard tiap
route. Mekanikal tapi menyentuh banyak file. **Perlu disetujui** karena ini
fondasi semua perubahan akses.

### 2.3 — COO & VP hilang akses? ⚠️ kamu tidak menyebut mereka

Di hampir semua spek akses baru, kamu **tidak menyebut `coo` dan `vp`** sama
sekali (padahal sekarang mereka punya akses luas ke sales/exec/manage).
Pertanyaan: apakah COO & VP memang **kehilangan akses** ke CRM/Sales/Dashboard,
atau itu cuma tidak kamu tulis? Ini perlu kepastian (default-ku: aku
**pertahankan** COO/VP kecuali kamu bilang cabut).

### 2.4 — 4 "merge" yang kamu minta

| Merge | Dampak | Catatan |
|---|---|---|
| Executive + Sales overview → 1 dashboard | sedang | Kamu juga tanya "kenapa tidak satu". Jawaban singkat di §5. Setuju digabung jadi **satu "Owner Dashboard"** (founder-only). |
| Contacts + Companies → 1 "Contacts" | **besar** (ubah data model) | Model Odoo: *Company = contact bertipe perusahaan; individu = child contact*. Mengubah `crmDataStore`, types, relasi deal/quote. |
| Today + Daily Check-in → 1 | sedang | Gabung jadi satu halaman "Workspace home". |
| Projects + My Tasks → 1 | sedang | Sudah ada `WorkProject`/`WorkTask`; tinggal satukan surface. |

### 2.5 — Sebagian permintaan = **BACKEND** (sesi terpisah)

Konsisten dengan pemisahan kita. Yang **tidak bisa** frontend selesaikan sendiri
(akan ditandai "🔌 backend" & dicatat untuk agent backend), lihat §7.

---

## 3. Hak Akses — diminta vs sekarang

Tabel target (yang kamu minta). 🔴 = beda dari sekarang.

| Halaman / Modul | Akses diminta | vs sekarang |
|---|---|---|
| Owner Dashboard (exec+sales merge) | **founder** | 🔴 sekarang exec=founder/coo/vp/lead_pm/hr/finance; sales lebih luas |
| Contacts (+Companies) | sales, lead_pm, hr, founder | 🔴 +hr, +lead_pm; coo/vp/finance? |
| Products | sales, lead_pm, founder | 🔴 |
| Activity | sales, lead_pm, founder | 🔴 |
| Pipeline | sales, founder | 🔴 (vp punya full sekarang) |
| Proposal | sales, lead_pm, founder | 🔴 |
| Sales Analytics | sales, lead_pm, founder | 🔴 |
| Quotes/Orders/Invoices/Payments (billing) | sales, founder | 🔴 invoice/payment skrg modul `finance` |
| Workspace (Today+Checkin) | semua member | ≈ sama |
| Projects + My Tasks | semua (konten = task dia) | ≈ sama (scoping baru) |
| Approvals — **ajukan** | semua member (CRUD miliknya) | 🔴 |
| Approvals — **approve** | hr, founder | 🔴 |
| PM Dashboard | hr, lead_pm, founder | 🔴 |
| Capacity & Team | hr, lead_pm, founder | 🔴 |
| Performance / Onboarding / Recruitment | founder, hr | 🔴 (skrg manager-luas) |
| Freelancer | lead_pm, founder, hr | 🔴 |
| Knowledge (view) | semua | ≈ |
| Knowledge (CRUD) | founder, hr | 🔴 |
| Settings | founder | ✅ sudah |
| Finance (cashbook, Real Margins) | finance, founder | baru |

→ Implementasi: **pecah modul `sales`**, pisah `billing` dari `finance`, tambah
modul `activity`/`proposals` bila perlu, lalu tulis ulang `MATRIX`. (Butuh §2.3
diputuskan dulu untuk COO/VP.)

---

## 4. Triage per-fitur (apa yang dikerjakan)

Legenda jenis: **EXP**=jelaskan · **ACC**=ubah akses · **UI**=rebuild ·
**NEW**=fitur baru · **CRUD**=lengkapi create/edit/delete · 🔌=ada bagian backend

| # | Fitur | Jenis | Ada sekarang? | Effort | Catatan utama |
|---|---|---|---|---|---|
| 1 | Owner Dashboard (merge exec+sales) | EXP+ACC+UI | exec & sales terpisah | S–M | gabung + founder-only |
| 2 | Contacts (merge + record view Odoo) | UI+ACC+CRUD | Contacts & Companies terpisah | **L** | ubah data model |
| 3 | Products → Template → Tasks | NEW+UI | Products list saja | **L** | template auto-spawn project saat terjual |
| 4 | Activity → table search/filter | UI+ACC | ada (timeline) | S | jadikan tabel |
| 5 | Pipeline — posisi switch + edit/delete | UI+EXP | ada | S | tata letak toolbar + CRUD kartu |
| 6 | Proposal — workflow + sinkron pipeline | EXP+ACC | ada | S–M | sinkronisasi status proposal↔deal |
| 7 | Sales Analytics — scorecards+chart+top | UI+ACC | ada (sederhana) | M | KPI cards, monthly chart, top quotes/orders |
| 8 | Quote→Order→Invoice→Payment | EXP+UI+ACC | ada (mock) | **L** | list view + record + smart buttons + DP; 🔌 print/send/stripe |
| 9 | Workspace Today+Checkin merge | UI+ACC | terpisah | M | + edit/hapus standup/lembur/cuti; 🔌 timesheet tracker |
| 10 | HR rekap standup + acc lembur + acc cuti | NEW+EXP | sebagian (approvals) | M | halaman rekap HR + alur approve |
| 11 | Projects + My Tasks merge | UI+ACC | ada | M | kanban + record project (gaya Odoo) |
| 12 | Approvals → table CRUD + filter | UI+ACC+CRUD | ada (list) | S–M | ajukan(all) vs approve(hr/founder) |
| 13 | PM Dashboard | EXP+ACC | ada | S | jelaskan + akses |
| 14 | Capacity & Team | EXP+ACC | ada | S | jelaskan + akses |
| 15 | Performance / Onboarding / Recruitment | EXP+ACC+CRUD | ada (sebagian) | M | onboarding & performance **belum ada CRUD** |
| 16 | Freelancer | EXP+ACC+CRUD | ada (read) | S–M | belum ada CRUD |
| 17 | Knowledge SOP | ACC | ada | S | view=all, crud=founder/hr |
| 18 | Client Portal | EXP+CRUD | ada | S–M | jelaskan + CRUD |
| 19 | Settings | ACC+UI | ada (stub) | M | manage role/user/email/pass (🔌), foto profil |
| 20 | Finance cashbook (finance.json) | NEW | tidak ada | **L** | buku besar multi-akun + saldo berjalan + CRUD bulanan |
| 21 | Finance Real Margins (pivot) | NEW+UI | tidak ada | **L** | pivot cost vs revenue per proyek |

S≈ jam–setengah hari · M≈ 1 hari · L≈ multi-hari (asumsi pilihan §2.1 = Adaptasi).

---

## 5. Jawaban singkat untuk pertanyaan "kenapa/gimana" kamu

- **Kenapa exec & sales overview tidak satu saja?** Untuk business-owner, memang
  lebih baik **satu**. Pemisahan sekarang itu warisan "role-scoped" (exec untuk
  pimpinan, sales untuk tim sales). Karena keduanya founder-only sekarang →
  **setuju gabung** jadi satu *Owner Dashboard*.
- **Kenapa Contact & Company tidak satu?** Bisa disatukan (model Odoo): *Company*
  adalah contact bertipe perusahaan; *orang* adalah child contact di bawahnya.
  Keuntungan: satu tempat, relasi jelas. **Urutan input:** buat **Company dulu**,
  baru tambahkan **Contact (orang)** ke dalamnya — tapi sistem juga harus boleh
  bikin contact lepas lalu di-assign ke company belakangan.
- **Proposal vs status proposal di pipeline — sinkron?** Harus. Model yang benar:
  saat deal masuk stage **Proposal**, proposal (dokumen) dibuat/ditautkan; status
  proposal (draft→sent→viewed→signed) **memperbarui** indikator di kartu deal.
  Detail alur akan ditulis di doc workflow (§8 fase 0).
- **Quote-to-cash sinkron dengan apa?** Quote → (konfirmasi) Order → (Closed Won)
  Project + Invoice DP → Payment. Sinkron ke: Pipeline (deal), Projects (auto
  spawn), Finance (invoice/payment → cashbook), Client Portal (status).

> Penjelasan workflow **lengkap** untuk semua fitur ber-"EXP" akan kukumpulkan
> di satu dokumen `workflow-explanation.md` (fase 0).

---

## 6. Fitur baru yang signifikan (perlu desain data)

1. **Finance Cashbook** (dari `finance.json`): buku besar multi-akun
   (Kas Kecil/Mandiri/BCA PT/BCA IDR/Jenius IDR/Paypal USD/Contra USD),
   kolom Pemasukan/Pengeluaran IDR & USD, **saldo berjalan per akun**, total
   IDR/USD, CRUD per baris, filter **bulanan**, saldo awal. → store + fixtures
   baru, halaman tabel + form.
2. **Real Margins (pivot)**: matriks proyek × (Costs/Revenues) dgn nilai Rp.
   Butuh data cost (timesheet/other) vs revenue per proyek. Sebagian data belum
   ada → perlu fixtures baru.
3. **Product → Project Template → Tasks**: produk menyimpan *template* daftar
   task; saat produk **terjual** (order), project dibuat otomatis dari template.
   Menyentuh Products + Orders + Projects.
4. **Timesheet check-in/out tracker**: berbeda dari "daily standup" sekarang.
   Model Odoo = clock-in, timer, billable, per project. 🔌 sebagian backend.

---

## 7. Daftar item BACKEND (untuk sesi backend — JANGAN dikerjakan sekarang)

Akan kucatat juga ke `BACKEND-HANDOFF.md`:

- Quote/Invoice **Print/PDF**, **Send email** ke client, **Create Payment → Stripe**.
- **Password / username / email / role management** (Settings) + auth nyata.
- Timesheet tracker persist lintas device + perhitungan jam billable.
- HR approve lembur/cuti → notifikasi & audit trail server.
- Finance cashbook sumber data nyata (GSheet/DB) + e-Faktur code.
- Pivot agregasi besar (kalau data nyata) idealnya dihitung server.

Frontend akan menyiapkan **UI + mock + tombol** dengan catatan "mock" yang jelas.

---

## 8. Rekomendasi urutan eksekusi (fase)

> **Penting:** task **QA Manual Doc** yang kemarin di-pause sebaiknya **ditunda
> sampai rebuild selesai** — kalau dibuat sekarang langsung basi karena ~60%
> platform berubah. Aku rekomendasi QA doc = fase terakhir.

- **Fase 0 — Fondasi & dokumen** *(cepat, tanpa risiko UI besar)*
  - `workflow-explanation.md`: jelaskan workflow semua fitur ber-"EXP".
  - Refactor **permission matrix** (§2.2/§2.3) → terapkan akses baru §3.
  - Verifikasi akses per role di browser.
- **Fase 1 — CRM cluster** (Contacts merge + Products template + Activity table).
- **Fase 2 — Sales cluster** (Pipeline toolbar/CRUD + Proposal sync + Sales
  Analytics scorecards + Owner Dashboard merge).
- **Fase 3 — Quote-to-Cash** (list+record view, DP, smart buttons; backend di-note).
- **Fase 4 — Workspace cluster** (Today+Checkin merge, Projects+MyTasks merge,
  Approvals table, HR rekap/approve).
- **Fase 5 — Manage cluster** (PM Dashboard, Capacity/Team, Performance,
  Onboarding, Recruitment, Freelancer CRUD, Knowledge access).
- **Fase 6 — Finance** (Cashbook dari finance.json + Real Margins pivot).
- **Fase 7 — Settings** (role/user/profile; backend di-note).
- **Fase 8 — QA Manual Doc** (yang kemarin di-pause, untuk kondisi final).

Tiap fase: build → `npm run build` + `lint` → verifikasi browser → update docs.

---

## 9. Keputusan (SUDAH DIPUTUSKAN 2026-06-14)

1. **Gaya UI Odoo** → ✅ **Adaptasi ke design system Altab**.
2. **COO & VP** → ✅ **Dicabut sesuai daftar** (hanya punya workspace + knowledge).
3. **Urutan** → ✅ **Ikuti fase 0→8**.
4. **QA Manual Doc** → ✅ **Ditunda** sampai rebuild selesai (Fase 8).

---

## 10. Status eksekusi

- **✅ FASE 0 — SELESAI (2026-06-14):**
  - Refactor permission matrix → **per-halaman** (`lib/permissions.ts` ditulis
    ulang: modul `exec/crm/products/activity/pipeline/proposals/sales_analytics/
    billing/finance/workspace/approvals/pm/people/freelancers/knowledge/admin`).
    `navigation.ts` + semua `Guarded` di `router.tsx` + 13 cek `canView/canEdit`
    di halaman direpoint. COO/VP dicabut. Build+lint hijau.
    **Verified browser** (nav per role): Founder=semua; Sales=CRM/Pipeline/
    Proposals/Analytics/Billing+workspace; HR=Contacts(view)/Approvals/PM/People/
    Freelancers; Lead PM=CRM/Products/Activity/Proposals/Analytics/PM/Freelancers
    (tanpa Pipeline/Billing); Finance=workspace+knowledge saja. Guard URL langsung
    memblok (/performance,/settings,/freelancers,/executive).
  - `workflow-explanation.md` ditulis (jawab semua "jelaskan workflow").
- **🔶 FASE 1 — CRM cluster (sebagian, 2026-06-14):**
  - ✅ **Contacts + Companies digabung** → satu modul **Contacts** (model Odoo):
    `lib/crm.ts` (entity terpadu company/person), `ContactsPage` ditulis ulang
    (kanban per kategori Customer/Karyawan/Referral/Vendor/Partner/Uncategorized +
    list, "New" = Company/Person, pindah kategori via dropdown), `ContactDetailPage`
    jadi **record view** (company: smart buttons Deals/Invoices/Outstanding/People
    + tab Info/Contacts + Add related contact; person: details/deals/timeline).
    Form company/contact + field category/city/website. Nav "Companies" dihapus,
    `/companies` → redirect `/contacts`; `CompaniesPage.tsx` dihapus. Entitas
    Company/Contact di bawah tetap → relasi deal/quote/invoice aman.
    **Verified browser:** redirect, 6 kolom kategori, 12 kartu, record view
    company+person, Add related, smart buttons.
  - ✅ **Activity → tabel** search + filter tipe (`ActivityPage` ditulis ulang;
    resolve nama related & user; empty state). Verified: 12 baris, search→0+empty.
  - ✅ **Products → Project Template → Tasks** (2026-06-14): Product diberi
    `category` + `template: TemplateTask[]` + `createOnOrder`. `ProductsPage`
    ditulis ulang (catalog **kanban per kategori** Content/Creative/Development/
    Marketing/Services + list, klik → detail). **`ProductDetailPage` baru**
    (`/products/:id`): General Info + **editor Project Template** (add/edit/hapus
    task: title/estimasi/prioritas) + tombol **"Create project from template"**.
    Store baru `odamaDataStore.spawnProjectFromTemplate` (buat WorkProject +
    WorkTasks atomik, return id). Seed produk + 2 template; crm persist v2.
    **Verified browser:** 5 kolom kategori; detail p_1 template(4); Create →
    projects 8→9, tasks 12→16; "Buka project" buka project + task-nya. Build+lint hijau.
- **✅ FASE 1 — SELESAI (Contacts merge · Activity table · Products→Template→Tasks).**
- **✅ FASE 2 — SELESAI (2026-06-14):**
  - **Pipeline toolbar** — switch Board/List dipindah sebaris dgn switch Leads/Deals
    (kiri Leads|Deals, kanan ikon Board|List); `view` di-lift ke `PipelinePage`,
    diteruskan ke Lead/Deals page (tab internal dihapus).
  - **Edit/Delete kartu pipeline** — klik kartu Lead → `LeadFormModal` (edit+hapus);
    klik kartu Deal → `DealEditModal` baru (edit nama/amount/prob/stage/close + hapus).
    Store: `leadsDataStore.updateLead/deleteLead`, `dealsDataStore.updateDeal/deleteDeal`.
  - **Owner Dashboard merge** — Executive + Sales overview → satu **Owner Dashboard**
    (`/executive`, founder-only) + ForecastWidget & Recent activity ditambahkan;
    `/dashboard` redirect; nav tunggal; `DashboardPage.tsx` dihapus.
  - **Sales Analytics scorecards** — KPI (Quotations/Orders/Revenue/Average Order) +
    **Monthly Sales** line chart + **Top Quotations/Sales Orders** + funnel lead (existing).
  - **Proposal ↔ Deal sync** — `Proposal.dealId`; form proposal bisa link ke deal
    (prefill); **signed → deal Closed Won** (memicu project+DP invoice); kartu deal
    tampilkan badge status proposal.
  Verified browser: toolbar 2+2, list 8 baris, deal edit modal; /dashboard→/executive
  + "Owner Dashboard"; scorecards+chart+top tables; signed proposal → Helios s_won +
  invoice 4→5. Build+lint hijau.
- **✅ FASE 3 — SELESAI (2026-06-14):**
  - **Quotes/Orders jadi writable** (`salesDataStore`): setQuoteStatus, confirmQuote
    (→ buat Sales Order), setOrderStatus, spawnProjectFromOrder. `useQuotes/useOrders`
    baca dari store. `Order.projectId` ditambah.
  - **Quote record view** (`/quotes/:id`): smart buttons (Sales Order/Invoices/Deal/
    Total), action bar **Send · Confirm→Sales Order · Invoice DP 50% · Invoice penuh ·
    Preview(mock) · Cancel**, order lines + totals, catatan 🔌 backend (Print/email/Stripe).
  - **Order record view** (`/orders/:id`): smart buttons (Project/Invoices/Invoiced/
    Total), **Confirm → buat project dari template produk** (`spawnProjectFromOrder`
    pakai `Product.template`), Invoice DP/penuh, Invoiced vs Total.
  - **Auto-spawn project dari Order** = wiring template produk → project (revisi Fase 1
    poin tersisa, sekarang tersambung).
  - QuotesPage/OrdersPage → klik baris buka record view. Create Invoice pakai
    `financeDataStore.generateInvoice` (writable, sudah ada).
  Verified browser: q_3 Confirm → SO-2003 (orders→3); Invoice DP (invoices 5→6);
  Order Confirm → project (projects 10→11, order.projectId terisi). Build+lint hijau.
- **✅ FASE 4 — SELESAI (2026-06-15):**
  - **Today + Daily Check-in → satu "Home"** (`/workspace`): status check-in +
    **"Isianku"** (standup/lembur hari ini + cuti pending) dengan **delete** (checkin)
    & **edit/delete** (cuti, modal). Nav "Daily Check-in" dihapus (form tetap di
    `/workspace/checkin`, dibuka dari tombol). Store: `deleteCheckin`,
    `updateLeave`, `deleteLeave`.
  - **Projects + My Tasks → satu "Projects & Tasks"** (`WorkPage`, tab Projects|
    My Tasks); `/workspace/my-tasks` redirect `?tab=tasks`. Nav digabung.
  - **Approvals → tabel** search + filter (status/tipe) + **CRUD** (pemohon edit/
    hapus pengajuan pending sendiri) + **approve/reject gated ke HR/Founder**
    (`canView(role,"approvals")`). Store: `updateRequest`, `deleteRequest`.
    `RequestFormModal` dapat mode edit.
  - **HR Attendance** (`/hr-attendance`, modul `people` = HR/Founder): **rekap
    daily standup** (filter member/bulan) + **approve lembur** (lembur kini
    `status:"pending"`, `setCheckinStatus`) + **approve cuti** (`setLeaveStatus`).
  Verified browser: nav workspace ringkas; projects 2 tab + redirect; cuti submit →
  muncul di Home (edit/hapus); HR Attendance recap 9 baris + approve cuti → approved;
  Approvals tabel 5 baris + filter + 3 tombol Setujui (HR). Build+lint hijau.
- **✅ FASE 5 — SELESAI (2026-06-15):**
  - **Freelancers CRUD** — `freelancerDataStore` baru (dulu fixtures statis) +
    `FreelancerFormModal`; add/edit/delete di kartu, gated `canEdit(role,
    "freelancers")` (founder + lead_pm; HR view-only).
  - **Knowledge SOP CRUD** — `knowledgeDataStore` baru + `SopFormModal`;
    "SOP baru" + edit/hapus di modal dokumen, **gated `canEdit(role,"knowledge")`
    = Founder & HR** (role lain view-only).
  - **Onboarding CRUD** — `addJourney` (auto checklist Day1–90) + `deleteJourney`
    + `OnboardingFormModal` ("Tambah hire"); gated `people` edit.
  - **Performance CRUD** — `addObjective` (objective + key results) +
    `deleteObjective` + `ObjectiveFormModal` ("Tambah OKR"); gated `people` edit.
  - PM Dashboard/Capacity = workflow sudah dijelaskan di `workflow-explanation.md`
    (akses diperbaiki di Fase 0).
  Verified browser: Freelancer 5→6; SOP 12→13 (designer = view-only, tanpa tombol);
  Onboarding hire +1; OKR +1. Build+lint hijau.
- **✅ FASE 6 — SELESAI (2026-06-15):**
  - **Cashbook** (`/finance/cashbook`, gated `finance`): buku besar **multi-akun**
    (Kas Kecil/Mandiri/BCA PT/BCA IDR/Jenius IDR/Paypal USD/Contra USD) dari
    `finance.json`. Kartu **Total saldo IDR & USD** + saldo per-akun; tabel
    Tanggal/Keterangan/Akun/Pemasukan/Pengeluaran/**Saldo berjalan**; filter
    **bulan + akun**; **CRUD** transaksi. `cashbookDataStore` + `lib/cashbook.ts`
    (running balance per akun) + `fixtures/cashbook.ts` (opening + seed entries).
  - **Real Margins** (`/finance/margins`): **pivot** proyek × (Costs[timesheet/
    other] vs Revenues[fixed/other] → Margin) dalam Rupiah, kolom Total.
  - Nav grup **Finance** baru (Cashbook + Real Margins), modul `finance`.
  Verified browser: Finance role lihat Cashbook (7 akun, 11 baris, saldo) + add
  transaksi 11→12; pivot Margins (Costs/Revenues/Margin + Total); **Sales diblok**.
  Build+lint hijau.
- **✅ FASE 7 — SELESAI (2026-06-15):**
  - **Members writable** — `membersDataStore` baru (seed dari fixtures);
    `workspaceStore` + `LoginPage` baca dari sini → **edit role berlaku saat
    login berikutnya**.
  - **Settings → Profil saya** (semua member): ganti **foto profil** (avatarUrl,
    persist via `workspaceStore.updateProfile`); Avatar topbar/tabel pakai `src`.
    Nama/email/role read-only di sini. Upload file = 🔌 backend.
  - **Settings → Members** (Founder only, gate `admin`): tabel member + edit
    **role/username/email** (`MemberEditModal` → `updateMember`) + **Reset
    password** (🔌 backend stub).
  - Nav/route Settings dibuka untuk **semua** (`workspace`) demi profil; tab
    Members tetap founder-only.
  Verified: designer = tab Profil saja + avatar tersimpan & tampil; founder = tab
  Members, ubah role Dimas → coo (persist); password = stub backend. Build+lint hijau.
- **✅ FASE 8 — SELESAI (2026-06-15):** `docs/frontend-qa-manual.md` ditulis —
  panduan QA manual lengkap untuk kondisi final: Executive Summary, How-to-Run +
  reset data, Testing Prep (browser/viewport/akun uji), Role-Based guide (8 role),
  Page-by-Page, Feature-Based (nav/⌘K/forms/tables/kanban/modals/dashboard/AI/
  **dark mode**/responsive), E2E Flows A–H, **Access Control Matrix**, Data
  Consistency, UI Quality checklist, Bug template, QA checklist, **Known
  Limitations (mock vs backend)**, Final Recommendation. Berbasis kode nyata
  (dark mode & ⌘K dikonfirmasi ada; tidak ada tombol reset-data → via localStorage).

---

## ➕ ADDENDUM — Appointments & Payroll (2026-06-15)

Dari `PRD-altab-appointments-payroll.md`. Dibangun sebagai **MVP mock-first**
(engine statutori penuh & public booking = backend).

- **Appointments** (`/appointments`, grup **Sales**, modul `appointments` =
  founder/sales/lead_pm): tab **Bookings** (kanban per status scheduled→confirmed→
  completed/canceled/no_show + move + edit/hapus) + **Appointment Types** (CRUD:
  durasi/lokasi/harga). Booking = record (link contact opsional). Store
  `appointmentsDataStore`. 🔌 backend: public booking page, slot engine, reminder
  WA/email, paid→invoice.
- **Payroll** (`/payroll`, grup **Finance**, modul `payroll` = founder/finance/hr):
  tab **Payroll Runs** (buat run per bulan → hitung payslip → status draft→approved→
  paid; detail = payslip table + **Disbursement batch format BCA** (payroleg.json,
  mix GAJI/FREELANCE, NIP "-") + **export CSV** client-side) + tab **Employees**
  (CRUD: NIP/NPWP/PTKP/BPJS/bank/gaji). Calc PPh21/BPJS = **placeholder ⚠︎ verify**.
  Store `payrollDataStore` + `lib/payroll.ts`. 🔌 backend: rate table statutori,
  payslip PDF, journal push, e-filing.
- Verified browser: Sales lihat Appointments (bukan Payroll) + kanban 5 status;
  Finance lihat Payroll (bukan Appointments) → 6 employee, run → 6 payslip +
  disbursement GAJI+FREELANCE; gating silang diblok. Build+lint hijau.

---

## ➕ ADDENDUM II — Chat & Content Scheduling (2026-06-15)

Dari `PRD-altab-content-chat.md`. MVP mock-first (realtime WS, huddles, publish-
metrics, AI = backend).

- **Team Chat** (`/chat`, grup **Chat**, modul `chat` = semua staff): sidebar
  Channels (public `#` / private `🔒`) + Direct Messages; message feed + composer
  (Enter kirim) + **reactions**; **record-native** (channel ber-link deal → badge,
  pesan **system-bot event** `deal.won`, post `standup`). Store `chatDataStore`.
  **Settings → Chat channels** (Founder only): **CRUD channel**. 🔌 backend:
  realtime WS, threads/huddles, search, scheduled send, standup⇄check-in write.
- **Content Scheduling** (`/content`, grup **Content**, modul `content` = semua):
  production calendar — view **Board** (kanban 6 status To Do→…→Published + move),
  **Table** (sort/filter), **Calendar** (group by tanggal); CRUD item (brief,
  kategori, tipe, channel, assignee) + **approval gate** (Approve / Request
  revision → rev round). Store `contentDataStore`. 🔌 backend: workload heatmap,
  asset versioning, publish-back metrics, AI assist.
- Verified browser: designer lihat Team Chat + Content (kirim pesan 7→8; board 6
  kolom); founder Settings → Chat channels CRUD (5→6); **client diblok dari chat**.
  Build+lint hijau. Modul perm baru: `chat`, `content` (staffView).

---

## ➕ ADDENDUM III — Owner Dashboard metrik valid (2026-06-15)

User minta Owner Dashboard track 20 data point, **semua dari data Altab (valid)**.
2 fitur pendukung dibangun dulu (user pilih "bangun fitur"), lalu dashboard
diredesign penuh dengan chart.

- **Web Analytics** (`/web-analytics`, grup Sales, modul `sales_analytics`):
  traffic visits + unique users per bulan (line chart + CRUD bulanan). Source
  nyata = GA (🔌 backend); di sini entry manual/mock. `analyticsDataStore`.
- **Client Success / Retention** (`/client-success`, grup CRM, modul `crm`):
  per-client firstEngaged/lastRenewal/renewalStatus(active/churned/reactivated)/
  reviewScore(1–5)/lifetimeRevenue → kartu Retention/Reactivated/Retained≤30d/
  Review/CLV + tabel edit. `clientSuccessDataStore` + `lib/clientSuccess.ts`.
- **Owner Dashboard redesign** (`/executive`): 4 seksi (Acquisition · Sales ·
  Clients & Retention · Delivery & Finance) = **20 metrik semua dihitung dari
  store nyata** + chart (Traffic line, Inquiries-per-channel bar, Acquisition
  funnel bar, Forecast). Mapping sumber:
  Visits/Unique←analytics · Dribbble/Web inq←leads(channel,bulan) · Discovery
  Calls←appointments(type) · Deals Won/Win%/AvgValue←deals · New Clients←
  companies(customer,bulan) · Active Projects←workProjects · Team Util←capacity ·
  Monthly Rev←payments(bulan) · Op Margin←projectMargins · Runway←cashbook
  (saldo÷burn) · Retention/Reactivated/Retained/Review/CLV←clientSuccess · CAC←
  payroll(sales dept salary)÷new clients.
  Verified browser: 4 seksi, 19 kartu, 5 chart; nilai REAL (Retention 80%, Review
  4.2/5, Visits 8.100, Util 36%, Runway 22.3bln, CLV Rp99jt). Build+lint hijau.
  Modul perm: reuse `sales_analytics` (web analytics) + `crm` (client success).

---

## 🎉 PROGRAM REVISI SELESAI (Fase 0–8, 2026-06-15) — + addendum Appointments/Payroll + Chat/Content + Owner-Dashboard metrik

Semua 8 fase tuntas, build + lint hijau di tiap fase, terverifikasi browser.
Platform = mock-first, RBAC per-halaman, Odoo-flavored. Siap **handoff backend**
(`BACKEND-HANDOFF.md`) + **QA manual** (`docs/frontend-qa-manual.md`).

> ⚠️ **Catatan untuk owner:** dengan akses ketat sesuai daftar, role **Finance**
> sekarang **tidak melihat Invoices/Payments** (billing = sales+founder per
> daftarmu). Finance akan dapat modul **Finance Cashbook/Real Margins** di Fase 6.
> Kalau kamu mau Finance tetap bisa *lihat* Invoices/Payments, bilang — tinggal
> tambah `finance: "view"` di modul `billing`.
