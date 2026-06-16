# Altab Frontend — Architecture Cleanup

**Tanggal:** 2026-06-14. Rencana konsolidasi utang arsitektur akibat penumpukan
3 PRD (PRD1 Altab ERP/CRM, PRD2 Odama, PRD3 Altab OS).

> **Keputusan strategis yang dibutuhkan dari PO sebelum cleanup besar:** apakah
> modul **PRD1 Altab CRM/Quote-to-Cash dipertahankan** (untuk dijual, sesuai
> keputusan sebelumnya) atau **digabung** dengan modul PRD3? Ini menentukan
> apakah duplikasi di-merge atau dipisah tegas sebagai dua produk.

> **✅ MERGE BESAR DIEKSEKUSI (2026-06-14, di-verify browser):**
> - **Sistem Project: digabung** — Altab `Project` (`/projects`, ProjectsPage/
>   ProjectDetailPage) **dihapus**; `WorkProject` (lifecycle 7-stage) jadi
>   **kanonik** (`/workspace/projects`). Legacy `/projects` → redirect ke
>   `/workspace/projects`. DashboardPage di-repoint ke WorkProject.
> - **Sistem Task: digabung** — Altab `Task` + `components/projects/TaskBoard`
>   **dihapus**; `WorkTask` + `WorkTaskBoard` kanonik.
> - **Dead types/fixtures dihapus** (Altab `Project/ProjectStatus/Task/TaskStatus/
>   TaskPriority`, `fixtures/projects`, `hooks/useProjects`, `services/projectService`).
> - **✅ MERGED (update 2026-06-14) — Pipeline Deals + Leads → satu surface:**
>   model **graduation, dua tahap dengan stage TERPISAH** (revisi: versi awal
>   memakai stage identik → redundan; diperbaiki). Nav tunggal **"Pipeline"**
>   (`/pipeline`) dgn 2 tab Leads | Deals; `/leads` & `/deals` redirect masuk.
>   - **Lead = penyaringan:** `new → contacted → qualified → disqualified`
>     (Lead **tidak punya "won"**). **Qualified = titik handoff** → otomatis
>     melahirkan **Deal** (`leadId`, mulai di **Proposal**, badge "↗ dari lead").
>   - **Deal = penutupan:** `proposal → negotiation → closed won → closed lost`.
>     **Closed Won** = client → Project + DP invoice (sekali).
>   *(Sebelumnya "tidak di-merge"; keputusan dibalik atas permintaan user.)*
>   Verified browser: kolom tidak dobel; qualify lead → 8→9 deal; Closed Won → invoice.
>   - **3 Dashboard:** **role-differentiated** — Executive (leadership/`exec`),
>     Sales Overview (`sales`), PM Dashboard (`manage`). Tiap role lihat
>     dashboard-nya. Dipertahankan (bukan duplikasi yang merugikan).
> Hasil: **2 Project→1, 2 Task→1.** Build hijau; main chunk 288→283 kB.

---

## 1. Features To Merge

| Duplikat | Rekomendasi |
|---|---|
| **Pipeline: `Deals` (PRD1) vs `Leads` (PRD3)** | Keduanya kanban pipeline pra-deal. **Merge jadi satu "Pipeline"**: Lead (PRD3, multi-channel + SLA) sebagai sumber, Deal = lead tahap lanjut. Hilangkan `/deals` atau jadikan view lanjutan dari Lead |
| **Quote (PRD1) vs Proposal (PRD3)** | Dokumen pra-penjualan yang sama. **Merge**: satu entitas "Proposal/Quote" dengan e-sign + line items |
| **Dashboard ×3** (`/dashboard` Sales overview, `/executive`, `/workspace/dashboard` PM) | Tetapkan: **Executive** = company health (founder/COO), **PM Dashboard** = delivery harian (manager). **Hapus "Sales overview"** atau jadikan "Sales dashboard" khusus role sales (hilangkan tumpang tindih dgn Executive) |
| **Notification: `Notification` (Altab, dead) vs `WorkNotification`** | Hapus `Notification`+`notifications` fixture; pakai satu model `WorkNotification` |
| **Activity (Altab CRM) vs check-in/task feed (Odama)** | Satukan konsep "activity/timeline" lintas modul bila CRM dipertahankan |

## 2. Components To Merge

| Duplikat | Rekomendasi |
|---|---|
| `components/projects/TaskBoard.tsx` (Altab) vs `components/odama/WorkTaskBoard.tsx` | **Merge** jadi satu `TaskBoard` generik (terima kolom status sbg prop) |
| `pipeline/DealCard` vs `sales/LeadCard` | Satukan jadi `PipelineCard` (channel/SLA opsional) |
| `MetricCard` dipakai konsisten ✅ (pertahankan); `AlarmList` vs banner inline | Standarkan alarm/notice ke `AlarmList` |
| Banyak modal form (Task/Project/Invoice/Lead/Proposal/Request/Candidate) | Ekstrak `FormModal` + `Field` reusable (kini diulang per modal) |
| In-page guard vs `<Guarded>` route wrapper | **Pilih satu mekanisme** (disarankan `<Guarded>` route-level untuk semua), hapus guard in-page yang redundan |

## 3. Pages To Merge

| Duplikat | Rekomendasi |
|---|---|
| `/projects` (Altab `ProjectsPage`/`ProjectDetailPage`) vs `/workspace/projects` (`WorkProjectsPage`/`WorkProjectDetailPage`) | **Satu sistem Project**. WorkProject (PRD3, lifecycle 7-stage) lebih lengkap → jadikan kanonik; Altab Project (deal→project) di-fold ke dalamnya |
| `/dashboard` vs `/executive` | Lihat §1 (hapus Sales overview atau spesialisasikan) |
| `/deals` vs `/leads` | Lihat §1 (satu pipeline) |

## 4. Hooks To Merge

| Duplikat / Isu | Rekomendasi |
|---|---|
| `useProjects` (Altab) vs `useWorkProjects` (Odama) | Satu hook setelah model Project digabung |
| Hook "fake async" (`useLeads/useInvoices/usePayments/useWorkTasks/...` return `{loading:false}`) vs `useAsync` (CRM) | Standarkan satu pola (disarankan: semua baca store sinkron; `useAsync` hanya untuk service/API nyata) |
| `crmService`+`useCrm` (read-only) vs writable store untuk modul lain | Jika CRM dipertahankan, jadikan CRM writable store juga (konsistensi) |

## 5. APIs / Services To Consolidate

> Semua "API" saat ini = `mockResource(path, fixture)` lewat `services/client.ts`.

- **`crmService`, `salesService`, `projectService`, `odamaService`** punya pola sama. Saat backend tiba, satukan konvensi endpoint: hilangkan tumpang tindih `/v1/projects` (Altab) vs `/v1/work/projects` (Odama) → **satu `/v1/projects`**.
- `/v1/deals` vs `/v1/leads` → satu resource pipeline.
- Writable store langsung-mutasi (odama/finance/leads/dst) belum lewat `services/client.ts` → saat backend, arahkan action store ke service (jaga seam tunggal).

## 6. Data Models To Consolidate

| Overlap | Rekomendasi |
|---|---|
| **Customer: `Company`/`Contact` (CRM) vs `Lead.company` (string) vs `WorkMember role=client`** | Buat **satu entitas `Customer/Account`**; Lead & Project & Invoice & Portal mereferensikannya (saat ini 3 representasi berbeda → multiple source of truth) |
| **`Project` vs `WorkProject`** | Satu `Project` (ambil superset: lifecycle stage + milestones + client + members + type/weight) |
| **`Task` vs `WorkTask`** | Satu `Task` (superset: status+QC+history+notes+billable+technicalSpec) |
| **`Deal` vs `Lead`** | Satu pipeline entity (stage spektrum lead→deal) |
| **`Quote` vs `Proposal`** | Satu dokumen pra-jual |
| **`Notification` vs `WorkNotification`** | Satu `Notification` |
| **`User` (types/index) vs `WorkMember` (types/odama)** | Satu entitas orang; `User` (Altab) kini hampir tak dipakai sejak auth disatukan ke `workspaceStore`/`WorkMember` |

## 7. Navigation Cleanup

- **Hapus label "Projects" ganda** (rename satu).
- **Kurangi jumlah grup** (kini: Dashboards, CRM, Sales, Sales & Billing, Projects, Intelligence, Workspace, Manage, Knowledge, Client, System = 11 grup) → kelompokkan lifecycle-first (Sales · Delivery · Finance · People · Knowledge · Admin) sesuai PRD3 §13.
- Pertimbangkan **collapse/section** karena sidebar panjang (>20 item utk Founder).
- Tambah **mobile drawer** (lihat fix C1).

## 8. Recommended Architecture Improvements

1. **Satu domain model** (Customer/Project/Task/Pipeline/Document/Person) — hilangkan dualitas Altab/Odama di tipe & store.
2. **Satu mekanisme guard** (`<Guarded module>` route-level) + hapus in-page guard redundan.
3. **Satu pola data-access** (store sinkron untuk mock; service seam untuk backend).
4. **ESLint + lint script + CI check** (cegah dead code/regресi).
5. **Code-splitting** (`React.lazy` per route, chunk Recharts terpisah).
6. **Design tokens** sudah baik (CSS vars) — tegakkan via lint plugin/Tailwind.
7. **i18n layer** (satu bahasa default + dictionary).
8. **`ConfirmDialog` + `FormModal` + `Toast`** primitives (kurangi duplikasi UI).

## 9. Technical Debt (ringkas)

- Dead code: `hasWorkRole`, `isManager()`, `Notification`/`notifications` fixture, kemungkinan `User` type & sebagian `crmService`/Altab `Project`/`Task` bila CRM di-deprecate.
- Persistensi campur + dummy metrics.
- Tidak ada ESLint / test / CI.
- Bundle besar (no split).
- Naming Altab/Odama + ID/EN campur.
- Guard dua mekanisme.

## 10. Scalability Risks

| Risiko | Dampak | Mitigasi |
|---|---|---|
| **Multiple source of truth** (customer/project) | Bug konsistensi, data drift saat backend | Konsolidasi model **sebelum** backend dibangun |
| Dua pipeline & dua project | Effort ganda, UX bingung, maintenance mahal | Merge dini (§1, §3) |
| localStorage-only persist | Tak skalabel, tak lintas-user/device | Pindah ke API + store hydrate |
| `DataTable` tanpa pagination/virtualisasi | Lambat saat ribuan baris | Server-side pagination saat backend |
| Bundle monolitik | Load lambat (PRD <2s) | Code-split |
| Tidak ada test/lint | Regресi tak terdeteksi saat tim membesar | ESLint + unit/contract test pada modul finance |

---

**Prioritas cleanup #1:** putuskan nasib **PRD1 CRM/Quote-to-Cash** (pertahankan
terpisah vs merge ke PRD3), lalu konsolidasi **model Customer/Project/Task/
Pipeline** — itu sumber utama duplikasi & risiko skala.
