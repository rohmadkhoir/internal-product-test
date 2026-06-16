# Altab Frontend — Fix List

**Tanggal:** 2026-06-14 · Diurutkan: Critical → High → Medium → Low.
Disaring untuk **frontend-only** (backend di luar cakupan; ditandai 🔌).

> **✅ RESOLVED (2026-06-14, di-verify browser):**
> **C1** navigasi mobile (drawer overlay + tombol Menu) · **C2** dead-button CRM
> di-disable + label "(segera)" (full CRUD = follow-up) · **C3** Deals drag persist
> via `dealsDataStore` · **C4** dummy `delta` dihapus + `/dashboard` rename
> "Sales Overview" + "Avg deal" → `COMPANY.avgDealUSD` · **H1** label "Projects"
> ganda → "Delivery Board" · **H2** route leak `/settings` & `/approvals` di-`Guarded`.
> Build hijau.
>
> **✅ RESOLVED batch 2 (High):**
> **H3** `ConfirmDialog` reusable + **Delete-with-confirm** untuk Task/Project/Proposal
> (NFR §9.2 aksi destruktif terkonfirmasi); store: `deleteTask/deleteProject/
> deleteProposal/deleteCandidate`. **H6** `DataTable` kini support **sort header**
> (`sortable`/`sortValue`) + **pagination** (`pageSize`); diaktifkan di Team
> Overview & Invoices (terverifikasi: pager 1/3, sort workload, delete+confirm).
> **H4** persistensi: Deals kini via store (C3) → konsisten; CRM read-only (aman).
> **H5** stub: Settings di-disable (C2), reminder invoice sudah mock-toast.
>
> **✅ RESOLVED batch 3 (CRM CRUD + Edit + Medium):**
> **C2 penuh** — CRM **create/edit/delete** (Contacts/Companies/Products) via
> `crmDataStore` + form modal + ConfirmDialog (terverifikasi: create persist).
> **H3 Edit** — TaskFormModal & ProjectFormModal kini punya **edit mode**; tombol
> Edit di detail page. **M3** dead code dihapus (`hasWorkRole`, `isManager`,
> Altab `Notification` type+fixture). **M5** code-splitting (`manualChunks`:
> recharts/react/forms) → tak ada chunk >500 kB (main app 288 kB). Sort+pag
> diaktifkan di Contacts/Companies/Products juga.
> **Handoff:** `BACKEND-HANDOFF.md` dibuat (kontrak API/types/RBAC/seam).
>
> **✅ RESOLVED batch 4 (Merge + Medium):**
> **MERGE besar** — Altab `Project`/`Task` duplikat dihapus → `WorkProject`/
> `WorkTask` kanonik (legacy `/projects` → redirect). **M4 ESLint** — config flat
> + `lint` script; **`npm run lint` = 0 error, 0 warning** ✓. **M5** code-split
> (done). **M8** form check-in responsif (stack di mobile).
>
> **Keputusan terdokumentasi (bukan defect):**
> - **M1 (i18n):** split bahasa **disengaja** — modul **product/CRM = English**
>   (klien internasional via Dribbble), **workspace internal = Indonesia** (tim
>   lokal). i18n per-user = enhancement masa depan.
> - **M2 (branding):** brand user-facing **"Altab by Odama" sudah benar** (Odama=
>   perusahaan, Altab=platform). Sisa `odama` hanya identifier kode internal
>   (`useOdamaStore`, folder `pages/odama/`) — cosmetic, nol dampak user; rename ditunda.
> - **M6 (3 dashboard):** role-scoped (Executive/Sales/PM) — dipertahankan.
>
> **✅ RESOLVED batch 5 (M7 a11y pass):**
> - **Keyboard-accessible kanban** — `<select>` "Pindahkan ke…" per kartu di
>   board Lead/Deal/Recruitment (alternatif drag, WCAG 2.1.1); verified memicu
>   otomasi Won.
> - **Modal** — focus-trap + return-focus + ESC + `aria-labelledby/describedby`.
> - **Skip-to-content link** ("Lewati ke konten" → `#main-content`).
> Build + `npm run lint` (0/0) hijau.
>
> **Sisa a11y (rekomendasi sebelum produksi):** asosiasi `<label htmlFor>`
> programatik di semua form + **audit WCAG 2.1 AA manual + screen-reader testing**.
>
> **✅ RESOLVED batch 6 (Pipeline merge — Leads + Deals → satu pipeline):**
> Model **graduation** (atas permintaan user; membalik keputusan "tidak di-merge").
> Nav tunggal **"Pipeline"** (`/pipeline`, tab Leads\|Deals, URL `?tab=`); `/leads`
> & `/deals` redirect masuk.
>
> **✅ FIX batch 6b (stage split — hilangkan stage dobel):** user menemukan
> Lead & Deal punya stage identik (redundan). Diperbaiki jadi **tugas terpisah**:
> - **Lead = penyaringan saja:** `new → contacted → qualified → disqualified`
>   (tipe `LeadStatus` diciutkan; Lead **tidak lagi punya "won"**).
> - **Deal = penutupan saja:** `proposal → negotiation → closed won → closed lost`
>   (pipeline fixture diciutkan; seed deal s_lead/s_qualified di-remap ke s_proposal).
> - **Graduation pindah ke Qualified** (bukan Won): Lead → Qualified ⇒ Deal lahir
>   di **Proposal** (`leadId`, badge "↗ dari lead"). Deal → **Closed Won** ⇒ client +
>   Project + DP invoice (sekali). "Lost-reason" → "disqualify-reason".
> Verified browser: kolom Lead = New/Contacted/Qualified/Disqualified; kolom Deal =
> Proposal/Negotiation/Closed Won/Closed Lost; qualify lead → 8→9 deal + badge.
> Build + `lint` (0/0) hijau. Persist bump: `leads` v2, `deals` v3 (re-seed).
>
> **Sisa lain:** Edit Lead/Deal (opsional); backend (sesi terpisah, `BACKEND-HANDOFF.md`).

## 🔴 CRITICAL (UAT blocker — perbaiki sebelum QA manual)

| # | Area | Issue | Recommendation |
|---|---|---|---|
| C1 | Responsive | **Tidak ada navigasi mobile/tablet** — Sidebar `desktop:flex`, tombol Menu hanya toggle sidebar desktop-only | Buat drawer/sheet nav untuk <1024px (overlay), header Menu membukanya. Wajib untuk check-in/todo/status (PRD §33) |
| C2 | Altab CRM | Tombol **New contact/company/product/deal/quote/order tidak berfungsi** (UI-only) | Pilih: (a) bangun form CRUD (RHF+zod, pola TaskFormModal), atau (b) **sembunyikan modul Altab CRM** sampai siap — jangan biarkan tombol mati ditemukan PO |
| C3 | Pipeline | **Deals drag tidak persist** (`useState` lokal) + **duplikat** dengan Lead Inbox | Konsolidasi ke satu pipeline (lihat cleanup C-Arch-1). Sementara: pindah Deals ke writable store agar persist, atau sembunyikan `/deals` |
| C4 | Dashboard | **Dummy metrics** di `/dashboard` (`delta` 12/6/-4/0 hardcoded, "Contacts 248", "Avg deal $2,262") | Hitung dari data nyata, atau hapus delta & beri label "estimasi"; jangan tampilkan angka palsu ke PO |

## 🟠 HIGH

| # | Area | Issue | Recommendation |
|---|---|---|---|
| H1 | Navigasi | **Dua menu berlabel "Projects"** (`/projects` Altab & `/workspace/projects`) — membingungkan | Rename salah satu (mis. "Delivery Projects" vs "Workspace Projects") atau konsolidasi |
| H2 | Permission | **Route leak**: `/settings` (tanpa guard), `/approvals` (tanpa module guard) bisa via URL langsung | Bungkus `<Guarded module="admin">` untuk Settings; `<Guarded module="workspace">` untuk Approvals; atau tambah in-page guard |
| H3 | Forms | **Tidak ada Edit/Delete** di mana pun + **tidak ada dialog konfirmasi hapus** (NFR §9.2) | Tambah `ConfirmDialog` reusable; minimal edit untuk Task/Project/Lead; konfirmasi sebelum aksi destruktif |
| H4 | Persistensi | **Tidak konsisten** — sebagian persist (store), CRM read-only, Deals lokal | Standarkan: semua data mutable lewat writable store; dokumentasikan mana yang read-only |
| H5 | Stub | **"Send payment link"**, **"Reminder"**, **Settings "Save changes"**, **e-sign quote** tanpa handler | Beri feedback mock eksplisit (toast "mock") atau sembunyikan; jangan tombol diam |
| H6 | Tables | `DataTable` tanpa **sorting/pagination** — buruk saat data banyak | Tambah sort header + pagination (atau virtualisasi) sebelum data real |

## 🟡 MEDIUM

| # | Area | Issue | Recommendation |
|---|---|---|---|
| M1 | i18n | **Campur Bahasa Indonesia/English** di UI (Contacts vs "Perlu approval") | Pilih satu bahasa default (disarankan ID untuk Odama internal) + siapkan i18n |
| M2 | Branding | Campur **Altab/Odama** (folder `pages/odama/`, komentar "Odama Internal Tool") | Normalisasi ke **Altab** (rename folder/komentar) — selaras PRD3 |
| M3 | Dead code | `workspaceStore.hasWorkRole` & `isManager()` tak dipakai; `Notification` type + `notifications` fixture kemungkinan dead | Hapus setelah verifikasi (kurangi bundle & kebingungan) |
| M4 | Build | **Tidak ada ESLint** (`npm run lint` gagal) | Tambah ESLint + `lint` script (flat config + react-hooks plugin) untuk cegah dead code/regресi |
| M5 | Performance | Bundle **934 kB satu chunk** (Recharts/RHF dominan) | `React.lazy` per route + `manualChunks` (recharts terpisah) |
| M6 | Dashboard | **3 dashboard** (`/dashboard`, `/executive`, `/workspace/dashboard`) metrik tumpang tindih | Tetapkan peran tiap dashboard; hapus/satukan "Sales overview" jika redundan dengan Executive |
| M7 | A11y | Kanban DnD tak keyboard-accessible; sebagian `<label>` tak ber-`htmlFor` | Tambah aksi keyboard (mis. tombol pindah-stage); link label↔input |
| M8 | Mobile UX | Form check-in `grid-cols-12` sempit di HP | Stack vertikal pada <640px |

## 🟢 LOW

| # | Area | Issue | Recommendation |
|---|---|---|---|
| L1 | Demo data | Tanggal fixtures relatif `todayWIB` bisa basi lintas hari; `resetDemo()` ada tapi **tanpa tombol** | Tambah tombol "Reset demo data" di Settings (dev) |
| L2 | Konsistensi | Beberapa hook fake `AsyncResource` (`loading:false`) — pola campur dgn `useAsync` | Standarkan satu pola data-access |
| L3 | Folder | Page tersebar (`pages/odama/`, `pages/sales/`, root) | Kelompokkan per domain konsisten |
| L4 | Empty/Loading | Sebagian page tak punya loading state (store sinkron) | Audit & seragamkan empty/loading/error |
| L5 | Role naming | Role platform ≠ brief (tak ada "Operations") | Konfirmasi pemetaan role dengan PO |

## 🔌 BACKEND (di luar frontend — sesi terpisah)

- RBAC enforcement nyata + SSO + password validation.
- Persist server (PostgreSQL) menggantikan localStorage; data lintas-user.
- Integrasi: HubSpot, GSheet (cashbook), Discord/Slack, Google Calendar, payment, e-sign provider.
- AI LLM nyata (Claude) menggantikan jawaban rule-based.
- Automation engine (trigger→action), notification routing (Discord/email).

---

### Rekomendasi urutan eksekusi (frontend, menuju UAT Ready)
**C1 → C2 → C4 → C3 → H2 → H1 → H3 → H5** lalu Medium. Setelah Critical+H1/H2/H3
selesai, platform layak **UAT Ready** untuk happy-path PRD3/Odama.
