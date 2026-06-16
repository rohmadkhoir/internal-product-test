# Product Requirements Document — Altab Operating System (Altab OS)

**Internal operating platform for Altab (creative agency)**
**Version:** 0.9 (Discovery + PRD draft) · **Date:** 2026-06-13 · **Author:** Principal PM / Business Analyst / Solution Architect
**Naming:** Seluruh referensi perusahaan dinormalkan ke **Altab**.
**Grounding sources:** `1-core-data/*` (company, team, financial, pipeline, active-projects, okr), `Document/Workflow/*`, `document/RaciMatrix.md`, `output/2026-05-31/lorre-architecture-dashboard.html` (tools structure).

> Catatan altitude: PRD ini bukan ajakan langsung "bangun semuanya". Bagian **34 (MVP)** dan **38 (Risks)** memuat sikap arsitektur yang jujur: untuk tim 28 orang dengan 2 developer, Altab OS harus dimulai sebagai **lapisan orkestrasi + visibilitas** di atas tools yang sudah dibeli, bukan menulis ulang CRM/PM dari nol. Membangun OS penuh tanpa tahap = risiko terbesar produk ini.

---

## 1. Executive Summary

Altab adalah creative agency 28 orang (24 full-time + 4 freelance), revenue rata-rata **Rp 280 jt/bulan**, net margin **~23%**, runway kas bebas **3,72 bulan**. Operasi dijalankan di atas tumpukan tools terpisah — HubSpot (CRM), ClickUp (project), GSheet (finance + analytics), GDrive (file), Figma (desain), Discord/Slack (komunikasi), plus jejak Notion & spreadsheet warisan. Akibatnya: **tidak ada satu pun tempat** yang menjawab "bagaimana kondisi perusahaan hari ini" tanpa merakit manual dari 5-6 sumber.

Altab OS diusulkan sebagai **operating system perusahaan** — bukan sekadar task manager, CRM, atau ERP — yang menyatukan empat lifecycle inti (Project, Client, Employee, Revenue) ke dalam satu source of truth dengan visibilitas real-time untuk founder dan owner per-divisi.

**Masalah terbesar yang diselesaikan (terbukti dari data):**
1. **Fragmentasi & blind spot** — 59 lead "no status", LinkedIn/IG leads tak terkonsolidasi, "Main Dashboard" disebut di banyak SOP tapi tidak ada wujudnya.
2. **Proses manual berisiko** — invoice manual via GDocs, update klien per-tahap manual oleh PM, rekap KPI bulanan manual oleh HR.
3. **Founder dependency** — C-Level jadi titik dealing, approval, dan eskalasi hampir di semua RACI.
4. **Concentration risk tak terpantau** — 99,5% revenue dari Dribbble tanpa alarm sistemik.

**Outcome yang ditargetkan (3 tahun):** satu platform yang menurunkan tool fragmentation, memangkas pekerjaan manual repetitif ~40%, memberi founder dashboard real-time, dan menjadi tulang punggung saat Altab tumbuh dari 28 → 60+ orang (visi Altab Group).

---

## 2. Problem Statement

**Pernyataan inti:** Operasi Altab berjalan, bahkan sehat secara finansial — tapi *kelihatannya* sehat hanya setelah seseorang merakit data manual dari banyak tools. Pertumbuhan (rebrand, +16,7% headcount YTD, ambisi Altab Group) akan memperburuk ini karena setiap tool baru menambah silo, dan 54% tim bertenure <1 tahun sehingga pengetahuan proses belum terinternalisasi.

**Problem terstruktur:**

| Kategori | Bukti nyata | Dampak |
|---|---|---|
| Visibility problem | "Main Dashboard" disebut di SOP AL tapi tidak ada; data tersebar HubSpot/GSheet/ClickUp | Founder tak punya real-time health; keputusan lambat |
| Reporting problem | Rekap KPI bulanan manual (HR), monthly revenue manual (GSheet), client update per-tahap manual (PM) | Jam kerja terbuang, rawan telat & error |
| Approval problem | Cuti, diskon, freelance, self-dev, reimburse — semua approval lewat chat/manual, banyak berujung ke C-Level | Bottleneck founder, jejak audit lemah |
| Spreadsheet dependency | Cashbook, payroll, analytics hub, inquiry tracker = GSheet | Human error, no permission-per-row, tak scalable |
| Tool fragmentation | 8+ tools, komunikasi terpecah Discord/Slack/WhatsApp | Konteks hilang antar-tool, double entry |
| Manual process | Invoice GDocs manual, lead status update manual | Cycle time lambat, inkonsistensi |
| Human error risk | Manual pricing, manual contact list, manual version | Salah kirim, salah harga (risiko ada di RCSA) |
| Concentration/visibility blind spot | 99,5% revenue Dribbble; LinkedIn/IG silo | Revenue cliff risk tak ter-alarm |

---

## 3. Business Context

- **Perusahaan:** Altab, creative agency (branding, UI/UX, web/mobile, motion, 3D, brand guideline, pitch deck). Spesialisasi: *interactive "bernyawa" design*. Berdiri 2021, fase growth + rebrand.
- **Skala:** 28 orang (24 FT, 4 freelance). 11 designer (39%), 5 PM, 2 marketing, 1 account lead, 2 dev, 1 HR, 1 finance, leadership C-Level 3.
- **Finansial:** Revenue YTD Rp 1,12 M (avg Rp 280 jt/bln), net margin 23,4%, net profit avg Rp 65 jt/bln. Free cash Rp 659 jt (3,72 bln runway). Payroll = 65% opex.
- **Sales:** 206 leads YTD, 13 deals, conv 11,7%, avg deal $2.262. Dribbble dominan (88,8% leads / 99,5% revenue). Healthtech niche menonjol (23% deals).
- **Currency:** IDR + USD (FX ~Rp 17.378/USD).
- **Strategi:** rebrand → diversifikasi channel → disiplin account/PM → dokumentasi SOP → jangka panjang **Altab Group** (agency inti + marketing/PR/production house, dipimpin orang internal).
- **Stack disepakati:** ClickUp · HubSpot · Discord · Slack · GSheet · GDrive · Figma · AI (+ Google Meet/Loom/tl;dv penunjang PM). Notion/Airtable/Mekari/Odoo ditolak.

---

## 4. Product Vision

> **Altab OS adalah satu tempat di mana setiap pekerjaan, setiap rupiah/dolar, setiap orang, dan setiap klien Altab terlihat — dari lead pertama sampai testimoni terakhir.**

Tiga tahun ke depan, tidak ada lagi pertanyaan "datanya di mana?" atau "statusnya bagaimana?". Founder membuka satu layar dan tahu kesehatan perusahaan; setiap owner divisi melihat domainnya tanpa merakit spreadsheet; setiap karyawan baru tahu harus berbuat apa di hari pertama. Altab OS tumbuh menjadi tulang punggung Altab Group — multi-entity, multi-brand, satu kebenaran.

**Yang membedakan dari "beli SaaS":** Altab OS dirancang mengikuti workflow nyata Altab (lifecycle proyek 7 tahap, RACI, kebijakan workload 120%, DP-cycle USD/IDR) — bukan memaksa Altab menyesuaikan diri ke template generik.

---

## 5. Product Principles

1. **Single source of truth, bukan single tool.** Satu kebenaran data; boleh terhubung ke tool spesialis (Figma, GMeet), tapi *status & angka* hidup di Altab OS.
2. **Lifecycle-first, bukan feature-first.** Navigasi mengikuti Project/Client/Employee/Revenue lifecycle, bukan daftar modul.
3. **Capture once, reuse everywhere.** Data dimasukkan sekali (lead → deal → project → invoice → revenue mengalir tanpa re-entry).
4. **Visibility by default, privacy by design.** Roll-up otomatis ke atas; data sensitif (finance, HR, gaji) role-gated ketat.
5. **Reduce founder dependency.** Delegation-of-Authority (DOA) terkode: approval kecil selesai di level divisi, hanya yang strategis naik ke C-Level.
6. **Automate the repetitive, keep human the judgment.** Otomasi notifikasi/rekap/invoice; keputusan kreatif & relasi tetap manusia ("AI sebagai alat, manusia sebagai nyawa").
7. **Realistis untuk skala sekarang.** Setiap fitur harus bisa dipakai tim 28 orang & dibangun oleh kapasitas dev nyata. Build hanya yang fragmentasinya menyakitkan; integrasikan sisanya.

---

## 6. Goals, Objectives & Non-Goals

**Goals (bisnis):**
- G1. Founder punya real-time company health (finance + sales + delivery + people) dalam satu dashboard.
- G2. Turunkan pekerjaan manual repetitif (invoice, rekap KPI, update klien, lead status) ≥40%.
- G3. Hilangkan blind spot pipeline (0 lead "no status" >7 hari) & alarm concentration risk.
- G4. Disiplinkan delivery & kapasitas (on-time ≥95%, 0 PM overload >120%).
- G5. Fondasi multi-entity untuk Altab Group.

**Objectives (terukur — lihat §32):** cycle-time invoice, % lead berstatus, PM utilization akurat, runway visibility harian, adoption rate.

**Non-Goals (eksplisit TIDAK dikerjakan):**
- N1. Bukan software akunting penuh (jurnal/pajak/ledger) — itu tetap GSheet/akuntan; Altab OS hanya invoice/AR/revenue tracking + integrasi.
- N2. Bukan pengganti Figma/Adobe/Blender (alat produksi desain).
- N3. Bukan chat platform baru — Discord/Slack tetap; Altab OS *menulis notifikasi ke sana*, tidak menggantikan percakapan.
- N4. Bukan generator demand — platform memberi visibilitas channel, tapi tidak menggantikan kerja marketing untuk diversifikasi Dribbble.
- N5. MVP bukan multi-tenant publik / produk SaaS dijual keluar (itu opsi jangka panjang, bukan sekarang).

---

## 7. Current Workflow Analysis

**7.1 Sales (real, `workflow_sales_outbound` + pipeline data):**
Prospecting (Dribbble/web/sosmed) → Closer Approach → Response? (No→Lost/Nurture; Yes→negosiasi) → Close? → Main Dashboard + bonus Sales via Finance.
*Gangguan:* 59 lead tak berstatus, LinkedIn/IG silo, "Main Dashboard" tak ada, bonus manual.

**7.2 Project Delivery (real, `flow_workflow_project` + RACI A):**
Dealing (C-Level, A) → deliver brief ke Lead PM (R) → bentuk tim + timeline (PM R / Lead PM A) → Kick-Off (PM A) → Moodboard D1/D2 (CD/AD A) → Wireframe → Design System + Hi-Fi → Prototype/Animation → Development (Dev R) → Full payment (Finance A/R) → Handover (PM A) → Testimonial (PM A/R). PM lapor klien di **setiap** tahap.
*Gangguan:* update klien per-tahap 100% manual, status proyek tidak ter-roll-up, workload 25/15/10/10% dihitung manual.

**7.3 HR / Employee (real, `flow_hiring` + `monthly_report` + RACI C/E):**
Hiring: brief C-Level → konfirmasi Lead PM/CD → poster (designer→CD approve) → publish (marketing) → CV screen (HR) → challenge → culture interview (HR) → technical interview (user) → kontrak (intern 3bln / probation 3bln→FT) → onboarding daily meeting.
Monthly review: Lead PM/CD review KPI dari Slack/Figma/ClickUp → HR rekap → masalah? → 1-on-1 → SP/komitmen → C-Level review → reward.
*Gangguan:* rekap manual lintas tool, KPI tersebar, onboarding 15 orang baru/9 bln membebani HR tunggal.

**7.4 Finance / Revenue (real, financial-summary + RACI):**
Proposal → DP invoice (manual GDocs) → DP masuk (cycle 45-60 hari) → delivery → full payment → revenue dicatat GSheet cashbook (authoritative) → monthly P&L + profit split 40/30/20/10.
*Gangguan:* invoice manual, AR/overdue dilacak manual, revenue recognition tak terhubung ke status proyek.

**7.5 Operasi harian (real, RACI D):** cuti (H-30, PM validasi workload, HR+C-Level approve), freelance hiring (Lead PM/HR/Finance), self-dev fund, reimburse — semua approval manual via chat.

---

## 8. User Personas

| Persona | Orang (real) | Goal utama | Pain sekarang |
|---|---|---|---|
| **Founder/CEO** | Rohmad (+ owner finance) | Lihat health perusahaan, putuskan cepat, kurangi jadi bottleneck | Harus rakit data manual; jadi titik approval segala hal |
| **COO** | Rendra | Operasi lancar, eskalasi terkendali | Visibilitas delivery & finance terbatas (view-only GSheet) |
| **VP Pemasaran / Account Lead** | Nayu | Pipeline sehat, deal masuk, klien puas | Lead silo, "main dashboard" tak ada, lapor manual |
| **Sales** | Aqila | Konversi lead, follow-up disiplin | 59 lead no-status, follow-up tanpa reminder sistemik |
| **Lead PM** | Dimas | Semua proyek on-track, PM tak overload | Workload dihitung manual, status proyek tak roll-up |
| **Project Manager** | Sheila, Alexa, Putu, dkk | Eksekusi proyek, update klien | Update klien per-tahap manual berulang |
| **Creative/Art Director** | Dicky / Rafi | Kualitas & konsistensi, QC | QC antre tak terlacak, OKR konten 0% (visibilitas) |
| **Designer** | 7 UI/UX + brand + 3D + motion | Tahu shot/task hari ini, fokus | Tugas tersebar Figma/ClickUp/Discord |
| **Developer** | Ilyas, Faishal | Handoff jelas, scope terkontrol | Dev workload belum masuk schedule |
| **HR** | Cyntia | Hiring, onboarding, performance lancar | Rekap manual, onboarding load tinggi |
| **Finance** | Tyas | Invoice, AR, payroll, cashbook akurat | Invoice manual GDocs, AR manual |
| **Client** | klien Altab | Tahu progress, terima deliverable, merasa diurus | Tergantung update manual PM; tak ada portal |

---

## 9. Department Analysis

Untuk tiap divisi: **Goals · Responsibilities · Workflow · Pain points · Required features**.

**9.1 Account/Sales & Marketing (Pilar Pemasaran)**
- Goals: isi pipeline, konversi, diversifikasi channel, jaga klien.
- Responsibilities: prospecting, qualify, proposal, dealing (dukung C-Level), nurture.
- Workflow: §7.1.
- Pain: channel concentration, lead silo, follow-up tak ter-SLA, lost-reason tak dianalisis.
- Required: CRM unified (multi-channel), pipeline dengan SLA & reminder, lost-deal analytics, channel concentration alarm, proposal management.

**9.2 Delivery (Pilar Operasi — Lead PM, PM, CD/AD, Designer, Dev)**
- Goals: on-time ≥95%, 0 major issue, kapasitas seimbang.
- Responsibilities: §7.2 lifecycle 7 tahap + QC.
- Pain: client update manual, workload manual, QC tak terlacak, dev belum di schedule.
- Required: project lifecycle board (7 stage), milestone/handoff template, capacity/workload engine (25/15/10/10), QC queue, client portal, time/effort tracking ringan.

**9.3 HR / People**
- Goals: hire tepat, onboarding mulus, performa terpantau, retensi.
- Responsibilities: recruitment, onboarding, leave, performance/360, payroll input.
- Pain: rekap manual, onboarding load, KPI tersebar.
- Required: ATS ringan, onboarding journey (Day1-90), leave + approval, OKR/KPI engine, 360, employee DB.

**9.4 Finance**
- Goals: invoice tepat waktu, AR terkendali, cashbook akurat, profit split benar.
- Responsibilities: invoice, payment tracking, payroll, cashbook, reporting.
- Pain: invoice manual, AR manual, revenue tak terhubung proyek.
- Required: invoice generator (template, IDR/USD), AR/overdue tracker, revenue recognition dari milestone, payroll input, profit-split calc, cashbook integration (bukan ganti).

**9.5 Founder / C-Level**
- Goals: health real-time, keputusan cepat, kurangi dependency.
- Required: executive dashboard (finance+sales+delivery+people), DOA approval routing, alarm (runway, concentration, at-risk project), forecast.

---

## 10. User Stories (representatif, bukan exhaustive)

- Sebagai **Sales**, saya ingin setiap lead punya status & reminder follow-up otomatis, agar tidak ada lead menganggur >7 hari.
- Sebagai **Account Lead**, saya ingin satu pipeline lintas channel (Dribbble/Web/LinkedIn/IG/Referral), agar tahu channel mana yang sehat.
- Sebagai **Lead PM**, saya ingin melihat utilization tiap PM/designer (target ≤120%), agar assign proyek tanpa overload.
- Sebagai **PM**, saya ingin update progress sekali dan klien menerimanya via portal, agar tidak menulis update manual tiap tahap.
- Sebagai **CD**, saya ingin antrean QC dengan SLA H+1, agar review tak jadi bottleneck.
- Sebagai **Finance**, saya ingin generate invoice IDR/USD dari deal/milestone dalam 1 klik, agar tak menyalin manual di GDocs.
- Sebagai **Finance**, saya ingin AR tracker yang menandai overdue otomatis, agar collection disiplin.
- Sebagai **HR**, saya ingin KPI tiap role terkumpul otomatis dari aktivitas, agar rekap bulanan tak manual.
- Sebagai **HR**, saya ingin onboarding journey Day1-90 per hire, agar 15 hire baru tertangani konsisten.
- Sebagai **Karyawan**, saya ingin ajukan cuti dan tahu status approval, tanpa japri.
- Sebagai **Founder**, saya ingin satu dashboard health + alarm runway/concentration/at-risk, agar tak merakit manual.
- Sebagai **Founder**, saya ingin approval kecil selesai di divisi (DOA), agar saya bukan bottleneck.
- Sebagai **Client**, saya ingin lihat progress & deliverable proyek saya kapan saja.

---

## 11. Use Cases (ringkas)

UC-01 Lead masuk (form/channel) → auto-create + assign + SLA timer.
UC-02 Qualify → Proposal → Deal Won → auto-spawn Project + DP invoice.
UC-03 Project lifecycle 7 tahap → tiap stage update → client portal ter-refresh.
UC-04 Milestone complete → trigger invoice termin + revenue recognition.
UC-05 Assign task → cek kapasitas → blok jika >120% → eskalasi Lead PM.
UC-06 QC submit → CD review H+1 → approve/revisi.
UC-07 Handover → checklist + sign-off + minta testimonial.
UC-08 Cuti request → PM validasi workload → HR/C-Level approve (DOA) → kalender update.
UC-09 Hiring brief → ATS pipeline → interview → kontrak → onboarding journey.
UC-10 Akhir bulan → KPI auto-rekap → review → reward/SP.
UC-11 Founder buka Executive Dashboard → alarm → drill-down.
UC-12 Freelance need → cari di Freelancer DB → kontrak + DP via Finance.

---

## 12. Information Architecture

```
Altab OS
├── Home / Executive Dashboard        (role-aware landing)
├── Sales
│   ├── Leads (multi-channel inbox)
│   ├── Pipeline (deal stages)
│   ├── Proposals
│   └── Sales Analytics (channel health, lost reason)
├── Projects
│   ├── Board (lifecycle 7 stage)
│   ├── Project detail (milestones, tasks, QC, files, client)
│   ├── Capacity / Workload
│   └── Delivery Analytics (on-time, at-risk)
├── Clients
│   ├── Client 360 (history, projects, revenue, satisfaction)
│   └── Client Portal (external view)            [Phase 2]
├── Finance
│   ├── Invoices & AR
│   ├── Revenue & P&L roll-up
│   └── Payroll input + Profit split
├── People
│   ├── Directory (employee DB)
│   ├── Recruitment (ATS)                          [Phase 2]
│   ├── Onboarding journeys
│   ├── Leave & Requests
│   └── Performance (OKR/KPI/360)
├── Knowledge
│   ├── SOP & Workflow library
│   └── Resources / brand system
├── Vendors / Freelancers
└── Admin (roles, permissions, automation, audit, integrations)
```

---

## 13. Navigation Structure

- **Primary nav:** lifecycle-based (Sales · Projects · Clients · Finance · People · Knowledge). Role-aware: tiap user melihat modul yang relevan; founder lihat semua.
- **Persistent top bar:** global search, quick-create (lead/task/invoice/request), notifications, AI assistant.
- **Contextual right rail:** activity log, related entities, approvals pending.
- **Mobile:** read + approve + standup (lihat status, approve cuti/diskon, daily update) — bukan full editor.

---

## 14. Core Modules — Module Discovery & Decision

Keputusan build/skip + alasan. Prioritas: **Must / Should / Could / Won't-yet**.

| Modul | Keputusan | Prioritas | Alasan |
|---|---|---|---|
| CRM (contacts/companies) | Build (integrasi HubSpot di MVP) | Must | Lead silo nyata; tapi HubSpot baru diadopsi → MVP integrate, native menyusul |
| Sales Pipeline | Build | Must | 59 lead no-status, concentration risk, butuh SLA |
| Proposal Management | Build ringan | Should | Pitch/proposal bottleneck (AD OKR 0%); template + tracking |
| Project Management + Lifecycle | Build native | Must | Jantung agency; 7-stage flow + RACI unik |
| Daily Standup | Tipis (integrasi Discord) | Could | Discord sudah jalan; cukup roll-up status |
| Task Management | Build (bagian PM) | Must | Inti delivery |
| Resource/Capacity Planning | Build native | Must | Kebijakan 25/15/10/10 + 120%, OKR PM overload |
| HR Management (employee DB, lifecycle) | Build | Must | 28 orang, 54% <1th, heavy hiring |
| Recruitment (ATS) | Build ringan | Should (Phase 2) | Hiring flow jelas tapi volume sedang |
| Leave Management | Build | Should | Flow jelas, approval manual sekarang |
| Performance + KPI/OKR | Build native | Must | Ritual bulanan inti; KPI tersebar |
| Finance: Invoice + Payment/AR | Build native | Must | Invoice manual GDocs = pain tinggi |
| Full Accounting/Ledger | **Skip** | Won't-yet | Tetap GSheet/akuntan (Non-Goal N1) |
| Knowledge Base / SOP | Build | Should | 33 SOP, Resources Hub, 54% <1th butuh ini |
| Asset Management | Index saja (link GDrive/Figma) | Could | Jangan duplikasi file vault |
| Client Portal | Build | Should (Phase 2) | Update klien manual = pain besar; high value |
| Vendor/Freelancer Mgmt | Build ringan | Should | 4 freelancer + flow freelance hiring |
| Reporting/Analytics | Build (cross-cutting) | Must | Visibility = alasan utama produk |
| Automation engine | Build (cross-cutting) | Must | Otomasi notifikasi/invoice/rekap |
| AI Assistant | Build ringan | Should | Filosofi AI; drafting/insight/rekap |

---

## 15. Functional Requirements (per modul, dengan Feature Design Rule pada MUST/MVP)

> Feature Design Rule diterapkan penuh (Purpose/User/Problem/Inputs/Outputs/Dependencies/Acceptance/Metrics) untuk fitur MVP MUST. Fitur fase lanjut ditulis ringkas.

### 15.1 Unified Lead Inbox & Pipeline (Must)
- **Purpose:** satukan lead semua channel + status + SLA follow-up.
- **User:** Sales, Account Lead, COO/Founder (view).
- **Problem solved:** 59 lead no-status; LinkedIn/IG silo; tak ada "Main Dashboard".
- **Inputs:** lead dari form web, HubSpot sync, manual entry, channel tag (Dribbble/Web/LinkedIn/IG/Referral), budget range, project type, theme.
- **Outputs:** pipeline board (New→Qualified→Proposal→Negotiation→Won/Lost), SLA timer, reminder ke Discord, lost-reason wajib, channel concentration metric.
- **Dependencies:** HubSpot integration, Notification engine, Auth/roles.
- **Acceptance criteria:** (a) setiap lead punya status & owner; (b) lead idle >7 hari memunculkan alarm; (c) Won otomatis men-spawn Project + draft DP invoice; (d) Lost wajib reason; (e) channel concentration dihitung otomatis.
- **Success metrics:** % lead berstatus (→100%), lead idle >7h (→0), conversion 11,7%→15%, % revenue dari channel non-Dribbble naik.

### 15.2 Project Lifecycle Board (7-stage) (Must)
- **Purpose:** kelola proyek dari dealing→testimonial sesuai SOP & RACI.
- **User:** Lead PM, PM, CD/AD, Designer, Dev, Founder (view).
- **Problem solved:** status tak roll-up; client update manual; workload manual.
- **Inputs:** project dari deal Won, type (Monthly/Mid/Low/Report), team assignment, milestones, deadline, RACI owner per tahap.
- **Outputs:** board (Kickoff→Moodboard→Wireframe→Hi-Fi→Prototype→Development→Handover), health flag, milestone status, QC gate, handoff checklist, testimonial request.
- **Dependencies:** Capacity engine, Client portal, Figma link, Invoice (termin).
- **Acceptance:** (a) 100% proyek punya timeline & milestone sejak kickoff (selaras OKR 1.3); (b) stage change men-trigger client portal update + notifikasi; (c) At-Risk auto-flag bila milestone telat → eskalasi Lead PM/COO; (d) handover butuh sign-off.
- **Success metrics:** on-time 90%→95%, at-risk terdeteksi lebih awal, 0 major issue/project (OKR 1.2).

### 15.3 Capacity & Workload Engine (Must)
- **Purpose:** cegah overload, alokasi adil.
- **User:** Lead PM, PM, CD.
- **Problem solved:** workload 25/15/10/10% dihitung manual; OKR "0 PM overload >120%".
- **Inputs:** project type weight, assignment, status aktif per orang.
- **Outputs:** utilization % per orang, "Who's On Today", warning saat assign >120%, saran realokasi.
- **Dependencies:** Project module, Employee DB.
- **Acceptance:** assign yang melampaui 120% diblok/diberi peringatan + opsi eskalasi (hire freelance).
- **Success metrics:** 0 orang >120% tanpa flag; akurasi utilization.

### 15.4 Invoice & AR Tracker (Must)
- **Purpose:** generate invoice & lacak pembayaran IDR/USD.
- **User:** Finance, Account Lead (visibility), Founder.
- **Problem solved:** invoice manual GDocs; AR manual; DP cycle 45-60 hari tak ter-alarm.
- **Inputs:** deal value, termin (DP/milestone/final), currency, due date, client.
- **Outputs:** invoice ber-template (branded), status (sent/paid/overdue), AR aging, reminder DP/overdue, revenue recognition saat paid.
- **Dependencies:** Project milestones, Cashbook (GSheet) sync, Notification.
- **Acceptance:** (a) invoice tergenerate dari deal/milestone 1 klik; (b) overdue >3 hari kerja auto-reminder; (c) paid → revenue tercatat & ter-roll-up ke P&L; (d) tidak menulis ledger (Non-Goal).
- **Success metrics:** invoice cycle-time ↓, overdue rate ↓, 0 invoice manual.

### 15.5 Executive Dashboard + Alarms (Must)
- **Purpose:** satu layar health perusahaan.
- **User:** Founder, COO, VP.
- **Problem solved:** tidak ada real-time health; alarm concentration/runway tak ada.
- **Inputs:** agregat finance (revenue, profit, runway), sales (pipeline, conversion, channel), delivery (on-time, at-risk), people (utilization, KPI).
- **Outputs:** KPI cards + trend + **alarms**: runway <X bln, concentration >Y%, at-risk project, overdue AR, PM overload.
- **Dependencies:** semua modul.
- **Acceptance:** angka match sumber authoritative (cashbook); alarm threshold dapat dikonfigurasi; drill-down ke entitas.
- **Success metrics:** waktu founder menyiapkan health report (→ ~0), keputusan lebih cepat.

### 15.6 Approval & DOA Routing (Must)
- **Purpose:** approval (cuti, diskon, reimburse, freelance, self-dev) terstruktur + delegasi.
- **User:** semua (requester), approver per DOA.
- **Problem solved:** approval lewat chat, bottleneck C-Level.
- **Inputs:** request type, nominal, requester, workload context.
- **Outputs:** routing otomatis sesuai DOA (kecil→divisi, besar→C-Level), status, audit trail, notifikasi.
- **Dependencies:** Roles, Notification, Capacity (untuk cuti).
- **Acceptance:** request <threshold tidak naik ke C-Level; semua punya jejak audit; SLA approval.
- **Success metrics:** % approval selesai tanpa C-Level naik; cycle-time approval ↓.

### 15.7 KPI/OKR + Performance Engine (Must)
- **Purpose:** kumpulkan KPI otomatis + siklus OKR + review bulanan + 360.
- **User:** HR, Lead PM/CD, C-Level, karyawan.
- **Problem solved:** rekap KPI manual; OKR tersebar; CD content OKR 0%.
- **Inputs:** aktivitas modul (deals, on-time, QC, content cadence), OKR per role, 360 input.
- **Outputs:** KPI dashboard per role, OKR progress, monthly review packet otomatis, 1-on-1 log, SP/komitmen.
- **Dependencies:** semua modul (sumber metrik).
- **Acceptance:** packet review bulanan tergenerate dari data nyata; OKR ter-track; konten cadence ter-monitor (alarm bila 0%).
- **Success metrics:** waktu rekap HR ↓, OKR visibility ↑.

### 15.8 Client Portal (Should · Phase 2)
- Ringkas: progress proyek, milestone, deliverable download, approval/sign-off, feedback. Menggantikan update manual PM per tahap.

### 15.9 Lainnya (Should/Could, ringkas)
Proposal management (template + e-sign tracking) · Recruitment ATS (Phase 2) · Onboarding journeys (Day1-90) · Knowledge/SOP library (33 SOP + search) · Freelancer DB · AI Assistant (draft proposal/email, summarize, insight finance/sales) · Asset index (link GDrive/Figma).

---

## 16. User Flows (utama)

**16.1 Lead → Cash (happy path):**
Lead masuk → auto-assign + SLA → qualify → proposal → Won → auto-spawn Project + DP invoice → DP paid (revenue recog) → delivery 7-stage → milestone invoice → handover + final invoice → full paid → testimonial → Client 360 updated.

**16.2 Project execution:** Kickoff (timeline+milestone wajib) → tiap stage: kerja → QC (CD H+1) → client portal update → approve/revisi → next stage → handover sign-off.

**16.3 Cuti (DOA):** request → cek workload (PM) → DOA route → approve → kalender + capacity update + notifikasi.

**16.4 Hiring:** brief → poster (CD approve) → publish → CV screen → challenge → culture+technical interview → kontrak → onboarding journey.

**16.5 Monthly review:** auto-rekap KPI → Lead PM/CD review → masalah? 1-on-1 → SP/komitmen → C-Level → reward.

---

## 17. Process Flows (state machines kunci)

- **Lead:** New → Qualified → Proposal → Negotiation → (Won | Lost). Lost butuh reason; Nurture 30/60/90.
- **Deal→Project:** Won → ProjectCreated(Backlog) → Active → AtRisk? → Completed → Archived.
- **Project stage:** Kickoff → Moodboard → Wireframe → HiFi → Prototype → Development → Handover → Closed.
- **Invoice:** Draft → Sent → (Paid | Overdue → Paid | Written-off).
- **Leave/Request:** Submitted → (Auto-approved | PendingApprover) → Approved/Rejected.
- **Candidate:** Applied → Screened → Challenge → Interview(Culture→Technical) → Offer → Hired/Rejected.
- **Task:** Todo → In Progress → In Review(QC) → Revisi → Done.

---

## 18. Automation Opportunities (high-value)

1. Lead idle >7 hari → alarm + reassign.
2. Deal Won → spawn Project + draft DP invoice + Slack workspace klien.
3. Milestone complete → generate termin invoice + revenue recog.
4. Invoice overdue >3 hari → auto-reminder (klien + Finance).
5. Stage change → update Client Portal + notifikasi Discord channel terkait.
6. Assign >120% → blok + eskalasi Lead PM.
7. Milestone telat → At-Risk flag + eskalasi COO.
8. Akhir bulan → generate KPI packet + monthly revenue report.
9. Content cadence 0% (mingguan) → alarm ke CD (cegah OKR 0% berulang).
10. Channel concentration >90% → alarm strategis ke Founder.
11. Project Completed → trigger case study + minta testimonial.
12. DP/payroll/THR jadwal → reminder Finance.

---

## 19. Notification Strategy

- **Kanal:** in-app (primary) + Discord (internal push) + email (klien/eksternal) + mobile push (approval).
- **Prinsip:** notifikasi adalah *sinyal aksi*, bukan noise. Default digest harian; real-time hanya untuk: approval pending, at-risk, overdue, SLA breach.
- **Routing:** by role + by entity ownership (RACI-aware: A & R dapat real-time, C dapat digest, I dapat ringkasan).
- **Anti-noise:** batasi, dapat di-mute per kategori; keputusan final tetap terdokumentasi di Altab OS (bukan di chat).

---

## 20. Dashboard Strategy

- **Executive (Founder/COO):** health 4-pilar + alarms + forecast.
- **Sales:** funnel, channel health, conversion, SLA breaches, lost-reason.
- **Delivery (Lead PM):** project board, on-time, at-risk, capacity heatmap.
- **Finance:** revenue/P&L, AR aging, runway, profit split.
- **People (HR):** headcount, onboarding status, KPI/OKR, leave calendar.
- **Personal (semua):** my tasks, my approvals, my KPI, who's on today.
- Prinsip: tiap dashboard = roll-up dari data yang sama (no parallel source).

---

## 21. Reporting Strategy

- **Otomatis & terjadwal:** weekly pipeline (Jumat), weekly project status, monthly revenue, monthly KPI/OKR, monthly lost-deal analysis, quarterly 360 — semua tergenerate dari data, bukan dirakit manual.
- **Export:** PDF/Sheet untuk stakeholder & arsip GDrive.
- **Self-serve:** filter & drill-down agar tak perlu minta "tolong buatkan laporan".
- Menggantikan: rekap manual HR, monthly revenue GSheet manual, "main dashboard" yang tak pernah ada.

---

## 22. Permission Matrix (ringkas)

| Modul | Founder | COO | VP/AL | Lead PM | PM | CD/AD | Designer/Dev | HR | Finance | Client |
|---|---|---|---|---|---|---|---|---|---|---|
| Exec Dashboard | Full | Full | View | View | – | – | – | View(people) | View(fin) | – |
| Sales/Pipeline | Full | Edit | Full | View | – | – | – | – | View | – |
| Projects | View | Edit | Edit | Full | Edit(own) | Edit(QC) | Edit(task) | – | View(fin) | Portal(own) |
| Capacity | View | View | View | Full | View | View | – | View | – | – |
| Finance/Invoice | Full | View-sum | View | – | – | – | – | – | Full | – |
| Payroll/Salary | Full | – | – | – | – | – | – | Full | Full | – |
| People/Perf | Full | View | – | Edit(team) | – | Edit(team) | View(self) | Full | – | – |
| Knowledge/SOP | Full | Edit | Edit | Edit | View | Edit | View | Edit | View | – |
| Admin | Full | – | – | – | – | – | – | – | – | – |

Prinsip: finance & gaji paling ketat (Founder+Finance). RACI-aware: Accountable = approve, Responsible = edit, Consulted = comment, Informed = view.

---

## 23. Role Hierarchy

```
CEO / Founder (Rohmad)  ── owns: strategy, finance sponsor, final approver (DOA top)
└── COO (Rendra)        ── owns: operasi lintas pilar, eskalasi
    ├── VP Pemasaran (Nayu)      → Account Lead, Sales (Aqila), Digital Marketing (Nadia, Fikri)
    ├── VP Operasi               → Lead PM (Dimas) → PM (Sheila, Alexa, Putu, dst)
    │                            → Creative Director (Dicky) → Art Director (Rafi) → Designers
    │                            → Lead Developer (Ilyas) → Developer (Faishal)
    │                            → Lead Product (Lutfi) → Product Kit
    └── VP Keuangan (Rohmad)     → Finance Admin (Tyas), HR (Cyntia)
```
Catatan akurasi org: VP Keuangan secara de-facto = Founder (perlu dikonfirmasi vs profit-split CFO 30% di company.json — lihat §39 Open Questions).

---

## 24. Data Model (entitas inti & relasi)

- **Organization** 1—* **Entity** (untuk Altab Group multi-entity di masa depan).
- **User** *—* **Role**; User —1 **Department/Pillar**.
- **Lead** —1 Channel; Lead →(convert)→ **Deal**; Deal —1 **Client(Company)**, —* **Contact**.
- **Deal** →(won)→ **Project**; Project —* **Milestone** —* **Task**; Task —* **Time/WorkloadEntry**; Project —* **QCReview**; Project —* **Asset(link)**.
- **Project** —* **Invoice** —* **Payment**; Payment →(create)→ **RevenueRecord** → roll-up **FinancialPeriod(P&L)**.
- **Employee** ←=→ User; Employee —* **LeaveRequest**, —* **PerformanceReview**, —* **OKR** —* **KPIResult**, —* **OnboardingJourney**.
- **Candidate** →(hire)→ Employee.
- **Freelancer/Vendor** —* Project assignment, —* Invoice(received).
- **ApprovalRequest** (polymorphic: leave/discount/reimburse/freelance/self-dev) —1 Approver(DOA).
- **SOPDoc**, **Notification**, **AutomationRule**, **AuditLog** (cross-cutting).

---

## 25. Database Entities (atribut kunci)

- **User**(id, name, email, role[], pillar, status, capacity_weight)
- **Lead**(id, source_channel, contact, company, budget_range, project_type, theme, status, owner, sla_due, lost_reason)
- **Deal**(id, lead_id, value, currency, stage, probability, expected_close)
- **Client**(id, name, industry, contacts[], satisfaction, ltv)
- **Project**(id, deal_id, client_id, type, status, stage, lead_pm, team[], start, deadline, health)
- **Milestone**(id, project_id, name, due, status, invoice_trigger)
- **Task**(id, project_id, milestone_id, assignee, status, qc_status, estimate, type_weight)
- **Invoice**(id, project_id, milestone_id, type[DP/termin/final], amount, currency, due, status, paid_at)
- **Payment**(id, invoice_id, amount, currency, method, date)
- **RevenueRecord**(id, payment_id, period, amount_idr_normalized)
- **Employee**(id, user_id, contract_type, start, tenure, compensation[restricted], manager)
- **LeaveRequest**(id, employee, type, dates, workload_ok, approver, status)
- **OKR**(id, owner, cycle, objective, key_results[])
- **KPIResult**(id, employee, metric, period, value, source_module)
- **Candidate**(id, role, stage, challenge_score, interview_notes)
- **Freelancer**(id, skill[], rate, history, nda_status)
- **ApprovalRequest**(id, type, requester, amount, status, approver, audit)
- **SOPDoc**(id, role, version, owner, content_link, review_due)
- **AuditLog**(id, actor, entity, action, timestamp)

---

## 26. API Architecture

- **Style:** REST + JSON (pragmatis untuk tim kecil); GraphQL opsional Phase 3 untuk dashboard roll-up kompleks.
- **Auth:** OAuth2 / OIDC (Google Workspace SSO — tim sudah pakai Google), JWT, RBAC middleware.
- **Core endpoints (contoh):** `/leads`, `/deals`, `/projects`, `/projects/{id}/milestones`, `/invoices`, `/payments`, `/employees`, `/leave-requests`, `/approvals`, `/okrs`, `/dashboard/exec`, `/webhooks`.
- **Webhooks/Events:** event bus internal (LeadWon, MilestoneCompleted, InvoicePaid, CapacityExceeded) untuk automation engine & integrasi.
- **Integrasi inbound/outbound:** HubSpot, GSheet (cashbook), GDrive, Figma, Discord, Slack, Google Calendar.

---

## 27. Technical Architecture

- **Pendekatan realistis (2 dev):** mulai dari **modular monolith** (bukan microservices) untuk kecepatan & maintainability.
- **Stack rekomendasi:** Next.js/React (web) + Node/TypeScript (API) atau pilih sesuai keahlian Ilyas/Faishal; Postgres (relasional cocok untuk lifecycle & finance); Redis (queue/notif); object storage untuk metadata file (file fisik tetap di GDrive/Figma).
- **Hosting:** cloud managed (Vercel/Railway/Fly atau GCP) — minim ops.
- **Integrasi:** integration layer + webhook handlers; sinkron cashbook GSheet 2 arah hati-hati (GSheet tetap authoritative untuk angka finance di MVP).
- **Pertimbangan build vs buy (penting):** MVP = **lapisan orkestrasi/visibilitas** yang membaca dari HubSpot/ClickUp/GSheet + native untuk modul yang fragmentasinya menyakitkan (Exec Dashboard, Invoice/AR, Capacity, Client Portal). Hindari menulis ulang CRM/PM penuh di v1.

---

## 28. Security & Compliance

- **Auth:** Google SSO + 2FA untuk role finance/HR/admin.
- **RBAC + row-level security** (gaji/finance/HR data).
- **Audit trail** semua aksi sensitif (approval, invoice, perubahan gaji).
- **Data privacy:** PII klien & karyawan terenkripsi at-rest; consent untuk data klien (sejalan RCSA AL-002-R011); NDA tracking freelancer.
- **Backup & retention:** daily backup, retensi kontrak/finance sesuai kebutuhan legal/pajak Indonesia.
- **Least privilege:** default minimal; akses naik per kebutuhan; review akses berkala.

---

## 29. AI Opportunities

- Draft proposal/email/first-response (HubSpot template + konteks deal).
- Summarize meeting (tl;dv) → auto minutes ke project.
- Lead scoring & next-best-action.
- Insight finance/sales otomatis ("kenapa April naik 3x?").
- Generate monthly review narrative dari KPI.
- Lost-deal pattern analysis.
- Aturan tetap: **human review wajib**, akun terpusat, dilarang input data sensitif ke AI publik (sejalan kebijakan tools). AI = alat, manusia = nyawa.

---

## 30. Integrations

| Tool | Peran | Arah |
|---|---|---|
| HubSpot | CRM source (MVP) | Inbound sync leads/deals |
| ClickUp | Migrasi bertahap → native PM | Read MVP, replace later |
| GSheet | Cashbook/finance authoritative | 2-way (hati-hati) |
| GDrive | File vault | Link/index |
| Figma | Desain/handoff | Link per project |
| Discord | Notifikasi internal | Outbound push |
| Slack | Komunikasi klien | Outbound + portal link |
| Google Calendar | Leave, meeting, deadline | 2-way |
| Google Meet/tl;dv/Loom | Meeting/async | Link + minutes |

---

## 31. Analytics

- **Product analytics:** adoption per modul/role, fitur dipakai vs tidak, funnel onboarding internal.
- **Business analytics:** semua dashboard §20 + cohort klien, LTV, channel ROI, deal velocity (days-to-win), utilization trend.
- **Instrumentasi:** event tracking sejak v1 untuk mengukur apakah pekerjaan manual benar-benar turun.

---

## 32. KPIs & Success Metrics (terikat angka nyata)

| Metrik | Baseline (2026) | Target 12 bln |
|---|---|---|
| % lead berstatus | ~60% (59 no-status) | 100% |
| Lead idle >7 hari | tinggi | 0 |
| Sales conversion | 11,7% | 15% |
| % revenue channel non-Dribbble | 0,5% | ≥20% |
| Project on-time | 90% | ≥95% |
| PM overload >120% tanpa flag | manual | 0 |
| Invoice cycle-time | manual GDocs | ≤1 hari, 0 manual |
| AR overdue rate | manual | turun, auto-reminder 100% |
| Waktu rekap KPI bulanan (HR) | berjam-jam | ~0 (auto) |
| Founder time-to-health-report | rakit manual | <5 menit |
| Runway visibility | bulanan manual | harian otomatis |
| **Adoption** (WAU/role) | 0 | ≥80% role aktif mingguan |

Produk gagal jika: adoption rendah (tim balik ke spreadsheet), atau angka finance tidak match cashbook (kepercayaan hilang).

---

## 33. Non-Functional Requirements

- **Performance:** dashboard load <2s; roll-up real-time/near-real-time.
- **Reliability:** 99,5% uptime (internal tool); degradasi anggun bila integrasi down.
- **Scalability:** dari 28 → 100+ user, multi-entity (Altab Group) tanpa rearsitektur besar.
- **Usability:** dapat dipakai hire baru (54% <1th) tanpa training panjang; onboarding in-app.
- **Mobile:** approve + status + standup.
- **Maintainability:** modular monolith, dokumentasi, test pada modul finance.
- **Localization:** IDR/USD, Bahasa Indonesia + English, timezone WIB.

---

## 34. MVP Scope (realistis — 1 tim kecil)

**Sikap arsitektur:** MVP = **"Visibility & Money & Capacity"** — tiga area dengan pain tertinggi dan ROI tercepat — sebagai lapisan native di atas tools eksisting, BUKAN rebuild CRM/PM.

**MVP Must-Have:**
1. **Auth + Roles + Org structure** (SSO, RBAC).
2. **Executive Dashboard + Alarms** (read dari sumber, roll-up) — §15.5.
3. **Invoice & AR Tracker** (native, IDR/USD) — §15.4. *Pain manual tertinggi, ROI cepat.*
4. **Project Lifecycle Board (7-stage)** + milestone + handoff — §15.2 (MVP bisa read/augment ClickUp).
5. **Capacity & Workload Engine** — §15.3.
6. **Unified Lead view + SLA** (integrasi HubSpot, bukan ganti) — §15.1.
7. **Approval & DOA routing** untuk cuti + diskon — §15.6.
8. **Notification engine** (in-app + Discord push).

**Alasan:** ini menjawab visibility problem (#2,#6), manual invoice, PM overload (OKR), founder dependency (#7), dan blind spot pipeline — tanpa menulis ulang seluruh CRM/PM/HR di v1.

**Eksplisit di luar MVP:** Client Portal, ATS, full Performance/360 engine, Knowledge Base, AI Assistant, native CRM penuh, multi-entity.

---

## 35. Phase 2 Scope

- **Client Portal** (update klien otomatis — pain besar berikutnya).
- **KPI/OKR + Performance + 360 engine** (otomasi monthly review).
- **Onboarding journeys** (Day1-90) + Leave penuh.
- **Proposal management** + e-sign tracking.
- **Knowledge/SOP library** (33 SOP + search).
- **Native CRM** menggantikan HubSpot bertahap (bila perlu).

## 36. Phase 3 Scope

- **Recruitment ATS** penuh.
- **AI Assistant** lintas modul (insight, drafting, lead scoring).
- **Multi-entity / Altab Group** (marketing/PR/production house).
- **Vendor/Freelancer marketplace** internal.
- **Advanced analytics** (forecasting, cohort, scenario planning).
- **Client-facing product** (opsi: jadikan Altab OS produk SaaS — keputusan strategis terpisah).

---

## 37. Roadmap (indikatif, sesuaikan kapasitas 2 dev)

| Quarter | Fokus | Deliverable |
|---|---|---|
| Q3 2026 | Fondasi + MVP inti | Auth/roles, Exec Dashboard, Invoice/AR, Lead view |
| Q4 2026 | MVP delivery | Project Lifecycle, Capacity, Approval/DOA, Notifications |
| Q1 2027 | Phase 2a | Client Portal, KPI/OKR engine |
| Q2 2027 | Phase 2b | Performance/360, Onboarding, Knowledge Base |
| H2 2027 | Phase 3 | Native CRM, AI Assistant, ATS |
| 2028+ | Skala | Multi-entity Altab Group, advanced analytics |

> Catatan kapasitas: dengan 2 developer, roadmap ini agresif. Opsi: alokasikan developer dedicated, hire 1-2 engineer, atau perpanjang timeline. Lihat §38 R1.

---

## 38. Risks & Mitigations

| # | Risiko | Dampak | Mitigasi |
|---|---|---|---|
| R1 | **Kapasitas build** — 2 dev, fokus juga ke klien | Roadmap molor/produk mangkrak | MVP tipis (orkestrasi), pertimbangkan no-code/low-code untuk modul ringan, hire engineer, atau perpanjang timeline |
| R2 | **Adoption** — 54% tim <1th, change fatigue, baru adopsi ClickUp/HubSpot | Tim balik ke spreadsheet | Mulai dari pain tertinggi (invoice, dashboard), in-app onboarding, jangan paksa semua sekaligus |
| R3 | **Build vs buy** — baru beli ClickUp+HubSpot | Duplikasi/sunk cost | MVP *augment* tools eksisting, bukan ganti; native hanya yang fragmentasinya sakit |
| R4 | **Data trust** — angka finance tak match cashbook | Kepercayaan hilang | GSheet tetap authoritative di MVP; rekonsiliasi; finance read-first |
| R5 | **Founder dependency pindah ke tool** | Bottleneck baru | DOA terkode, approval terdesentralisasi |
| R6 | **Single-channel revenue** (99,5% Dribbble) | Platform tak menyelesaikan demand | Altab OS memberi *alarm*, bukan demand; pasangkan dgn strategi marketing |
| R7 | **Scope creep** (40 modul) | Tak pernah selesai | Disiplin Must/Should/Could; gate per fase |
| R8 | **Security finance/HR** | Kebocoran gaji/PII | RBAC ketat, audit, 2FA, least privilege |

---

## 39. Open Questions

1. **Org/finance:** company.json menyebut "Happy (CFO) 30% profit share" tapi dashboard & memory menyebut VP Keuangan = Rohmad. Siapa pemilik finance de-facto sekarang? (memengaruhi role hierarchy & permission).
2. **Build vs configure:** apakah Altab benar-benar ingin *membangun* OS, atau target sebenarnya = *mengkonfigurasi* ClickUp+HubSpot maksimal + dashboard tipis? (menentukan seluruh effort).
3. **Developer allocation:** apakah ada kapasitas dev dedicated, atau ini side-project? (menentukan roadmap realistis).
4. **HubSpot jangka panjang:** native CRM menggantikan HubSpot, atau HubSpot tetap selamanya? (Phase 2 decision).
5. **Cashbook:** GSheet tetap authoritative selamanya, atau Altab OS mengambil alih finance? (menyentuh Non-Goal N1).
6. **Client portal adoption:** apakah klien (mayoritas luar negeri via Dribbble) mau pakai portal, atau lebih suka Slack/email? (validasi sebelum Phase 2).
7. **Altab Group timeline:** kapan multi-entity benar-benar dibutuhkan? (jangan over-engineer v1).
8. **Budget:** anggaran build/maintenance vs penghematan tools — ROI case perlu diangka-kan.

---

## 40. Appendix

**A. Ringkasan data grounding**
- Headcount 28 (24 FT, 4 freelance); 54% <1th tenure; payroll Rp 147,6 jt/bln (65% opex).
- Revenue YTD Rp 1,12 M; avg Rp 280 jt/bln; net margin 23,4%; free cash Rp 659 jt (3,72 bln).
- Leads YTD 206; deals 13; conv 11,7%; avg deal $2.262; Dribbble 88,8% leads / 99,5% revenue.
- Project types & workload: Big Monthly 25% / Mid 15% / Low 10% / Report 10%; cap 120%.
- Lifecycle proyek 7 tahap; RACI 5 area; profit split 40/30/20/10.

**B. Sumber**
`1-core-data/{company,team,financial-summary,pipeline-summary,active-projects,okr}.json`, `Document/Workflow/{flow_workflow_project,workflow_sales_outbound,workflow_monthly_report,flow_hiring_internship_onboarding}.md`, `document/RaciMatrix.md`, `output/2026-05-31/lorre-architecture-dashboard.html`.

**C. Glossary:** DOA (Delegation of Authority), AR (Account Receivable), MQL (Marketing Qualified Lead), QC (Quality Control), SLA (Service Level Agreement), LTV (Lifetime Value).

---

*Dokumen ini siap dipakai: designer (wireframe dari §12-16), PM (backlog dari §15 user stories & acceptance), engineer (estimation dari §24-27 & MVP §34), founder (roadmap §37 & keputusan §39). Rekomendasi tindak lanjut: jawab Open Questions §39 #1-3 dulu sebelum komit build — itu menentukan apakah ini proyek 6 bulan atau 2 tahun.*
