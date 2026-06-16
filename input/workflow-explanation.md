# Altab — Penjelasan Workflow per Fitur

**Tanggal:** 2026-06-14 · Bahasa sengaja dibuat sederhana (untuk owner, bukan engineer).
**Status legend:** ✅ sudah jalan (mock) · 🟡 sebagian/mock dangkal · 🔵 rencana (akan dibangun di fase revisi) · 🔌 butuh backend.

> Dokumen ini menjawab semua pertanyaan "jelaskan workflow / kenapa / gimana" di
> `Revision-agent-frontend.md`. Akses tiap fitur mengikuti matrix baru (sudah
> diterapkan di `lib/permissions.ts`).

---

## 1. Owner Dashboard (gabungan Executive + Sales overview) — *founder*

**Kenapa digabung?** Dua dashboard lama (Executive & Sales overview) dua-duanya
untuk pemilik bisnis. Memisah hanya bikin owner pindah-pindah halaman. → ✅ (Fase 2)
**sudah digabung** jadi satu **Owner Dashboard** (`/executive`, founder-only;
`/dashboard` redirect ke sini) + forecast & recent activity.

**Isi & dari mana datanya (semua dari data yang sudah ada):**
| Kartu/angka | Diambil dari |
|---|---|
| Revenue (terbayar) | Invoices (`financeDataStore`) → jumlah `amountPaid` |
| AR / Outstanding | Invoices → `total − amountPaid` (yang belum lunas) |
| Forecast pipeline | Deals (`dealsDataStore`) → amount × probability |
| Deal aktif & Won | Deals per stage |
| Lead masuk & idle | Leads (`leadsDataStore`) + SLA idle >7 hari |
| Proyek aktif | WorkProjects (`odamaDataStore`) stage ≠ closed |
| Kapasitas tim | Workload member vs alokasi |

**Alur:** owner buka dashboard → lihat ringkasan uang (revenue/AR), penjualan
(forecast/deal), delivery (proyek), tim (kapasitas) dalam satu layar → klik angka
untuk loncat ke modul terkait. **Tidak ada input di sini** — murni cermin data.

---

## 2. CRM — Contacts & Companies — *sales, lead_pm, hr, founder*

**Kenapa tidak disatukan? Bisa, dan sebaiknya disatukan** (model seperti Odoo):
- **Company** = sebuah "contact" bertipe **perusahaan**.
- **Orang** (PIC) = "contact" bertipe **individu** yang menempel ke sebuah company.
- Jadi satu modul **Contacts** menampung keduanya; perusahaan punya daftar orang
  di dalamnya. 🔵 (rebuild di Fase 1)

**Sales input yang mana dulu?** **Company dulu**, lalu tambahkan orang ke dalamnya.
Tapi sistem tetap boleh bikin orang lepas dulu → assign ke company belakangan
(supaya tidak kaku saat lead masuk cuma berupa nama orang).

**Relasi:** Deal/Quote/Invoice menunjuk ke `companyId` + `contactId`. Maka di
halaman detail Company bisa muncul "smart info": jumlah deal, nilai penjualan,
invoice, piutang — semua ditarik dari modul terkait. ✅ data relasinya sudah ada,
🔵 tampilan record view-nya dibangun di Fase 1.

**Status sekarang:** ✅ Contacts & Companies CRUD jalan (terpisah). 🔵 akan
digabung + record view (tab: Contacts/Sales/Accounting/Notes + log aktivitas).

---

## 3. CRM — Products → Project Template → Tasks — *sales, lead_pm, founder*

**Ide besar:** produk bukan sekadar daftar harga. Tiap **produk jasa** menyimpan
**template proyek** (daftar task standar). Saat produk **terjual** (jadi order),
sistem **otomatis membuat proyek** dari template itu. 🔵 (Fase 1)

**Alur berjenjang:**
```
Katalog Produk → Detail Produk (harga, pajak, kategori, + Project Template)
   → Template Proyek (daftar task standar: brief → mockup → copy → visual)
      → saat order dikonfirmasi → Project baru dibuat dari template
```
**Sinkron ke:** Orders (saat jual), Projects (auto-spawn), Quotes (item harga).

**Status sekarang:** ✅ (Fase 1) Products = **catalog kanban per kategori** + detail
produk dengan **editor Project Template** + **"Create project from template"**.
✅ (Fase 3) **auto-spawn saat Order di-Confirm** sudah tersambung — Order pakai
`Product.template` line-nya untuk membuat project + task. (Catatan: jalur **Deal
Closed Won** juga masih spawn project+DP invoice terpisah — dua jalur berdampingan,
bisa disatukan nanti.)

---

## 4. CRM — Activity — *sales, lead_pm, founder*

**Permintaan:** jadikan **tabel** supaya bisa **search & filter**. 🔵 (Fase 1)

**Workflow:** tiap interaksi (lead dibuat, deal pindah stage, invoice dibayar,
catatan) tercatat sebagai baris activity. Tabel: Tanggal · Tipe · Subjek ·
Terkait (deal/company) · Owner. Filter per tipe/owner/tanggal + search teks.
**Status:** 🟡 sekarang tampil sebagai timeline; akan diubah ke tabel.

---

## 5. Sales — Pipeline (Leads → Deals) — *sales, founder*

**Sudah dirombak** jadi satu pipeline dua tahap (graduation):
- **Leads** = penyaringan: `new → contacted → qualified → disqualified`.
- Saat **Qualified** → otomatis lahir **Deal** (mulai di Proposal).
- **Deals** = penutupan: `proposal → negotiation → closed won → closed lost`.
- **Closed Won** = jadi client → otomatis spawn Project + draft DP invoice. ✅

**Revisi UI:** ✅ (Fase 2) tombol switch **Board/List** sudah dipindah sebaris
dengan switch **Leads/Deals** — kiri = Leads|Deals, kanan = ikon Board|List.

**Edit/Delete kartu:** ✅ (Fase 2) klik kartu Lead → form edit (ubah company/
contact/channel/budget/theme) + **Hapus**. Klik kartu Deal → modal edit (nama/
amount/probability/stage/close date) + **Hapus**. Pindah stage tetap via drag/dropdown.

---

## 6. Sales — Proposal (dan sinkron dengan Pipeline) — *sales, lead_pm, founder*

**Apa itu:** dokumen penawaran formal yang dikirim ke client; punya status
e-sign: `draft → sent → viewed → signed`. ✅ (mock)

**Sinkron dengan pipeline — ✅ SUDAH (Fase 2):**
1. Saat buat proposal, bisa **link ke deal** (dropdown) → company/nilai ter-prefill.
2. Kartu **deal menampilkan badge status proposal** (draft/sent/viewed/signed).
3. Saat proposal **signed** → deal tertaut otomatis **Closed Won** (memicu project +
   DP invoice). Terverifikasi: signed → deal s_won + invoice baru.

Implementasi via `Proposal.dealId` + `proposalsDataStore → dealsDataStore.setDealStage`.

---

## 7. Sales — Sales Analytics — *sales, lead_pm, founder*

**✅ SUDAH (Fase 2):**
- **KPI cards atas:** Quotations, Orders, Revenue, Average Order.
- **Grafik tengah:** Monthly Sales (line chart, revenue per bulan dari orders).
- **Tabel:** Top Quotations & Top Sales Orders (Customer · Salesperson · Revenue).
- **Funnel lead** (channel concentration, konversi, disqualify-reason) tetap di bawah.

**Dari mana datanya:** Quotes/Orders (service) + Deals + Leads.

---

## 8. Sales & Billing — Quote → Order → Invoice → Payment — *sales, founder*

**Workflow lengkap (quote-to-cash):**
```
Quote (penawaran harga)
  → konfirmasi → Sales Order (pesanan)
     → Create Invoice (penuh / DP/termin)
        → Payment (lunas/parsial)
```
**Detail tiap dokumen (rencana record view gaya Odoo):** 🔵 (Fase 3)
- **Quotes:** list view (No · Tanggal · Customer · Salesperson · Total · Status) +
  footer total. Klik → detail dengan smart buttons (Projects, Invoices) + tombol
  **Create Invoice / Send / Preview / Cancel**.
- **DP (Down Payment):** order bisa menagih uang muka dulu (mis. 50%), sisanya
  ditagih kemudian. (Sudah dipakai di automasi Closed Won → DP invoice.)

**Sinkron ke:**
- **Pipeline:** Quote lahir dari deal.
- **Projects:** order/Closed Won → spawn project.
- **Finance:** invoice & payment masuk ke **Cashbook** + metrik AR.
- **Client Portal:** client lihat status invoice/proyeknya.

**🔌 Backend:** `Create Invoice → Print/PDF`, `Send → email client`,
`Create Payment → Stripe`. Frontend siapkan tombol + status mock, ditandai jelas.

**Status sekarang:** ✅ (Fase 3) Quotes & Orders kini **writable** dengan **record
view + smart buttons**. Quote: Send · **Confirm → Sales Order** · **Create Invoice
(DP 50%/penuh)** · Preview(mock) · Cancel. Order: **Confirm → buat project dari
template** + Create Invoice + Invoiced vs Total. Invoice/Payment list sudah ada.
🔌 Sisa backend: Print/PDF, Send email, Create Payment → Stripe.

---

## 9. Workspace — Today + Daily Check-in (digabung) — *semua member*

**✅ (Fase 4) Digabung** jadi satu **Home** (`/workspace`): status check-in +
**"Isianku"** (standup/lembur hari ini + cuti pending) + todo. Nav "Daily Check-in"
dihapus (form dibuka dari tombol).

**3 jenis isian harian:**
| Isian | Maksud |
|---|---|
| **Daily Standup** | apa yang dikerjakan hari ini |
| **Lembur (Overtime)** | pengajuan jam lembur |
| **Cuti (Leave)** | pengajuan cuti |

**"Data ini muncul di mana supaya bisa diedit/hapus sendiri?"** ✅ (Fase 4)
Di **Home → "Isianku"**: standup/lembur hari ini (bisa **hapus**) + cuti pending
(bisa **edit & hapus**). Setelah di-approve HR, status terkunci.

**Pertanyaan HR-mu, jawabannya:** ✅ (Fase 4) — halaman baru **HR Attendance**
(`/hr-attendance`, akses HR & Founder):
- **HR merekap standup** → tabel rekap standup, **filter member & bulan**.
- **HR acc lembur** → kartu "Lembur menunggu approval" → approve/reject (lembur kini
  ber-status pending).
- **HR acc cuti** → kartu "Cuti menunggu approval" → approve/reject.

> Catatan: clock-in/out **timesheet tracker** (timer billable per proyek) = fitur
> lebih berat, sebagian 🔌 backend — belum dibuat.

---

## 10. Workspace — Projects + My Tasks (digabung) — *semua (scoped)*

**Akses semua member.** ✅ (Fase 4) digabung jadi satu surface **"Projects & Tasks"**
(tab Projects | My Tasks); My Tasks discoped ke task milik user.

**Workflow:**
- **Projects (kanban):** kolom stage proyek (mis. To Do → In Progress → Done →
  Cancelled), kartu = proyek (client, jumlah task, jam, assignee, progress).
- Klik proyek → **detail proyek**: info client, PM, planned date, tab
  (Description/Settings/Invoicing), daftar task, log aktivitas, smart buttons
  (Tasks x/y, Timesheets, Invoices). 🔵 record view.
- **My Tasks:** task yang ditugaskan ke saya → ubah status (To Do→Doing→Done).
  Progress proyek dihitung dari rasio task selesai.

**Sinkron:** Project lahir dari order/Closed Won; task progress → progress proyek
→ tampil di PM Dashboard & Client Portal.

**Status sekarang:** ✅ WorkProject/WorkTask kanonik sudah ada (kanban + detail +
CRUD task). 🔵 penggabungan surface + record view gaya baru + scoping per-user.

---

## 11. Workspace — Approvals — *ajukan: semua · approve: hr, founder*

**✅ (Fase 4) Sudah jadi tabel** search + filter (status/tipe) + CRUD.

**Workflow:**
- **Semua member** bisa **mengajukan** (cuti, lembur, reimburse, dll) → CRUD
  miliknya sendiri selama masih *pending*.
- **HR & Founder** melihat antrian → **approve/reject** (+ catatan). Hanya mereka
  yang melihat tombol keputusan.
- Tabel: Tanggal · Pemohon · Tipe · Nilai · Status · Aksi. Filter per tipe/status.

**Status sekarang:** ✅ (Fase 4) Tabel: **semua member ajukan** (+ edit/hapus
pengajuan pending sendiri); **approve/reject hanya HR & Founder**. Search +
filter status/tipe. (Cuti/lembur pindah ke HR Attendance.)

---

## 12. Manage — PM Dashboard — *hr, lead_pm, founder*

**Untuk:** memantau seluruh delivery. **Isi:** proyek per stage, beban kerja
(workload) tiap member, proyek telat/at-risk, task overdue, ringkasan kapasitas.
**Sinkron:** WorkProjects + WorkTasks + capacity. **Status:** ✅ ada (mock).
🔵 hanya penyesuaian akses + penjelasan (sudah diterapkan).

---

## 13. Manage — Capacity & Team — *hr, lead_pm, founder*

**Capacity:** bandingkan **beban** tiap member (jam task aktif) vs **kapasitas**
(jam tersedia) → tahu siapa over/under-load → dasar penugasan & rekrut.
**Team:** direktori anggota (role, title, beban, kontak).
**Sinkron:** WorkTasks (beban), Recruitment (kalau kurang orang). **Status:** ✅
ada (mock); 🔵 hanya akses + penjelasan.

---

## 14. Manage — Performance, Onboarding, Recruitment — *founder, hr*

- **Performance:** OKR/KPI per member/periode. ✅ (Fase 5) **CRUD ada** — "Tambah
  OKR" (objective + key results) + hapus (Founder & HR).
- **Onboarding:** checklist Day1–90 per hire. ✅ (Fase 5) **CRUD ada** — "Tambah
  hire" (checklist standar auto) + hapus journey (Founder & HR).
- **Recruitment (ATS):** kandidat kanban `applied → screened → challenge →
  interview → offer → hired/rejected`. ✅ ada CRUD (tambah kandidat, pindah stage).

**Sinkron:** Recruitment hired → bisa jadi Team member + Onboarding; Performance →
evaluasi di Team.

---

## 15. Manage — Freelancers — *lead_pm, founder, hr*

**Untuk:** direktori freelancer (skill, rate, ketersediaan, riwayat proyek) untuk
nambah kapasitas saat tim internal penuh. ✅ (Fase 5) **CRUD ada** (add/edit/hapus,
gated Founder & Lead PM; HR view). **Sinkron:** Capacity (overflow), Projects.

---

## 16. Knowledge — SOP Library — *view: semua · CRUD: founder, hr*

**Untuk:** pusat SOP/panduan kerja. Semua karyawan **baca**; hanya **Founder & HR**
yang **buat/edit/hapus**. ✅ (Fase 5) CRUD ada & **tombol hanya muncul untuk
Founder/HR** (terverifikasi: designer tidak melihat tombol "SOP baru").

---

## 17. Client Portal — *client*

**Untuk:** jendela client melihat proyeknya tanpa masuk ke sistem internal.
**Isi:** daftar proyek si client (progress, milestone, status), invoice & status
bayar, dokumen/approval dari sisi client. **CRUD:** client umumnya **read** +
aksi terbatas (approve milestone, komentar, upload brief). 🔵 detail CRUD di-spek
saat fase terkait. **Sinkron:** Projects (scoped by `clientId`), Invoices.
**Status:** ✅ portal ada (proyek client tampil); 🔵 CRUD client diperjelas.

---

## 18. Settings — *founder*

**Untuk Founder:** ✅ (Fase 7) tab **Members** — kelola **role / username / email**
member (berlaku saat login berikutnya) + **Reset password** (🔌 stub; auth & DB
tetap backend).
**Untuk member biasa:** ✅ tab **Profil saya** — ganti **foto profil** sendiri (URL
gambar; upload file = 🔌 backend). Avatar langsung tampil di topbar.
**Status:** ✅ Settings fungsional (members writable via `membersDataStore`).

---

## 19. Finance — Cashbook + Real Margins — *finance, founder*

Fitur **baru** (dari `finance.json`). ✅ (Fase 6) — akses Finance & Founder.

**A. Cashbook (Buku Besar) — ✅ CRUD:**
- Multi-akun: Kas Kecil (RTK), Mandiri, BCA PT, BCA (IDR), Jenius (IDR), Paypal
  (USD), Contra (USD).
- Tiap baris: Tanggal · Keterangan · Nama Akun · Pemasukan (IDR/USD) ·
  Pengeluaran (IDR/USD) → **saldo berjalan per akun** + Total IDR/USD.
- Saldo awal + filter per **bulan + akun**. CRUD transaksi (add/edit/hapus).
  🔌 sumber data nyata (GSheet/DB) + auto-import invoice dibayar = backend.

**B. Real Margins (pivot) — ✅:**
- Tabel silang **Proyek × (Costs vs Revenues)** dalam Rupiah, baris **Margin** +
  kolom **Total**. (Data agregat; realtime = 🔌 backend.)

---

## Ringkasan: apa yang benar-benar JALAN vs MASIH TAMPILAN

| Sudah fungsional (mock, data persist) | Masih tampilan / belum lengkap |
|---|---|
| Pipeline Leads→Deals + automasi Won→project+DP invoice | Quote/Order record view + Create Invoice/Send/Payment (🔌) |
| CRM Contacts/Companies/Products CRUD | Contacts+Companies merge + record view |
| Recruitment ATS CRUD | Performance / Onboarding / Freelancer (belum CRUD) |
| WorkProjects/Tasks kanban + CRUD | Projects record view + scoping per-user |
| Approvals ajukan+decide | Approvals tabel CRUD + filter |
| Check-in standup/lembur/cuti | Edit/hapus isian sendiri + HR recap |
| Invoices/Payments list | Finance Cashbook + Real Margins (belum ada) |
| Dashboards (exec/sales/PM) | Owner Dashboard (merge) |
| RBAC per-halaman (BARU, sudah jalan) | Settings (role/user/password = 🔌) |

> Inti jujurnya: **alur bisnis dan data relasinya sudah hidup** (lead→deal→project→
> invoice→payment, dengan RBAC ketat). Yang banyak "masih tampilan" adalah
> **record view gaya Odoo**, **beberapa CRUD admin**, dan **integrasi backend**
> (email, PDF, Stripe, auth). Itu yang dikerjakan di Fase 1–7.
