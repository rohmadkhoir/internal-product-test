# Altab — Penjelasan Flow Detail (versi mudah)

> Dokumen khusus untuk 3 fitur yang flow-nya sering bikin bingung:
> **Sales & Billing**, **Finance Real Margin**, dan **Workspace**.
> Ditulis runtut langkah-per-langkah + "apa yang terjadi di balik layar".
>
> Catatan: tanda 🔌 = bagian yang butuh **backend** (belum jalan beneran, masih
> simulasi di frontend). Tanda ✅ = sudah jalan penuh di frontend (mock store).

---

## BAGIAN 1 — SALES & BILLING (alur uang masuk)

### Gambaran besar (1 kalimat)
> Lead → jadi Deal → menang → **Quote** (penawaran) → **Order** (deal jadi) →
> **Invoice** (tagihan) → **Payment** (uang masuk).

Bayangkan seperti jualan jasa: kamu **menawarkan harga**, klien **setuju**, kamu
**kirim tagihan**, klien **bayar**. Tiap langkah itu jadi satu "dokumen" yang
saling terhubung (dokumen berikutnya lahir dari dokumen sebelumnya).

### Langkah demi langkah

**1. Deal "Closed Won" (di Pipeline)** ✅
- Saat sebuah Deal kamu geser ke stage **Closed Won**, sistem otomatis:
  - menandai contact/company jadi **client**,
  - memicu pembuatan **Project** (kalau produknya punya template), dan
  - menyiapkan draft **DP invoice** (tagihan uang muka).
- *Di balik layar:* Deal menyimpan `companyId`, `contactId`, dan `amount`. Data
  ini yang "diwariskan" ke Quote/Order/Invoice supaya tidak perlu ketik ulang.

**2. Quote (Penawaran harga)** ✅
- Quote = surat penawaran. Isinya **line items** (daftar produk/jasa + qty +
  harga + diskon + pajak).
- Tiap baris mengambil data dari **Products** (harga & pajak default), tapi bisa
  kamu ubah manual.
- Status Quote: `draft → sent → accepted / declined / expired`.
- Angka yang dihitung otomatis: `subtotal`, `tax`, `total`.
- *Kenapa penting:* Quote yang **accepted** itulah yang boleh "naik kelas" jadi Order.

**3. Order (Pesanan resmi)** ✅
- Order lahir dari Quote yang diterima (`sourceQuoteId` menunjuk ke Quote asal).
- Saat Order dikonfirmasi, kalau produknya `createOnOrder = true`, sistem
  **spawn Project** dari template produk (`projectId` terisi). Inilah jembatan
  Sales → Workspace (lihat Bagian 3).
- Status Order: `open → fulfilled / cancelled`.

**4. Invoice (Tagihan)** ✅
- Invoice lahir dari Order (`orderId`). Satu Order bisa punya **beberapa**
  Invoice karena ada **termin pembayaran**:
  - `dp` = uang muka (di depan),
  - `milestone` = per tahap pekerjaan,
  - `final` = pelunasan,
  - `full` = bayar penuh sekali.
- Field uang: `subtotal`, `tax`, `total`, `amountPaid`.
- Status pembayaran: `draft → sent → partial → paid`, atau `overdue` kalau lewat
  `dueDate` dan belum lunas.
- *Aturan turunan:* `paid` kalau `amountPaid >= total`; `partial` kalau sebagian;
  `overdue` kalau `dueDate < hari ini` dan belum `paid`.

**5. Payment (Pembayaran)** ✅
- Payment = bukti uang masuk untuk sebuah Invoice (`invoiceId`).
- Field: `amount`, `method` (card/bank/ewallet), `reference`, `date`.
- Saat Payment dicatat, `amountPaid` di Invoice bertambah → status Invoice
  ikut berubah otomatis (partial/paid).
- 🔌 *Backend:* verifikasi pembayaran asli (payment gateway / rekonsiliasi bank)
  belum ada — di frontend ini kita catat manual.

### Diagram rantai data
```
Deal ──(Closed Won)──▶ Quote ──(accepted)──▶ Order ──▶ Invoice ──▶ Payment
  │                      │                     │          │           │
companyId            line items          sourceQuoteId  orderId    invoiceId
amount               subtotal/tax/total  projectId      termin     amount
                                         (ke Workspace)  amountPaid method
```

### Pertanyaan yang sering muncul
- **"Kenapa harus lewat Quote dulu, nggak langsung Invoice?"**
  Supaya ada jejak negosiasi harga & persetujuan klien. Invoice tanpa Quote =
  tagihan tanpa kesepakatan.
- **"Satu Order kok bisa banyak Invoice?"**
  Karena termin. Proyek Rp100jt bisa ditagih 30% DP + 40% milestone + 30% final.
- **"Apa yang benar-benar otomatis?"** Perhitungan subtotal/pajak/total,
  perubahan status invoice saat ada payment, dan spawn Project dari Order.

---

## BAGIAN 2 — FINANCE: REAL MARGIN (untung beneran)

### Pertanyaan inti yang dijawab fitur ini
> "Dari proyek/klien ini, kita **untung berapa sebenarnya** setelah dikurangi
> semua biaya?"

Margin "real" = bukan cuma harga jual dikurang harga modal produk, tapi
**pendapatan dikurangi SEMUA biaya yang nempel** (gaji tim yang ngerjain,
biaya freelance, pengeluaran operasional terkait).

### Data diambil dari mana?

| Komponen | Sumbernya | Dipakai untuk |
| :-- | :-- | :-- |
| **Revenue (pendapatan)** | Invoice yang sudah `paid` / nilai Order | Pembilang margin |
| **Product cost (modal)** | `cost` di tiap Product (line item) | Biaya barang/jasa langsung |
| **Labor cost (gaji)** | Payroll + jam kerja tim di Project/Task (Workspace) | Biaya tenaga kerja yang dialokasikan ke proyek |
| **Freelance cost** | Modul Freelancers (kontrak/pembayaran) | Biaya tenaga luar |
| **Operational/expense** | Cashbook (pengeluaran kas) | Biaya operasional terkait |

### Rumus sederhana
```
Gross margin   = Revenue − Product cost
Real margin    = Revenue − (Product cost + Labor + Freelance + Expense terkait)
Margin %       = Real margin ÷ Revenue × 100
```
- `productMargin(p)` (yang ada di katalog) = versi **kasar**: `(price − cost) / price`.
  Itu cuma indikasi per-produk, **bukan** real margin proyek.
- Halaman **Finance → Margins** menggabungkan semua komponen di tabel di atas
  untuk menghitung real margin per proyek/klien.

### Untuk apa angka ini dipakai?
1. **Keputusan harga** — kalau real margin tipis/minus, harga jual atau scope
   harus dievaluasi.
2. **Pilih klien/proyek** — fokus ke yang marginnya sehat.
3. **Kontrol biaya tim** — kalau labor cost makan margin, berarti estimasi jam
   atau alokasi orang perlu diperbaiki.

### Alur datanya (ringkas)
```
Invoice (paid) ─────────────▶ Revenue
Product.cost (line items) ──▶ Product cost
Workspace jam kerja + Payroll ▶ Labor cost      ┐
Freelancers (pembayaran) ─────▶ Freelance cost   ├─▶ Real Margin per proyek
Cashbook (expense) ───────────▶ Operational cost ┘
```
- ✅ Frontend sudah menampilkan struktur & perhitungan dari mock store.
- 🔌 Backend: alokasi jam kerja → biaya gaji secara akurat (timesheet resmi)
  dan tarik data payroll real masih perlu integrasi.

---

## BAGIAN 3 — WORKSPACE (tempat tim mengerjakan pekerjaan)

### Gambaran besar
Workspace = "ruang kerja harian tim". Dari sini member **check-in**, lihat
**tugas hari ini**, dan menggarap **Project & Task**. Manajer memantau lewat
**PM Dashboard**, **Capacity**, dan **Approvals**.

### 3.1 Today + Daily Check-in ✅
- **Check-in** = absen + niat kerja hari ini (WIB). Sekali per hari.
- **Today** = ringkasan: tugas due hari ini, yang overdue, dan progress.
- *Di balik layar:* check-in tersimpan per tanggal (`todayWIB()`), jadi dasar
  data kehadiran & laporan harian.

### 3.2 Projects + Tasks ✅
- **Project** punya lifecycle 7 stage (dari brief sampai selesai).
- **Task** menempel ke Project, punya status, assignee, estimasi jam, prioritas.
- **Dari mana Project muncul?** Dua jalan:
  1. Dibuat manual di Workspace, atau
  2. **Lahir otomatis dari Sales** — saat Order produk ber-`template` dikonfirmasi,
     `spawnProjectFromTemplate` membuat Project + Task dari template produk.
     (Ini jembatan Bagian 1 → Bagian 3.)
- *Kenapa estimasi jam penting?* Jam kerja inilah yang nanti dipakai untuk
  **labor cost** di real margin (Bagian 2).

### 3.3 Approvals ✅
- Member **mengajukan** sesuatu (mis. cuti, lembur, pengeluaran).
- HR/Founder **approve/reject**.
- Approval yang disetujui bisa memicu efek lain (mis. lembur disetujui →
  masuk catatan, cuti disetujui → kapasitas berkurang).

### 3.4 PM Dashboard & Capacity (untuk manajer) ✅
- **PM Dashboard** = pantau beban proyek, tugas telat, status tim.
- **Capacity** = lihat siapa overload/underload berdasarkan jam tugas vs jam
  tersedia. Dasar untuk reassign pekerjaan.

### Alur sehari di Workspace (contoh)
```
Pagi:    Member check-in ──▶ buka Today (lihat tugas due)
Siang:   Garap Task di Project ──▶ update status & jam
Kalau perlu: ajukan Approval (cuti/lembur) ──▶ HR approve
Manajer: pantau PM Dashboard + Capacity ──▶ reassign kalau ada yang overload
Dampak:  jam kerja & payroll ──▶ jadi labor cost di Finance Real Margin
```

### Hubungan Workspace dengan modul lain
- **Sales → Workspace:** Order confirm → Project otomatis.
- **Workspace → Finance:** jam kerja tim → labor cost → real margin.
- **Workspace → People/HR:** check-in & approval → kehadiran, cuti, lembur.

---

## Ringkasan satu layar

| Fitur | Intinya | Otomatis (✅) | Butuh backend (🔌) |
| :-- | :-- | :-- | :-- |
| Sales & Billing | Quote→Order→Invoice→Payment | hitung total, status invoice, spawn project | verifikasi pembayaran asli |
| Finance Real Margin | untung setelah semua biaya | struktur & rumus margin | timesheet & payroll real |
| Workspace | tempat tim kerja harian | check-in, task, spawn dari sales | notifikasi real-time |
```
Sales (uang masuk)  ──▶  Workspace (pekerjaan dikerjakan)  ──▶  Finance (untung dihitung)
        ▲                                                              │
        └──────────────────── data klien & nilai deal ────────────────┘
```
