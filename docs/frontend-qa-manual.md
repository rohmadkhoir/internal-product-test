# Altab Frontend — Manual QA Guide

**Versi:** pasca-revisi (Fase 0–7 selesai) · **Tanggal:** 2026-06-15
**Sifat:** panduan testing manual. Bisa dipakai non-engineer. Semua langkah nyata
(berbasis kode terkini), bukan generik.

> Platform = **mock-first**. Data disimpan di **localStorage** browser (belum ada
> backend). Tujuan QA ini: memastikan setiap fitur **berfungsi sesuai alur** &
> **akses per role benar**, dan menandai mana yang masih "tampilan/mock" (lihat §13).

---

## 1. Executive Summary

**Tujuan:** memverifikasi frontend Altab secara sistematis — fungsionalitas,
relasi data, dan kontrol akses (RBAC) — sebelum integrasi backend.

**Cara pakai dokumen:** kerjakan berurutan §2 → §3 (siapkan) lalu §4–§9 (test).
Catat temuan pakai template §11. Centang §12 di akhir.

**Siapa yang bisa pakai:** PO, QA, atau siapa pun. Tidak perlu coding.

**Cakupan:** frontend saja (UI, navigasi, form, tabel, kanban, dashboard, RBAC,
responsif, dark mode, E2E flow). **Di luar cakupan:** backend (auth/password,
DB, integrasi, email, Stripe, PDF) — lihat §13.

**Pass/Fail:**
- **PASS** = halaman terbuka tanpa error, data tampil benar, aksi (CRUD/move/
  submit) berefek & persist setelah refresh, akses role sesuai matrix §8, tidak
  ada error di Console.
- **FAIL** = blank/crash, tombol mati yang seharusnya jalan, data tidak konsisten
  antar halaman, role bisa akses yang seharusnya dilarang, atau error Console.

---

## 2. How To Run The Platform

```bash
cd altab/frontend-react
npm install
npm run dev
```
- URL lokal: **http://localhost:5173** (jika port dipakai, Vite naik ke 5174/dst —
  lihat output terminal).
- Cek kualitas kode (opsional, untuk dev):
  ```bash
  npm run build   # tsc --noEmit + vite build (harus sukses)
  npm run lint    # ESLint (harus 0 error/0 warning)
  ```
- **Environment variable:** `VITE_USE_MOCKS` (default mock). Tidak perlu diisi
  untuk QA — semua jalan dengan mock.
- **Reset data demo** (kalau data kacau karena testing): buka **DevTools →
  Application → Local Storage → localhost** → hapus semua key berawalan
  **`altab.`** (atau jalankan `localStorage.clear()` di Console) lalu **reload**.
  Data akan ter-seed ulang dari fixtures.

---

## 3. Testing Preparation

**Browser disarankan:** Chrome / Edge terbaru (DevTools Console untuk cek error).
Boleh juga Firefox/Safari untuk cross-check.

**Viewport yang harus dites** (DevTools → Toggle device toolbar):
- Desktop ≥ 1280px
- Tablet ~768px
- Mobile ~375px

**Login:** halaman `/login` → pilih **nama akun** dari dropdown + isi **password
bebas** (password TIDAK divalidasi di frontend — ini backend). Klik **Masuk**.

**Akun uji utama (seed):**
| Login (nama) | Role | Untuk menguji |
|---|---|---|
| Rohmad | **Founder** | semua fitur |
| Rendra | COO | akses terbatas (lihat §8) |
| Nayu | VP | akses terbatas |
| Dimas Prakoso | Lead PM | CRM, Products, PM, Freelancers |
| Bagas Pratama | Designer | workspace, task, knowledge view |
| Cyntia | HR | Approvals, People, HR Attendance |
| Tyas | Finance | Cashbook, Margins, Billing (view) |
| Aqila | Sales | Pipeline, CRM, Billing |
| Kopi Nusantara | Client | Client Portal saja |

**Data dummy tersedia:** contacts/companies/products, leads & deals, quotes/orders/
invoices/payments, projects & tasks, check-ins, leaves, approvals, OKR/KPI,
onboarding, recruitment candidates, freelancers, SOP, cashbook entries.

**Saat menemukan bug, catat:** role, halaman/route, langkah, expected vs actual,
device, screenshot, severity (template §11).

---

## 4. Role-Based Testing Guide

> Login sebagai tiap role, lalu **lihat sidebar** (menu yang muncul = yang boleh
> diakses) dan coba fitur. Akses lengkap di matrix §8.

### 4.1 Founder (Rohmad) — akses penuh
- **Bisa akses:** Owner Dashboard, CRM (Contacts, Products, Activity), Pipeline,
  Proposals, Sales Analytics, Billing (Quotes/Orders/Invoices/Payments), Finance
  (Cashbook, Real Margins), AI, Workspace (Home/Projects/Tasks), Approvals,
  PM Dashboard, Capacity, Team, Performance, Onboarding, Recruitment, Freelancers,
  HR Attendance, Knowledge (full CRUD), Client Portal, Settings (Profil + **Members**).
- **Test:** buka semua menu; tiap halaman tampil tanpa error.
- **Khusus:** Settings → tab **Members** → Edit role/email member → Simpan.

### 4.2 Sales / Account (Aqila)
- **CRM:** `/contacts` — kanban kategori (Customer/Karyawan/Referral/…) + List;
  **New → Company / Person**; klik kartu → record view (company = smart buttons
  Deals/Invoices/Outstanding/People + tab Info/Contacts; person = details/deals/
  timeline). Pindah kategori via dropdown kartu.
- **Products:** `/products` — katalog kanban per kategori; klik produk → detail +
  **Project Template** + tombol **Create project from template**.
- **Pipeline:** `/pipeline` — toolbar kiri **Leads|Deals**, kanan **Board|List**.
  Klik kartu Lead/Deal → **edit/hapus**. Pindahkan lead `new→qualified` (lahir
  Deal). Pindahkan deal ke **Closed Won** (lahir Project + DP invoice).
- **Proposals:** `/proposals` — buat proposal **link ke deal** → Kirim → **Tandai
  signed** (deal tertaut otomatis Closed Won).
- **Quotes/Orders:** `/quotes` klik → record view (Send / Confirm→Order / Invoice
  DP/penuh / Preview / Cancel). `/orders` klik → Confirm→buat project + Invoice.
- **Activity:** tabel + search + filter tipe.
- **Tidak boleh:** Owner Dashboard, Finance (Cashbook/Margins), PM/People/HR
  Attendance/Settings-Members.

### 4.3 Lead PM / PM / Operations (Dimas)
- **CRM, Products, Activity, Proposals, Sales Analytics (view):** bisa.
- **PM Dashboard** (`/workspace/dashboard`), **Capacity** (`/capacity`), **Team**
  (`/workspace/team`): bisa.
- **Freelancers:** bisa + **CRUD** (add/edit/hapus).
- **Workspace:** Home, Projects & Tasks, status task.
- **Tidak boleh:** **Pipeline** (sales+founder saja), **Billing**, Owner Dashboard,
  Performance/Onboarding/Recruitment/HR Attendance (people = founder+HR).

### 4.4 Finance (Tyas)
- **Cashbook** (`/finance/cashbook`): buku besar multi-akun, kartu Total IDR/USD +
  saldo per-akun, tabel saldo berjalan, filter bulan+akun, **CRUD transaksi**.
- **Real Margins** (`/finance/margins`): pivot proyek × costs/revenues.
- **Billing (view):** Quotes/Orders/Invoices/Payments bisa dilihat.
- **Tidak boleh:** CRM/Pipeline/Products/Owner Dashboard/PM/People.

### 4.5 HR (Cyntia)
- **Approvals:** tabel; **bisa Approve/Reject** (HR & Founder).
- **HR Attendance** (`/hr-attendance`): rekap standup (filter member/bulan) +
  **approve lembur** + **approve cuti**.
- **Performance / Onboarding / Recruitment:** CRUD.
- **Contacts (view), PM Dashboard/Capacity/Team (view), Freelancers (view),
  Knowledge (full CRUD).**
- **Tidak boleh:** Pipeline, Products, Billing, Finance, Owner Dashboard.

### 4.6 Team Member / Employee (Bagas — Designer)
- **Workspace Home** (`/workspace`): status check-in + **Isianku** (standup/lembur/
  cuti hari ini, bisa hapus; cuti bisa edit) + Todo task.
- **Projects & Tasks** (`/workspace/projects`): tab Projects | My Tasks (scoped ke
  task dia). Ubah status task.
- **Daily Check-in** (via tombol di Home): isi standup / lembur / cuti.
- **Approvals:** bisa **ajukan** (+ edit/hapus pengajuan pending sendiri); **tidak**
  bisa approve.
- **Knowledge:** **view** saja (tidak ada tombol "SOP baru").
- **Settings:** hanya tab **Profil saya** (ganti foto profil). **Tidak** ada tab Members.
- **Tidak boleh:** CRM/Pipeline/Billing/Finance/Manage/Owner Dashboard.

### 4.7 COO / VP (Rendra / Nayu) — sengaja dibatasi (revisi)
- **Hanya:** Workspace (Home/Projects/AI), Approvals (ajukan), Knowledge (view),
  Client Portal, Settings (Profil). **Tidak** punya akses CRM/Sales/Dashboard/Manage.
- (Jika ini terlalu ketat menurut bisnis, itu keputusan produk — bukan bug.)

### 4.8 Client (Kopi Nusantara)
- Login → diarahkan ke **Client Portal** (`/portal`). Lihat proyek miliknya
  (scoped `clientId`), status, invoice. Tidak melihat menu internal.

---

## 5. Page-by-Page Testing Guide

Format tiap halaman: **Route · Tujuan · Langkah · Expected · Waspadai · Pass/Fail.**

### Contacts — `/contacts` (CRM)
- **Tujuan:** direktori terpadu perusahaan + orang.
- **Langkah:** buka → lihat kanban kategori → klik kartu company → cek smart
  buttons + tab Contacts → klik kartu person → cek details/deals. Tab **List** →
  sort. **New → Company** / **Person** → isi → simpan. Pindah kategori via dropdown.
- **Expected:** company punya child contacts; relasi deal/invoice tampil; data
  baru muncul & persist (refresh).
- **Waspadai:** `/companies` harus **redirect** ke `/contacts`.
- **Pass:** CRUD + record view jalan. **Fail:** tombol mati / data hilang saat refresh.

### Product Detail — `/products/:id`
- **Langkah:** klik produk → cek General Info + **Project Template** → tambah/edit
  task template → **Create project from template** → "Buka project".
- **Expected:** project baru + task-nya muncul di `/workspace/projects/:id`.
- **Pass:** project ter-spawn. **Fail:** tombol Create tidak berefek.

### Pipeline — `/pipeline`
- **Langkah:** toolbar Leads|Deals + Board|List. Di Leads, pindahkan kartu ke
  **Qualified** (atau pakai dropdown). Klik kartu → edit/hapus. Pindah ke
  **Disqualified** → wajib alasan. Di Deals, pindahkan ke **Closed Won**.
- **Expected:** Lead Qualified → Deal lahir (badge "↗ dari lead"); Deal Closed Won
  → Project + DP invoice. Edit/hapus berefek + persist.
- **Waspadai:** `/leads` & `/deals` redirect ke `/pipeline?tab=`.

### Quote Detail — `/quotes/:id`
- **Langkah:** klik quote → **Confirm → Sales Order** → **Invoice DP 50%** →
  **Preview** → cek smart buttons. **Send** (draft), **Cancel**.
- **Expected:** order lahir; invoice muncul di `/invoices`; smart button Invoices/
  Sales Order update.
- **Waspadai:** Print/Send-email/Stripe = **mock** (catatan 🔌 di halaman). Itu bukan bug.

### Order Detail — `/orders/:id`
- **Langkah:** **Confirm → buat project** (dari template produk) → "Buka project";
  Invoice DP/penuh.
- **Expected:** `order.projectId` terisi; project muncul; Invoiced vs Total update.

### Sales Analytics — `/sales-analytics`
- **Expected:** KPI (Quotations/Orders/Revenue/Average Order) + **Monthly Sales**
  chart + Top Quotations/Orders + Lead funnel (channel/konversi/disqualify).

### Owner Dashboard — `/executive` (Founder)
- **Expected:** Alarms + Finance + Sales + Delivery&People + Forecast + Recent
  activity. `/dashboard` redirect ke sini.

### Cashbook — `/finance/cashbook` (Finance/Founder)
- **Langkah:** lihat Total IDR/USD + 7 kartu akun + tabel **Saldo berjalan**.
  Filter bulan/akun. **+ Transaksi** → isi → simpan → edit/hapus baris.
- **Expected:** saldo per-akun & total ikut berubah setelah CRUD.

### HR Attendance — `/hr-attendance` (HR/Founder)
- **Langkah:** lihat **rekap standup** (filter member/bulan); **approve lembur**;
  **approve cuti**.
- **Expected:** status berubah (pending→approved/rejected) + persist.

### Approvals — `/approvals`
- **Langkah (semua):** **Ajukan** → muncul di tabel; edit/hapus pengajuan **pending
  milik sendiri**. **Search + filter** status/tipe.
- **Langkah (HR/Founder):** **Setujui/Tolak** pengajuan orang lain.
- **Expected:** non-HR **tidak** melihat tombol Setujui/Tolak.

### Settings — `/settings`
- **Profil saya (semua):** isi **URL foto** → Simpan → avatar di topbar berubah.
- **Members (Founder):** Edit role/username/email → Simpan; **Reset password** =
  stub mock. Perubahan role berlaku **saat login berikutnya**.

### Workspace Home — `/workspace`
- **Expected:** status check-in + **Isianku** (hapus standup/lembur; edit/hapus cuti
  pending) + Todo task. Tombol membuka form `/workspace/checkin`.

### Knowledge — `/knowledge`
- **Semua:** search + filter kategori + buka SOP. **Founder/HR:** "SOP baru" +
  edit/hapus di modal. **Lainnya:** tanpa tombol CRUD.

---

## 6. Feature-Based Testing Guide

### Navigation
- Sidebar: menu sesuai role (§8). Klik → halaman benar; item aktif ter-highlight.
- **Mobile (<1024px):** tombol **Menu** membuka **drawer**; overlay menutup.
- **Command palette:** tekan **⌘K / Ctrl+K** → ketik nama halaman → Enter loncat.

### Search
- **Activity / Approvals / Knowledge / Freelancers / Contacts list:** ketik kata
  kunci → hasil terfilter; kata kunci tak cocok → **empty state**.

### Forms
- Create & Edit (Contacts, Products, Lead, Deal, Proposal, Cashbook, Freelancer,
  SOP, OKR, Onboarding, Approval): isi → **validasi** (nama/nominal wajib) →
  Submit → data muncul & persist. **Batal** menutup tanpa simpan.

### Tables (DataTable)
- Sort (klik header ber-ikon), pagination (pageSize), row click (ke detail),
  empty state. Coba di Activity, Approvals, Invoices, Cashbook, Members.

### Kanban
- Pipeline (Leads/Deals), Contacts (kategori), Products (kategori), Recruitment.
- Pindah kartu via **drag** atau **dropdown** (keyboard-accessible). Jumlah/nilai
  kolom update. Refresh → posisi **persist**.

### Modals / Drawers
- Buka/tutup; **Esc** menutup; klik overlay menutup; submit/cancel. Focus trap
  (Tab tidak keluar dari modal).

### Dashboard Widgets
- Owner Dashboard & PM Dashboard: metric cards, chart, recent activity, empty state,
  responsif.

### AI Assistant — `/ai`
- Input chat + prompt suggestion → jawaban **mock (rule-based)** dari data workspace.
  (Bukan LLM nyata — lihat §13.)

### Dark Mode
- Tombol **bulan/matahari** di topbar → toggle light/dark. **Refresh → tetap**
  (persist). Cek keterbacaan teks, chart, modal, tabel di kedua mode.

### Responsive (desktop / tablet / mobile)
Untuk tiap: layout tidak pecah · sidebar→drawer di mobile · tabel scroll/terbaca ·
form bisa diisi · tombol cukup besar untuk di-tap.

---

## 7. End-to-End Flow Testing

### Flow A — Lead → Deal → Won → Project + Invoice
1. Sales: `/pipeline` (Leads) → pindahkan lead ke **Qualified**.
2. Cek tab **Deals**: muncul Deal baru (badge "↗ dari lead").
3. Pindahkan Deal ke **Closed Won**.
4. Cek `/workspace/projects` (project baru) & `/invoices` (DP invoice baru).
5. Cek **Owner Dashboard** AR/forecast ikut berubah.
**Expected:** semua relasi nyambung, tidak crash.

### Flow B — Proposal ↔ Deal sync
1. `/proposals` → **Proposal baru** → **link ke deal** (open) → simpan.
2. **Kirim** → **Tandai signed**.
3. Cek deal tertaut → **Closed Won** + invoice baru. Kartu deal tampil badge proposal.

### Flow C — Quote → Order → Invoice (+ Project)
1. `/quotes` → klik quote (status sent/draft) → **Confirm → Sales Order**.
2. **Invoice DP 50%** → cek `/invoices`.
3. `/orders/:id` → **Confirm → buat project** (dari template) → "Buka project".

### Flow D — Product Template → Project
1. `/products/:id` → tambah task template → **Create project from template** →
   "Buka project" → cek task ikut terbawa.

### Flow E — Check-in → HR approve
1. Employee: `/workspace/checkin` → **Cuti** (isi) atau **Lembur** → submit.
2. Cek `/workspace` → **Isianku** (bisa edit/hapus selama pending).
3. HR: `/hr-attendance` → approve cuti / lembur → status berubah.

### Flow F — Approvals
1. Employee: `/approvals` → **Ajukan** → muncul; edit/hapus pending sendiri.
2. HR/Founder: **Setujui** → status approved + audit.

### Flow G — Settings role change
1. Founder: `/settings` → Members → Edit seorang member → ubah **role** → Simpan.
2. **Logout → login** sebagai member itu → menu sidebar berubah sesuai role baru.

### Flow H — Cashbook
1. Finance: `/finance/cashbook` → **+ Transaksi** (pemasukan/pengeluaran) → simpan.
2. Cek **saldo akun** + **Total IDR/USD** + **saldo berjalan** di tabel ikut update.

---

## 8. Access Control Testing (Matrix)

Login tiap role, pastikan **menu yang muncul** & **akses URL langsung** sesuai.
`✓`=akses · `view`=lihat saja · kosong=ditolak (NoAccessNotice / redirect).

| Halaman / Modul | Founder | COO | VP | Lead PM | PM/CD/Designer/Dev | HR | Finance | Sales | Client |
|---|---|---|---|---|---|---|---|---|---|
| Owner Dashboard `/executive` | ✓ | | | | | | | | |
| Contacts `/contacts` | ✓ | | | ✓ | | view | | ✓ | |
| Products `/products` | ✓ | | | ✓ | | | | ✓ | |
| Activity `/activity` | ✓ | | | view | | | | ✓ | |
| Pipeline `/pipeline` | ✓ | | | | | | | ✓ | |
| Proposals `/proposals` | ✓ | | | ✓ | | | | ✓ | |
| Sales Analytics | ✓ | | | view | | | | view | |
| Web Analytics `/web-analytics` | ✓ | | | view | | | | view | |
| Client Success `/client-success` | ✓ | | | ✓ | | view | | ✓ | |
| Appointments `/appointments` | ✓ | | | ✓ | | | | ✓ | |
| Billing (Quotes/Orders/Invoices/Payments) | ✓ | | | | | | view | ✓ | |
| Finance (Cashbook/Margins) | ✓ | | | | | | ✓ | | |
| Payroll `/payroll` | ✓ | | | | | ✓ | ✓ | | |
| Workspace (Home/Projects/AI) | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | |
| Team Chat `/chat` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | |
| Content Calendar `/content` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | |
| Approvals — ajukan | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | |
| Approvals — approve | ✓ | | | | | ✓ | | | |
| PM Dashboard / Capacity / Team | ✓ | | | ✓ | | view | | | |
| Performance / Onboarding / Recruitment | ✓ | | | | | ✓ | | | |
| HR Attendance | ✓ | | | | | ✓ | | | |
| Freelancers | ✓ | | | ✓ edit | | view | | | |
| Knowledge | full | view | view | view | view | full | view | view | |
| Settings — Profil | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | |
| Settings — Members | ✓ | | | | | | | | |
| Client Portal `/portal` | — | — | — | — | — | — | — | — | ✓ |

**Cara cek "ditolak":** sebagai role yang tidak punya akses, ketik URL langsung
(mis. Sales buka `/finance/cashbook`) → harus muncul **"hanya untuk …"** /
NoAccessNotice, **bukan** isinya.

---

## 9. Data Consistency Testing

Pastikan angka/relasi yang sama **konsisten** lintas halaman:
- **Deal value** di Pipeline = di record Contact (smart button) = di Sales Analytics.
- **Invoice** hasil quote/order muncul di `/invoices` & smart button order.
- **Project** hasil template/order/deal-won muncul di `/workspace/projects` &
  smart button order.
- **Cuti/Lembur** yang diajukan employee muncul di **HR Attendance** (pending) &
  di **Isianku** employee; setelah approve, status sama di kedua tempat.
- **Cashbook**: saldo akun = opening + Σ(pemasukan − pengeluaran).
- **Role** yang diubah di Settings → tercermin di menu saat login ulang.

---

## 10. UI Quality Checklist

- [ ] Spacing & alignment konsisten antar kartu/tabel.
- [ ] Tipografi & hierarki jelas (judul/sub/teks).
- [ ] Hover state pada kartu/baris/tombol.
- [ ] Focus state (keyboard Tab) terlihat (ring).
- [ ] Loading state (jika ada) & **empty state** muncul saat data kosong/filter.
- [ ] Error/validasi form tampil jelas.
- [ ] Mobile: tidak ada horizontal-scroll tak disengaja; tombol bisa di-tap.
- [ ] Teks panjang tidak overflow (truncate).
- [ ] Modal panjang bisa di-scroll; Esc menutup.
- [ ] Chart terbaca di light **dan** dark mode.

---

## 11. Bug Reporting Format

```
## [Judul singkat bug]
Page:
Route:
Role:
Device / Viewport:
Browser:
Steps to Reproduce:
  1.
  2.
Expected Result:
Actual Result:
Screenshot:
Severity: Critical | High | Medium | Low | Cosmetic
Notes:
```
**Severity:**
- **Critical** — crash/blank, data hilang, role bisa akses terlarang.
- **High** — fitur inti tidak jalan (CRUD/flow gagal).
- **Medium** — fitur sekunder/edge case salah.
- **Low** — minor, ada workaround.
- **Cosmetic** — visual/teks.

---

## 12. QA Checklist Summary

- [ ] Semua role di-login & menu sesuai matrix (§8)
- [ ] Semua route utama dibuka tanpa error
- [ ] Forms (create/edit/validasi/cancel) diuji
- [ ] Tables (sort/pagination/empty/row-click) diuji
- [ ] Kanban (move + persist) diuji (Pipeline/Contacts/Products/Recruitment)
- [ ] Dashboard (Owner/PM) diuji
- [ ] Akses role (boleh/ditolak) diuji
- [ ] Responsive (desktop/tablet/mobile) diuji
- [ ] Dark mode (toggle + persist + keterbacaan) diuji
- [ ] E2E flows A–H diuji
- [ ] Command palette ⌘K diuji
- [ ] Tidak ada error di Console
- [ ] `npm run build` sukses · `npm run lint` 0/0

---

## 13. Known Limitations (mock / butuh backend)

> Ini **bukan bug** — sudah didesain sebagai mock. Jangan dilaporkan sebagai FAIL.

- **Auth/Password** tidak divalidasi (login pilih nama saja). 🔌 backend.
- **Quote/Invoice:** Print/PDF, Send email, **Create Payment → Stripe** = mock
  (ada catatan 🔌 di halaman).
- **Finance Cashbook:** sumber data = mock seed (nyata: GSheet/DB), e-Faktur,
  auto-import invoice paid = 🔌 backend. **Real Margins** = data agregat mock.
- **AI Assistant** = jawaban **rule-based mock**, bukan LLM nyata.
- **Settings → Reset password** = stub; perubahan **role** berlaku saat login ulang;
  edit nama member belum tercermin di **semua** komponen lama (mis. beberapa
  resolusi nama via fixtures) — hanya login/topbar/self yang pasti update.
- **Dua jalur spawn project**: Deal Closed Won **dan** Order Confirm (template) —
  keduanya hidup, bisa membuat 2 project bila keduanya dipakai untuk transaksi yang
  sama. (Keputusan: bisa disatukan nanti.)
- **Data = localStorage** per browser. Bersihkan via DevTools untuk reset.
- **Integrasi** (HubSpot, Discord/Slack, Google Calendar), **notifikasi realtime**,
  **timesheet tracker** = 🔌 backend (belum ada).
- **i18n campur** (modul produk/CRM English, internal Indonesia) = **disengaja**.

---

## 14. Final Recommendation

**Cek pertama (smoke test, ~15 menit):** login Founder → buka semua menu → tidak
ada blank/crash → Console bersih.

**Area paling rawan bug (prioritaskan):**
1. **Pipeline** (graduation Lead→Deal→Won, edit/hapus, automasi spawn).
2. **Quote-to-Cash** (confirm→order→invoice→project) — banyak relasi.
3. **RBAC** (akses per role; coba akses URL terlarang).
4. **Persistensi** (refresh setelah CRUD/move — data harus tetap).
5. **Approvals & HR Attendance** (alur cuti/lembur dua arah).

**Urutan testing terbaik:** §8 (RBAC per role) → §7 (E2E flows A–H) → §5/§6
(page & feature) → §6 (responsive + dark mode) → §9 (konsistensi data).

**Blocker sebelum lanjut development backend** (harus PASS):
- Tidak ada role yang bisa akses halaman terlarang.
- Flow A, B, C jalan utuh tanpa crash.
- CRUD inti (Contacts, Pipeline, Cashbook, Approvals) persist setelah refresh.
- `npm run build` & `npm run lint` hijau.
- Tidak ada error Console di happy-path.

> Setelah QA ini PASS, frontend siap di-handoff ke **agent backend**
> (kontrak lengkap: `../BACKEND-HANDOFF.md`).
