# PRD 3 — Gap Analysis (Altab OS)

**Tanggal:** 2026-06-13 · **Basis:** prd3.md vs platform saat ini (`frontend-react/`)
**Prioritas konflik:** PRD 3 > PRD 2 > PRD 1 (didokumentasikan di bawah).

> **Catatan altitude (selaras prd3 §8, §34, §38):** PRD 3 = company OS lengkap,
> tapi MVP-nya sengaja tipis = **"Visibility & Money & Capacity"** sebagai lapisan
> native di atas tools, BUKAN rebuild. Backend (SSO, Postgres, integrasi HubSpot/
> GSheet/Discord) **ditunda** sesuai arahan (frontend dimatangkan dulu). Gap DB/API
> dicatat tapi bukan fokus implementasi sekarang.

---

## 0. Reconciliation antar-PRD (konflik & resolusi)

| Isu | PRD 1 | PRD 2 | PRD 3 | Resolusi (PRD3 menang) |
|---|---|---|---|---|
| Identitas produk | Altab = produk **ERP/CRM SaaS dijual** | Odama internal tool | **Altab = agency; OS internal** (Non-Goal N5: bukan SaaS publik) | Perlakukan sebagai **internal company OS**. Modul "jualan" PRD1 (quote/order/product catalog) di-_reframe_ jadi pendukung, bukan inti. |
| Role model | admin/manager/member/client | pm/designer/developer | **Org penuh**: Founder/COO/VP/Lead PM/PM/CD/AD/Designer/Dev/HR/Finance/Client (RACI-aware) | Perluas role → model PRD3. |
| Currency | USD | – | **IDR + USD** (FX ~Rp17.378) | Tambah IDR/USD. |
| Daily standup/check-in | – | **dibangun penuh** | "tipis, integrasi Discord, Could" (§14) | **Pertahankan** yang sudah ada (jangan hapus); turunkan prioritas, tandai sbg pelengkap. |
| Finance | Quote→Order→Invoice→Payment penuh | – | **Invoice/AR + revenue recog**, no ledger (N1) | Pakai Invoice/AR PRD1 sbg fondasi; tambah termin/IDR-USD/recog. Quote/Order tetap (tak dihapus). |
| Projects | deal→project delivery | work projects + task board | **Lifecycle 7-tahap + milestone + QC + RACI** | Tambah lifecycle 7-stage native. |

---

## 1. Fully Implemented (sudah sesuai PRD 3)

| Area PRD 3 | Bukti di kode |
|---|---|
| Auth login + session + guard + sign-out | `workspaceStore`, `LoginPage`, `AppShell` guard |
| In-app notification (dasar) | `NotificationMenu` (blocked/overdue), badge, mark-read |
| Task board + status + history + notes + persist | Odama task board, `odamaDataStore` (persist localStorage) |
| Leave (cuti) request + approve/reject | `CheckInForm` (tab Cuti), `PMDashboardPage` |
| CRUD form (task/project) | `TaskFormModal`, `ProjectFormModal` (RHF + zod) |
| Design system + app shell + command palette + dark mode | `components/ui`, `layouts/*` |
| Data pipeline mock → store/service (API-ready) | `services/client.ts` seam, hooks |

## 2. Partially Implemented (ada, belum lengkap per PRD 3)

| Fitur PRD 3 | Yang sudah ada | Yang kurang |
|---|---|---|
| **Executive Dashboard + Alarms** (§15.5) | Dashboard pipeline/cash/delivery (Altab) + PM Dashboard (Odama) | 4-pilar company health **dalam satu layar**; **alarms** (runway<X, concentration>Y%, at-risk, overdue AR, PM overload); drill-down; forecast |
| **Invoice & AR** (§15.4) | InvoicesPage (AR aging, status, preview), Payments | Generate dari deal/milestone 1-klik; **IDR/USD + FX**; termin DP/milestone/final; overdue>3d reminder; revenue recognition → P&L roll-up |
| **Unified Lead + SLA** (§15.1) | Deals/pipeline (stage lead→won/lost), contacts, companies | **Multi-channel** (Dribbble/Web/LinkedIn/IG/Referral); **SLA timer + idle>7d alarm**; lost-reason wajib; **channel concentration metric**; lead inbox; Won→auto-spawn project+DP |
| **Approval & DOA** (§15.6) | Leave request + approve | **DOA routing** (kecil→divisi, besar→C-Level); tipe diskon/reimburse/freelance/self-dev; audit trail; SLA approval |
| **Project Lifecycle** (§15.2) | Projects + task board generik | **7-stage** (Kickoff→Moodboard→Wireframe→HiFi→Prototype→Development→Handover→Closed); milestone; health/at-risk flag; QC gate; handoff sign-off; testimonial |
| **People/Perf** (§15.7) | Team overview, check-in | KPI/OKR engine, monthly review packet, 360, onboarding journey |
| **Notification routing** (§19) | In-app dropdown | Routing by role/RACI, digest, mute, Discord push (backend) |
| **Roles/permission** (§22) | 3 role workspace | Matrix penuh 10 role + row-level (finance/HR) |

## 3. Missing Features (belum ada sama sekali)

- **Capacity & Workload Engine** (§15.3) — utilization % (weight 25/15/10/10), cap 120%, "Who's On Today", warning assign >120%. **Tidak ada.**
- **Unified Lead Inbox** (multi-channel) + SLA timer + channel concentration alarm.
- **Executive Dashboard 4-pilar + alarms** (sebagai layar khusus).
- **Approval/DOA engine** lintas tipe (polymorphic ApprovalRequest).
- **Sales Analytics** (channel health, lost-reason analysis) §9.1/§20.
- **Client 360 + Client Portal** (§12) — Phase 2.
- **KPI/OKR + Performance/360** (§15.7) — Phase 2.
- **Recruitment ATS, Onboarding journeys** (§9.3) — Phase 2/3.
- **Knowledge/SOP library, Freelancer DB, Proposal mgmt, AI Assistant** — Should/Phase.
- **Org structure / multi-entity** (Altab Group) — Phase 3.

## 4. Business Logic Gaps (workflow belum sesuai)

- **Lead→Cash chain otomatis** (§16.1): Won → auto-spawn Project + draft DP invoice; milestone complete → termin invoice + revenue recog. **Belum ada.**
- **Capacity gate**: assign >120% harus blok/peringatan + eskalasi. **Belum.**
- **At-Risk auto-flag**: milestone telat → flag + eskalasi COO. **Belum.**
- **SLA lead idle >7h** → alarm + reassign. **Belum.**
- **DOA**: threshold menentukan approver. **Belum.**
- **Revenue recognition** saat invoice paid → roll-up P&L. **Belum.**

## 5. Permission Gaps

- Role saat ini (pm/designer/developer) ≪ matrix PRD3 §22 (10 role + Client).
- Belum ada **row-level** untuk finance/payroll/HR (PRD3 §28).
- Belum ada **RACI-aware** access (A=approve, R=edit, C=comment, I=view).
- *Catatan:* enforcement sungguhan = backend; di frontend baru gating nav/halaman.

## 6. Database Gaps *(deferred — backend session)*

Entitas PRD3 §25 belum ada sbg schema (frontend pakai tipe + mock): `Organization/Entity`,
`Lead(channel, sla_due, lost_reason)`, `Deal(probability, expected_close)`, `Client(satisfaction, ltv)`,
`Milestone(invoice_trigger)`, `QCReview`, `RevenueRecord`, `FinancialPeriod`, `OKR/KPIResult`,
`Candidate`, `Freelancer`, `ApprovalRequest(polymorphic)`, `SOPDoc`, `AuditLog`, `AutomationRule`.

## 7. API Gaps *(deferred — backend session)*

Endpoint §26 (`/leads`, `/deals`, `/projects/{id}/milestones`, `/invoices`, `/approvals`,
`/okrs`, `/dashboard/exec`, `/webhooks`) + event bus (LeadWon, MilestoneCompleted, InvoicePaid,
CapacityExceeded) + integrasi (HubSpot/GSheet/Discord/Calendar). Semua backend → ditunda.
Frontend tetap pakai seam `services/client.ts` + path `/v1/...` agar siap disambung.

## 8. UI/UX Gaps (page/component yang belum ada)

- Page: **Capacity/Workload**, **Lead Inbox**, **Executive (4-pilar+alarms)**, **Approvals (DOA inbox)**, **Sales Analytics**, **Client 360**, **Project lifecycle detail (7-stage + milestone + QC + handoff)**.
- Component: AlarmCard/AlarmList, UtilizationBar/CapacityHeatmap, LeadCard (channel/SLA), ApprovalCard, LifecycleStepper, MilestoneList, QCQueue, CurrencyAmount (IDR/USD).
- Navigation: lifecycle-based primary nav (Sales·Projects·Clients·Finance·People·Knowledge) + quick-create (§13). Saat ini nav masih campuran modul Altab + Workspace.
- Mobile: approve + status + standup (§13/§33) — perlu audit responsif.

---

## 9. Ringkasan prioritas (frontend-implementable, selaras PRD3 MVP §34)

**Bisa dibangun sekarang (frontend, mock/persist):**
1. Capacity & Workload Engine (§15.3) — *Missing, MVP Must*
2. Executive Dashboard + Alarms (§15.5) — *Partial→lengkapi, MVP Must*
3. Unified Lead Inbox + SLA + channel + concentration (§15.1) — *Partial, MVP Must*
4. Approval/DOA inbox lintas tipe (§15.6) — *Partial, MVP Must*
5. Project Lifecycle 7-stage + milestone + at-risk + handoff (§15.2) — *Partial, MVP Must*
6. Invoice generate + IDR/USD + termin + overdue reminder + revenue recog (§15.4) — *Partial, MVP Must*
7. Role model + permission matrix §22 (gating frontend) — *Partial, MVP Must*
8. Lifecycle-based navigation + quick-create (§13) — *UI gap*

**Ditunda (backend / Phase 2-3):** SSO/RBAC enforcement, integrasi HubSpot/GSheet/
Discord, Client Portal, KPI/OKR engine, ATS, Knowledge base, AI Assistant, multi-entity.

**Tidak dikerjakan (Non-Goals):** ledger/akunting penuh (N1), ganti Figma/Adobe (N2),
chat platform (N3), multi-tenant SaaS publik (N5).
