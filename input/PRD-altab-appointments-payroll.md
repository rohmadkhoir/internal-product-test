# PRD — Altab · Module Addendum
### Appointments & Scheduling · HR Foundations & Payroll (Indonesia)

> *Continuation of the Altab ERP + CRM PRD. Read together with `PRD-altab-erp-crm.md` (v1.0). This addendum extends — it does not replace — that document.*

| Field | Value |
|---|---|
| **Document Version** | 1.1 (addendum to base PRD v1.0) |
| **Date** | 2026-06-15 |
| **Author** | PRD Architect (agent) |
| **Owner** | Rohmad |
| **Status** | Draft — for review |
| **Classification** | Confidential — Internal & Investor Use |
| **Extends** | `PRD-altab-erp-crm.md` v1.0 (2026-06-13) |
| **Scope of this addendum** | Two new capability areas: **(A) Appointments & Scheduling**, **(B) HR Foundations + Payroll (Indonesia-first)** |
| **Primary sources** | `research/erp-crm-benchmark-report.md` (Odoo *Appointments* + HR/Payroll superset), `Reference/PRD raf.md` (Odama daily-check-in / attendance / leave / overtime patterns), `research/payroleg.json` (real BCA salary-disbursement batch format) |

> **Provenance & verification note (inherits base PRD discipline):** Indonesia statutory rates (PPh 21 / TER, BPJS, overtime multipliers, PTKP, THR, leave entitlements) **change annually and by regulation**. Every statutory number in §B is tagged **`⚠︎ verify`** and must be treated as a *configurable rate table*, never a hardcoded constant. Verify against the current `PMK` / `PP` / `Permenaker` before any payroll go-live.

---

## 0. How to read this addendum (for the frontend agent)

This document mirrors the **section conventions of base PRD v1.0** so you can wire screens without re-learning the system:

- **Module specs** follow the same 7-part shape as base §8: **Purpose · Key Features (priority) · Workflow · Inputs · Outputs · Dependencies · Success Metrics.**
- **New entities** are added to the base data model (base §11); they carry `tenant_id` + RLS exactly like every existing table.
- **New routes** slot into the existing IA tree (base §7) — shown in §A3 / §B3 below.
- **New API endpoints** follow base §12 conventions (REST/JSON, RBAC scopes, domain events).
- **New roles** extend the base RBAC matrix (base §14).
- Priorities reuse base tags: **P0 = MVP of this module set**, **P1 = next**, **P2 = later**. Note: these modules as a whole sit in the base roadmap as **Phase 2–3** (see §C4) — "P0" here means "must-have *within* the Appointments/Payroll release," not "ship before quote-to-cash."

### 0.1 Scope-change disclosure (important — read before building)
Base PRD v1.0 deliberately listed **Payroll and the full HR suite as a Phase 3 Non-Goal** (base §3.4) and avoided tax-compliance depth (base §16). **This addendum formally promotes Appointments and Payroll into the roadmap at the Owner's direction.** Two honest consequences:

1. **Payroll reintroduces statutory tax computation** (PPh 21) that base §16 had pushed out. We mitigate by keeping it **Indonesia-only and table-driven** (bounded, unlike multi-country GL), and by **still pushing the resulting journal to Xero/QuickBooks** rather than building a general ledger (consistent with base §3.4 / §17).
2. **This is the single largest scope expansion since v1.0.** It must be gated behind a feature flag and sold as a distinct module (see §C3 pricing), so it does not destabilize the core quote-to-cash thesis.

### 0.2 Table of contents
- [A. Appointments & Scheduling](#a-appointments--scheduling)
- [B. HR Foundations & Payroll](#b-hr-foundations--payroll-indonesia-first)
- [C. Cross-cutting: Data Model, API, RBAC, Automation, Pricing, Roadmap, Risks, Open Questions](#c-cross-cutting-additions)

---

# A. Appointments & Scheduling

> **Positioning decision (locked):** *Booking + service ops* — a public booking experience (à la Odoo *Appointments* / Calendly) that creates real CRM records, not just an internal meeting scheduler. This **supersedes and expands** the "Meeting Scheduler" line item in base §8.2 (which was P1).

## A1. Why this module

The benchmark (base research §2.2) lists **Appointments** under Odoo's *Services* group; HubSpot ships meeting links inside Sales Hub. For Altab's target segments — **agencies, professional services, and service-led SMBs (consultants, clinics, studios, repair/field shops)** — the ability for a customer to **self-book a time** is both a lead-capture funnel *and* the front door to the quote-to-cash spine. A booking is a high-intent signal that should land directly on the CRM timeline and, when the service is paid, flow into an invoice.

**JTBD:** *When a prospect wants to talk to / be served by us, I want them to self-book an available slot with the right person/resource, so a contact + calendar event + activity are created automatically and (if paid) an invoice is issued — without email ping-pong.*

## A2. Personas touched (extends base §5)

| Persona | New need here |
|---|---|
| **Scheduler / Front-desk** *(new)* | Manage appointment types, staff availability, resources; handle reschedules/no-shows. |
| **Sales Rep / Consultant / Service staff** | Own a bookable calendar; get booked; see context before the meeting. |
| **Booking customer (external)** | Self-serve: pick service → person/resource → slot → confirm → (optionally) pay. |
| **Ops/PM** | Convert a completed appointment into a deal/project where relevant. |

## A3. Information architecture additions (extends base §7)

```text
Altab
├── CRM (front office)
│   └── …(existing)
│
├── APPOINTMENTS                    [NEW — Phase 2]
│   ├── Calendar (day/week/staff/resource views)
│   ├── Appointment Types (services)
│   ├── Availability (working hours + exceptions)
│   ├── Resources (rooms/equipment)
│   ├── Bookings (list/board, status pipeline)
│   └── Booking Pages (public links / embed)
│
└── SETTINGS
    └── Appointments
        ├── Reminders & confirmations (email / WhatsApp)
        ├── Booking form fields
        └── Calendar sync (Google/Outlook)
```

**Public surface (no auth):** `/(book)/:tenantSlug/:typeSlug` — the hosted booking page (mobile-first; mirrors the base "client portal" external-surface pattern).

## A4. Module spec — Appointments & Scheduling

**Purpose:** Let customers self-book the right service with the right staff/resource at an available time, creating CRM records and (optionally) starting quote-to-cash — with confirmations, reminders, reschedule/cancel, and no double-booking.

| Feature | Description | Priority |
|---|---|---|
| **Appointment Types** | Service definition: name, duration, buffers (before/after), location type (in-person / video / phone), price (optional), assigned staff pool, required resource, capacity (1:1 or group), color, custom booking-form fields, public slug | P0 |
| **Availability rules** | Per-staff weekly working hours + date-specific **exceptions** (block/extra); timezone-aware; min-notice and max-horizon windows | P0 |
| **Slot engine** | Computes free slots from: staff hours − existing bookings − buffers − resource conflicts − leave (links to §B Leave). Prevents double-booking via transactional hold | P0 |
| **Public booking page** | Hosted, no-login, mobile-first: choose type → staff (or "any") → slot → fill form → confirm. Branded per tenant | P0 |
| **Booking record + timeline** | Creates/links **Contact**, logs an **Activity** on the timeline, creates an **Appointment** entity; optional link to **Deal** | P0 |
| **Confirmations & reminders** | Email confirm immediately; reminder T-24h / T-1h via email and **WhatsApp** (integration §C2); .ics attachment | P0 (email) / P1 (WA) |
| **Reschedule / cancel / no-show** | Self-serve links for customer; staff actions; status transitions feed automation + metrics | P0 |
| **Paid appointments** | If type has a price → on confirm, generate **Invoice + payment link** (reuses base §8.4 quote-to-cash); booking can require prepayment | P1 |
| **Calendar sync** | Two-way Google/Outlook so external busy-time blocks Altab slots and vice-versa (reuses base email/calendar integration) | P1 |
| **Resources & group bookings** | Rooms/equipment with capacity; group/class bookings (N attendees per slot) | P1 |
| **Round-robin / pooled assignment** | "Any available" distributes across a staff pool (load-balanced) | P1 |
| **AI scheduling assist** | NL booking ("find me 30 min with Sari next week"), no-show risk flag, smart reminder timing (base §18 AI layer) | P2 |

- **Workflow (public):** open booking page → pick type → pick staff/"any" → engine shows open slots → customer picks + fills form → (optional prepay) → **confirm** → system creates Contact (dedupe) + Appointment + Activity + calendar event + sends confirmation → reminders fire → staff marks **completed / no-show** → (optional) convert to Deal/Project.
- **Workflow (internal):** staff or scheduler books on behalf of a contact from the Calendar or a Contact record.
- **Inputs:** appointment types, staff availability, resources, contact details, booking-form answers, payment (if paid).
- **Outputs:** Appointment record, calendar event, timeline Activity, confirmation/reminder messages, optional Invoice+payment, booking-funnel metrics.
- **Dependencies:** CRM core (Contact/Activity), Calendar/Email integration, Payments (for paid types), Leave module §B (availability), Notifications/WhatsApp.
- **Success Metrics:** booking-page conversion rate; % bookings auto-creating a Contact; no-show rate; reschedule rate; % paid appointments collected via link; time-to-confirm.

## A5. User stories — Appointments

- **P0** — As a *scheduler*, I want to define an Appointment Type (duration, buffers, price, eligible staff, resource), so customers can book a real service. *(AC: type has duration, buffers, ≥1 staff, optional price, public slug; appears on booking page.)*
- **P0** — As a *staff member*, I want to set weekly working hours + one-off exceptions, so I'm only booked when actually available. *(AC: slot engine never offers a time outside hours, inside a buffer, during an existing booking, or during approved leave.)*
- **P0** — As a *customer*, I want to self-book on a mobile page without an account, so I avoid email back-and-forth. *(AC: booking completes in ≤3 steps on mobile; confirmation email + .ics within 1 min.)*
- **P0** — As a *rep*, I want each booking to appear on the Contact's timeline with the form answers, so I have context before the call. *(AC: Activity created with `related_to` = contact; form answers stored on the Appointment.)*
- **P1** — As a *clinic/agency owner*, I want paid appointments to require prepayment via link, so no-shows cost me less. *(AC: type flagged `prepaid` → confirm blocked until payment success → Invoice marked paid, linked to Appointment.)*
- **P1** — As a *customer*, I want a one-click reschedule/cancel link, so I can self-manage. *(AC: links honor min-notice rules; status + timeline update; staff notified.)*
- **P2** — As *any user*, I want to ask the AI "book 30 min with Sari next week morning," so scheduling is conversational.

## A6. Appointment status model

`scheduled → confirmed → completed` with side-branches `rescheduled`, `canceled`, `no_show`. Each transition emits a domain event (§C2). Reschedule preserves history (audit), mirroring the base "history retained" pattern in `Reference/PRD raf.md` §8.3.

---

# B. HR Foundations & Payroll (Indonesia-first)

> **Decisions locked:** (1) **Dedicated Attendance module** (separate from the base Timesheet→billing in base §8.5) — Timesheet = *billable project time (revenue)*, Attendance = *presence/hours for payroll (cost)*; they may share a time-entry UI but post to different ledgers. (2) **Native PPh 21 (TER 2024) + BPJS computation**, while still pushing the payroll *journal* to Xero/QuickBooks (no GL build). (3) **Disbursement batch mirrors the real `research/payroleg.json` BCA format**, and supports **non-employee (freelance) payees**.

## B1. Why this module & the dependency chain

Payroll cannot exist alone — it consumes **who works** (Employee), **how much/when they worked** (Attendance), **time off** (Leave), and **extra hours** (Overtime). The `Reference/PRD raf.md` (Odama) document already models the *front end* of this: a **daily check-in** that records work categories, **availability hours (8-hour annotation with green/yellow/red states)**, a **separate Lembur (overtime) tab**, and a **Cuti (leave) tab requiring HR approval** — and even asks the right question: *"if someone is available but enters no hours, is that NULL / not-working?"* (we answer this in §B4.2). We adopt that exact mental model as Altab's Attendance foundation and extend it into a compliant Indonesian payroll engine.

**Build order within this module set:** `Employee → Attendance + Leave + Overtime → Salary Structure → Payroll Run → Payslip → Disbursement → Accounting/Tax push`.

```mermaid
flowchart LR
    EMP["Employee + Salary Structure"] --> ATT["Attendance (daily check-in / hours)"]
    EMP --> LV["Leave (Cuti) + approval"]
    EMP --> OT["Overtime (Lembur) + approval"]
    ATT --> RUN["Payroll Run (period)"]
    LV --> RUN
    OT --> RUN
    RUN --> CALC["Calc engine: gross + allowances + OT + BPJS + PPh21"]
    CALC --> SLIP["Payslips"]
    SLIP --> DISB["Disbursement Batch (BCA format) + payee: employee/freelance"]
    SLIP --> ACC["Journal push: Xero / QuickBooks"]
    DISB --> PAY["Bank transfer / Xendit disbursement"]
```

## B2. Personas added (extends base §5)

| Persona | Goals | Pain today | Altab usage |
|---|---|---|---|
| **HR / Payroll Admin** *(new)* | Run accurate, on-time, compliant payroll; manage people data, leave, overtime | Spreadsheet payroll; manual PPh 21/BPJS; manual BCA transfer list | Employee directory, payroll run, payslips, disbursement export, statutory reports |
| **Employee (self-service)** *(new)* | Check in, request leave/overtime, view payslip | No visibility into balance/payslip; WA-based requests | Daily check-in, leave/overtime requests, payslip portal |
| **Approver (Manager/HR)** | Approve leave & overtime fairly, on time | Approvals over chat, no trail | Approval inbox with audit trail |
| **Finance** (existing) | Reconcile payroll cost to books | Manual journal entry | Auto journal push (Xero/QBO), disbursement reconciliation |

## B3. IA additions (extends base §7)

```text
Altab
├── HR & PEOPLE                     [NEW — Phase 3]
│   ├── Employees (directory)
│   ├── Departments / Org
│   ├── Attendance (calendar + daily check-in)
│   ├── Leave (Cuti) — requests, balances, approvals
│   ├── Overtime (Lembur) — requests, approvals
│   └── Me (self-service: my check-in, my leave, my payslips)
│
├── PAYROLL                         [NEW — Phase 3]
│   ├── Payroll Runs (period list)
│   ├── Run detail (employee lines → payslips)
│   ├── Salary Components & Structures
│   ├── Disbursement Batches (BCA export)
│   └── Statutory Reports (PPh 21 / BPJS / THR)
│
└── SETTINGS
    └── Payroll
        ├── Rate tables (PPh 21 TER, PTKP, BPJS %, OT multipliers)  ⚠︎ verify
        ├── Pay schedule & cutoff
        ├── Bank / disbursement config
        └── Tax & company identifiers (NPWP, BPJS company no.)
```

**Daily check-in surface (employee, mobile-first)** — adopts `Reference/PRD raf.md` §7 with a floating quick-action button and time-state color coding:
- 🟢 **Green** — required daily hours met (e.g., 8h logged).
- 🟡 **Yellow** — checked in, still has free capacity (<8h / available).
- 🔴 **Red** — not checked in today.

The check-in form uses **three tabs** (directly from the Odama reference §8.2):
1. **Daily standup / work** — work category, task/project (optional), **availability hours** (this is the payroll-relevant figure).
2. **Lembur (overtime)** — logged separately so normal hours and overtime never conflict; routes to overtime approval.
3. **Cuti (leave)** — submit leave (dates + reason + type); routes to HR approval.

## B4. Module spec — HR Foundations (Employee · Attendance · Leave · Overtime)

**Purpose:** Maintain the people + time data that payroll consumes, with self-service check-in and approval workflows.

### B4.1 Employee & Org
| Feature | Description | Priority |
|---|---|---|
| Employee record | Links to a User (optional — non-login staff/freelance allowed). Fields: employee_number (NIP), full name, join/end date, employment_type (permanent/contract/probation/intern/**freelance**), department, position, manager, status | P0 |
| Statutory identity | `npmk`/**NPWP**, **PTKP status** (TK/0…K/3), **BPJS Kesehatan no.**, **BPJS Ketenagakerjaan no.** | P0 |
| Payout identity | bank name, **account number**, account holder name (drives disbursement — see §B6) | P0 |
| Compensation | base salary, currency (IDR default), pay frequency (monthly default) | P0 |
| Departments / org tree | parent/child, department head | P1 |

### B4.2 Attendance
| Feature | Description | Priority |
|---|---|---|
| Daily check-in | Per working day; availability hours; window + midnight reset + weekend-overtime opt-in + **backfill up to 3 months** (all from Odama ref §8.2) | P0 |
| Attendance record | date, check_in_at, check_out_at, work_hours, status (present/late/wfh/absent/leave/holiday), source (check_in/manual/biometric-import) | P0 |
| Color/time states | 🟢 met / 🟡 available / 🔴 missing (ref §7) | P0 |
| Calendar + corrections | Month view; HR manual correction with audit | P1 |
| Biometric/CSV import | Bulk import machine logs | P2 |

> **Resolves the Odama open question** (*"available but no hours entered → NULL?"*): a submitted check-in with **availability but zero logged task hours** is treated as **present at standard scheduled hours** (configurable default, e.g., 8h), **not NULL**. NULL = *no check-in at all* (🔴). Payroll treats 🔴 days per the absence policy in rate settings (paid/unpaid/deduct), never as silent zero.

### B4.3 Leave (Cuti)
| Feature | Description | Priority |
|---|---|---|
| Leave types | annual (cuti tahunan), sick (sakit), unpaid, maternity, special; paid flag; default quota | P0 |
| Balance & accrual | Entitled/used/remaining per year; accrual rule (e.g., 12 days after 12 months — `⚠︎ verify` UU Ketenagakerjaan/Cipta Kerja) | P0 |
| Request → approval | Employee submits (dates, reason, attachment) → manager/HR approves → blocks attendance days + feeds payroll | P0 |
| Half-day / hourly leave | Partial-day support | P1 |

### B4.4 Overtime (Lembur)
| Feature | Description | Priority |
|---|---|---|
| Overtime request | date, hours, type (workday / rest-day / public-holiday), reason → approval | P0 |
| Statutory multipliers | Hourly base = **1/173 × monthly salary**; workday 1st hour ×1.5, subsequent ×2; rest-day/holiday tiered (×2 / ×3 / ×4) — **all `⚠︎ verify` against PP 35/2021**; stored as an editable rate table | P0 |
| Computed amount | Auto-calc on approval; flows into payroll run | P0 |

- **Inputs:** check-ins, leave/overtime requests, employee master + salary.
- **Outputs:** per-day attendance, approved leave/overtime, hours feeding payroll, balances.
- **Dependencies:** Auth/Users (employee↔user link), Notifications (approvals), Payroll (consumer), Appointments (leave blocks bookable slots — §A4).
- **Success Metrics:** daily check-in rate; approval turnaround time; % attendance auto-derived vs manually corrected; leave-balance accuracy.

## B5. Module spec — Payroll

**Purpose:** Compute correct Indonesian net pay (gross + allowances + overtime − BPJS − PPh 21 − other deductions), produce auditable payslips, export a bank disbursement batch, and push the journal to accounting — on a repeatable, approvable monthly run.

| Feature | Description | Priority |
|---|---|---|
| **Salary components** | Earnings & deductions; calc_type (fixed / % / formula); flags: taxable?, BPJS-base?, prorate? | P0 |
| **Employee salary structure** | Assign components + amounts with effective dates; supports tunjangan (allowances), potongan (deductions), loans/cicilan | P0 |
| **Payroll run** | Pick period (month/year) + pay date → pull attendance/leave/overtime → calculate → review → approve → pay → close | P0 |
| **Calc engine — BPJS** | Kesehatan 4% employer / 1% employee (ceiling); Ketenagakerjaan: JHT 3.7%/2%, JKK risk-based, JKM 0.3%, JP 2%/1% (ceiling) — **all `⚠︎ verify`, table-driven** | P0 |
| **Calc engine — PPh 21** | **Monthly = TER method** (Tarif Efektif Rata-rata, PP 58/2023 / PMK 168/2023): TER category A/B/C from PTKP status × monthly gross. **December/final = annual Pasal-17 progressive true-up**. Rate tables editable — **`⚠︎ verify`** | P0 |
| **Overtime & proration** | Pull approved overtime amounts; prorate for mid-month joiners/leavers; unpaid-leave deduction | P0 |
| **Payslip** | Per-employee breakdown (earnings, deductions, employer contributions, net); branded PDF; self-service portal | P0 |
| **Disbursement batch** | Generate **BCA-format** transfer batch (see §B6) for employees **and freelance payees**; export CSV/XLSX + (P1) Xendit bulk disbursement | P0 export / P1 API |
| **Accounting push** | Post payroll journal (salary expense, BPJS payable, PPh 21 payable, net payable) to Xero/QuickBooks — **no GL built in Altab** | P1 |
| **THR / bonus runs** | Off-cycle run for Tunjangan Hari Raya (1× salary ≥12 months, pro-rata otherwise — `⚠︎ verify`) and ad-hoc bonuses | P1 |
| **Statutory reports** | PPh 21 recap / bukti potong (Form 1721-A1), BPJS contribution report, payroll register | P1 |
| **AI assist** | Anomaly detection (pay deviates >X% vs prior month), payslip Q&A ("why is my tax higher?"), NL payroll summary (base §18) | P2 |

- **Workflow:** HR opens period → engine drafts payslips from master + attendance/leave/overtime → HR reviews exceptions (anomalies flagged) → **approve** (locks the run) → **generate disbursement batch** → execute bank transfer / Xendit → mark paid → **push journal** → publish payslips → close period.
- **Inputs:** employee master, salary structures, approved attendance/leave/overtime, statutory rate tables, pay calendar.
- **Outputs:** payslips (PDF + portal), disbursement batch (BCA), accounting journal, statutory reports, payroll metrics.
- **Dependencies:** HR Foundations §B4, Payments/disbursement (§C2), Accounting sync (base §17), Notifications, AI layer.
- **Success Metrics:** payroll cycle time (hours from open→paid); calc accuracy (zero post-approval corrections target); on-time pay rate; % disbursed via generated batch; statutory filing readiness.

> **Scope guard (consistent with base §3.4 / §16):** Altab computes payroll-scoped PPh 21 + BPJS for **Indonesia only**, exposes everything as **editable rate tables**, and **does not** build a general ledger, multi-country tax engine, or e-filing submission to DJP/BPJS portals in this phase (export reports for manual/partner filing; direct e-filing is a later candidate).

## B6. Disbursement batch — schema mirrors `research/payroleg.json`

The disbursement export reproduces the **exact column set of the real BCA batch** the Owner uses today, so the generated file drops into the existing bank workflow with zero reformatting.

**`DisbursementLine` (CRUD table) — fields 1:1 with `payroleg.json`:**

| Column (export header) | Field | Source | Notes |
|---|---|---|---|
| **No** | `seq` | auto | Row sequence within batch |
| **Transaction ID** | `transaction_id` | auto | Pattern `DDMMYY-NN` (matches sample `280426-01`) |
| **Transfer Type** | `transfer_type` | config | Bank code, e.g. `BCA` (multi-bank ready) |
| **Credited Account** | `credited_account` | Employee/Payee payout identity | Destination account number |
| **Receiver Name** | `receiver_name` | Employee/Payee | Account holder name |
| **Amount** | `amount` | Payslip `net_pay` (or freelance invoice) | IDR, 2-dp |
| **NIP** | `nip` | Employee `employee_number` | `-` when payee has none (e.g., freelance) |
| **Remark** | `remark` | run config | e.g. `GAJI APR 26` (employee) / `FREELANCE ODAMA` (freelance) |

**Key behaviors derived from the sample data:**
- **Mixed payee types in one batch:** employees (`Remark: GAJI …`) and **non-employee freelancers** (`Remark: FREELANCE ODAMA`, `NIP: -`) coexist. The model therefore supports a **`Payee`** that is *either* an `Employee` *or* a free-standing freelance payee (name + account + amount, no payslip/tax engine).
- **Remark is run-configurable** (period label + category), defaulting to `GAJI {MON} {YY}`.
- Export formats: **CSV + XLSX** matching the header order above; (P1) push as **Xendit bulk disbursement** payload.

## B7. User stories — HR & Payroll

- **P0** — As an *HR admin*, I want to create an employee with NIP, PTKP status, NPWP, BPJS numbers, bank account, and base salary, so payroll has everything it needs. *(AC: required statutory + payout fields validated; employee appears in directory.)*
- **P0** — As an *employee*, I want to check in daily (work tab), and submit overtime/leave on separate tabs, so my hours are recorded correctly and approvals are tracked. *(AC: three-tab form; overtime & leave route to approver; states 🟢🟡🔴 reflect daily status.)*
- **P0** — As a *manager/HR*, I want an approval inbox for leave and overtime with an audit trail, so decisions are accountable. *(AC: approve/reject with timestamp + approver; status visible to requester.)*
- **P0** — As a *payroll admin*, I want to run monthly payroll that auto-pulls attendance/leave/overtime and computes BPJS + PPh 21 (TER), so I stop using spreadsheets. *(AC: draft payslips generated; per-line breakdown auditable; rates pulled from editable tables.)*
- **P0** — As a *payroll admin*, I want to approve a run and export a **BCA disbursement batch** (employees + freelancers) matching our current bank format, so I just upload it. *(AC: export columns == `payroleg.json`; mixed GAJI/FREELANCE remarks; NIP `-` allowed.)*
- **P0** — As an *employee*, I want to view/download my payslip, so I see my earnings, deductions, and net. *(AC: payslip PDF + portal; shows BPJS employee + PPh 21 + net.)*
- **P1** — As *finance*, I want the payroll journal pushed to Xero/QuickBooks, so books reconcile without manual entry.
- **P1** — As an *HR admin*, I want an off-cycle **THR** run, so I pay holiday allowance compliantly.
- **P2** — As a *payroll admin*, I want AI to flag any payslip deviating >20% from last month, so I catch errors before paying.

## B8. Payroll run status model

`draft → calculated → approved → paid → closed` (with `reopened` audit branch before `closed`). Approval **locks inputs** (attendance/overtime/leave snapshot) so numbers can't drift post-approval. Each transition emits an event (§C2) and is permission-gated (§C3).

---

# C. Cross-cutting additions

## C1. Data model additions (extends base §11)

All new tables carry `tenant_id` + RLS, exactly like base entities. New entities (base MVP entities unchanged):

| Entity | Key fields | Relationships |
|---|---|---|
| **AppointmentType** | tenant_id, name, slug, duration_min, buffer_before, buffer_after, location_type, price, capacity, color, is_public, form_schema(json) | → StaffAvailability, Resource, Appointment |
| **StaffAvailability** | tenant_id, user_id, weekday, start_time, end_time, timezone | → User |
| **AvailabilityException** | tenant_id, user_id, date, type(block/extra), start_time, end_time | → User |
| **Resource** | tenant_id, name, type(room/equipment), capacity | → AppointmentType, Appointment |
| **Appointment** | tenant_id, appointment_type_id, staff_id, resource_id, contact_id, deal_id?, invoice_id?, start_at, end_at, status, source, form_answers(json), meeting_link, reminder_state | → Contact, Deal, Invoice, Activity |
| **Employee** | tenant_id, user_id?, employee_number(NIP), full_name, join_date, end_date, employment_type, department_id, position, manager_id, status, npwp, ptkp_status, bpjs_kes_no, bpjs_tk_no, bank_name, bank_account, base_salary, currency | → Department, User, SalaryStructure, Attendance, Payslip |
| **Department** | tenant_id, name, parent_id, head_id | → Employee |
| **SalaryComponent** | tenant_id, name, type(earning/deduction), calc_type(fixed/pct/formula), taxable, bpjs_base, prorate | → EmployeeSalaryStructure |
| **EmployeeSalaryStructure** | tenant_id, employee_id, component_id, amount, effective_from | → Employee, SalaryComponent |
| **AttendanceRecord** | tenant_id, employee_id, date, check_in_at, check_out_at, work_hours, availability_hours, status, source | → Employee |
| **LeaveType** | tenant_id, name, paid, default_quota_days, accrual_rule | → LeaveRequest, LeaveBalance |
| **LeaveBalance** | tenant_id, employee_id, leave_type_id, year, entitled, used, remaining | → Employee, LeaveType |
| **LeaveRequest** | tenant_id, employee_id, leave_type_id, start_date, end_date, days, reason, attachment, status, approver_id | → Employee, LeaveType |
| **OvertimeRequest** | tenant_id, employee_id, date, hours, ot_type(workday/restday/holiday), multiplier, reason, status, approver_id, computed_amount | → Employee |
| **PayrollRun** | tenant_id, period_month, period_year, pay_date, status, total_gross, total_net, total_tax, total_bpjs, run_by, approved_by | → Payslip, DisbursementBatch |
| **Payslip** | tenant_id, payroll_run_id, employee_id, gross, total_earnings, total_deductions, bpjs_employee, bpjs_employer, pph21, net_pay, status, lines(json) | → PayrollRun, Employee, PayslipLine |
| **PayslipLine** | tenant_id, payslip_id, component_name, type(earning/deduction/employer), amount, taxable | → Payslip |
| **Payee** | tenant_id, kind(employee/freelance), employee_id?, name, bank_name, account_number, default_remark | → DisbursementLine |
| **DisbursementBatch** | tenant_id, payroll_run_id?, transfer_type, period_label, status, total_amount, created_by | → DisbursementLine |
| **DisbursementLine** | tenant_id, batch_id, seq, transaction_id, transfer_type, credited_account, receiver_name, amount, nip, remark, payee_id, payslip_id? | → DisbursementBatch, Payee, Payslip |
| **RateTable** *(config)* | tenant_id, kind(ter/ptkp/bpjs/ot), effective_from, payload(json) | — (drives calc engine; `⚠︎ verify`) |

```mermaid
erDiagram
    APPOINTMENT_TYPE ||--o{ APPOINTMENT : "booked as"
    APPOINTMENT_TYPE ||--o{ STAFF_AVAILABILITY : "served by"
    RESOURCE ||--o{ APPOINTMENT : "uses"
    CONTACT ||--o{ APPOINTMENT : "books"
    APPOINTMENT ||--o| INVOICE : "may bill"
    APPOINTMENT ||--o{ ACTIVITY : "timeline"

    DEPARTMENT ||--o{ EMPLOYEE : "groups"
    EMPLOYEE ||--o{ EMPLOYEE_SALARY_STRUCTURE : "has"
    SALARY_COMPONENT ||--o{ EMPLOYEE_SALARY_STRUCTURE : "used in"
    EMPLOYEE ||--o{ ATTENDANCE_RECORD : "logs"
    EMPLOYEE ||--o{ LEAVE_REQUEST : "requests"
    LEAVE_TYPE ||--o{ LEAVE_REQUEST : "of type"
    LEAVE_TYPE ||--o{ LEAVE_BALANCE : "tracked by"
    EMPLOYEE ||--o{ OVERTIME_REQUEST : "files"
    EMPLOYEE ||--o{ PAYSLIP : "paid via"
    PAYROLL_RUN ||--o{ PAYSLIP : "produces"
    PAYSLIP ||--o{ PAYSLIP_LINE : "breaks into"
    PAYROLL_RUN ||--o| DISBURSEMENT_BATCH : "exports"
    DISBURSEMENT_BATCH ||--o{ DISBURSEMENT_LINE : "contains"
    PAYEE ||--o{ DISBURSEMENT_LINE : "receives"
    PAYSLIP ||--o| DISBURSEMENT_LINE : "settled by"

    EMPLOYEE {
        uuid id PK
        uuid tenant_id FK
        string employee_number
        string ptkp_status
        string npwp
        string bank_account
        decimal base_salary
        string employment_type
    }
    APPOINTMENT {
        uuid id PK
        uuid tenant_id FK
        uuid appointment_type_id FK
        uuid staff_id FK
        uuid contact_id FK
        timestamp start_at
        string status
    }
    PAYROLL_RUN {
        uuid id PK
        uuid tenant_id FK
        int period_month
        int period_year
        string status
        decimal total_net
    }
    PAYSLIP {
        uuid id PK
        uuid payroll_run_id FK
        uuid employee_id FK
        decimal gross
        decimal bpjs_employee
        decimal pph21
        decimal net_pay
    }
    DISBURSEMENT_LINE {
        uuid id PK
        int seq
        string transaction_id
        string transfer_type
        string credited_account
        string receiver_name
        decimal amount
        string nip
        string remark
    }
```

**Index hot paths:** `(tenant_id, staff_id, start_at)` on Appointment (slot engine); `(tenant_id, employee_id, date)` on AttendanceRecord; `(tenant_id, payroll_run_id)` on Payslip; `(tenant_id, batch_id, seq)` on DisbursementLine.

## C2. API & domain events (extends base §12)

| Method | Endpoint | Description | Auth scope |
|---|---|---|---|
| GET | `/v1/appointment-types` / POST | List/create types | `appointments.config` |
| GET | `/v1/availability?staff=&from=&to=` | Computed open slots | public-signed / `appointments.read` |
| POST | `/v1/appointments` | Book (internal or public-signed) → emits `appointment.booked` | public-signed / `appointments.write` |
| POST | `/v1/appointments/:id/cancel` · `/reschedule` · `/complete` | Status transitions | scoped |
| POST | `/v1/employees` / GET / PATCH | Employee master | `hr.employees.write` |
| POST | `/v1/attendance/check-in` | Daily check-in | `hr.self` |
| POST | `/v1/leave-requests` · `/:id/approve` · `/reject` | Leave flow → `leave.approved` | `hr.self` / `hr.approve` |
| POST | `/v1/overtime-requests` · `/:id/approve` | Overtime flow → `overtime.approved` | `hr.self` / `hr.approve` |
| POST | `/v1/payroll-runs` | Create run for period | `payroll.run` |
| POST | `/v1/payroll-runs/:id/calculate` | Compute payslips → `payroll.calculated` | `payroll.run` |
| POST | `/v1/payroll-runs/:id/approve` | Lock run → `payroll.approved` | `payroll.approve` |
| GET | `/v1/payroll-runs/:id/disbursement?format=csv\|xlsx` | Export BCA batch | `payroll.disburse` |
| GET | `/v1/payslips/:id` | Payslip (self or admin) | `payroll.self` / `payroll.read` |
| POST | `/v1/payroll-runs/:id/journal-push` | Push to Xero/QBO | `payroll.disburse` |

**New domain events** (feed Automation Engine + dashboards, base §10): `appointment.booked`, `appointment.canceled`, `appointment.completed`, `appointment.no_show`, `leave.requested`, `leave.approved`, `overtime.approved`, `attendance.missing`, `payroll.calculated`, `payroll.approved`, `payslip.published`, `disbursement.exported`, `payslip.paid`.

**Example automations:** `appointment.booked → create Activity + send confirmation + (if prepaid) issue payment link`; `leave.approved → block attendance days + block appointment slots`; `payroll.approved → generate disbursement batch + notify finance`; `attendance.missing (🔴 by cutoff) → remind employee`.

## C3. RBAC additions (extends base §14)

| Role | Appointments | HR (Attendance/Leave/OT) | Payroll |
|---|---|---|---|
| **Owner/Admin** | Full | Full | Full |
| **HR/Payroll Admin** *(new)* | Read | Full (employees, approve, correct) | Full (run, approve, disburse) |
| **Manager/Approver** | Own calendar | Approve team leave/overtime; read team attendance | — |
| **Scheduler/Front-desk** *(new)* | Full (types, bookings, resources) | — | — |
| **Sales/Service staff** | Own availability + bookings | Self check-in/leave/overtime | Own payslip |
| **Employee (self-service)** *(new)* | — | Self check-in, request leave/overtime, view balance | View own payslip only |
| **Finance** | Read | Read | Read + journal push + reconcile |

**Sensitive-data note:** payroll/salary data is **PII + confidential**; enforce field-level restriction so only HR/Payroll/Owner see compensation. Self-service users see **only their own** payslip/attendance (record-level rule, base §14). All payroll-run and approval actions are **audit-logged** (base §16).

## C4. Roadmap placement (extends base §24)

Slots into the existing build order **after the quote-to-cash spine is stable** — does not displace MVP:

| Release | Items | Base-roadmap fit |
|---|---|---|
| **Phase 2.x** | **Appointments & Scheduling** (booking page → CRM → paid appointments) | Rides on CRM + quote-to-cash + calendar already built; natural service-business expansion |
| **Phase 3.x** | **HR Foundations + Payroll** (Employee → Attendance → Leave/OT → Payroll → Disbursement → journal push) | Formal promotion of base §3.4's deferred HR/Payroll; gated behind module flag |

```mermaid
gantt
    title Appointments & Payroll (indicative — appended to base roadmap)
    dateFormat  YYYY-MM-DD
    section Phase 2.x — Appointments
    Appointment types + availability + slot engine :a1, 2026-09-01, 35d
    Public booking page + CRM/timeline + reminders :a2, after a1, 35d
    Paid appointments + calendar sync + resources  :a3, after a2, 30d
    section Phase 3.x — HR + Payroll
    Employee + Attendance (check-in) + Leave/OT     :h1, after a3, 50d
    Payroll engine (BPJS + PPh21 TER) + payslips    :h2, after h1, 55d
    Disbursement batch (BCA) + journal push + THR   :h3, after h2, 40d
```

## C5. Pricing & packaging note (extends base §21)

- **Appointments:** include in **Business tier** (it amplifies the CRM funnel); a generous cap on booking pages in **Starter** as a wedge.
- **Payroll:** sell as a **distinct HR/Payroll add-on**, **metered per active employee per month** (the SaaS-payroll norm, e.g., Gajihub/Talenta), **not per CRM seat** — because payees ≠ CRM users (freelancers are paid but never log in). This keeps base §21's "don't punish growth" promise while matching how payroll value scales (headcount, not seats).
- Disbursement via Xendit (P1) may carry **per-transaction pass-through**, disclosed transparently.

## C6. Non-functional specifics (extends base §15)

| Attribute | Target for these modules |
|---|---|
| **Correctness** | Payroll calc is **deterministic + reproducible**; every payslip stores the **rate-table version** used; approved runs are immutable. |
| **Slot integrity** | Booking uses a transactional hold → **zero double-bookings** under concurrency. |
| **Timezone** | All scheduling + attendance windows are **WIB-anchored** (Asia/Jakarta), display in user TZ; check-in window + midnight reset per Odama ref §8.2. |
| **Auditability** | Full trail on approvals, payroll runs, salary changes, disbursement exports (base §16). |
| **Privacy** | Salary/PII field-level access; payslip self-scope; export logged. |
| **Configurability** | All statutory rates are **versioned tables**, never code constants (so annual changes are config, not deploys). |

## C7. Integrations added (extends base §17)

| Integration | Purpose | Phase |
|---|---|---|
| **Google/Outlook Calendar** | Two-way busy-sync for slot accuracy | P1 |
| **WhatsApp Business API** | Appointment confirmations/reminders (Indonesia-preferred channel) | P1 |
| **Xendit bulk disbursement** | Programmatic salary payout (alt to manual BCA upload) | P1 |
| **Xero / QuickBooks** | Payroll **journal** push (reuses base accounting sync — no GL built) | P1 |
| **DJP / BPJS e-filing** | Direct statutory submission | Later (out of this phase) |

## C8. Risks added (extends base §23)

| Risk | Impact | Likelihood | Mitigation |
|---|---|---|---|
| **Statutory rates drift** (PPh 21/BPJS/OT change yearly) | High | High | Versioned rate tables + `⚠︎ verify` gates; never hardcode; annual review checklist |
| **Payroll mis-calculation → real money/legal harm** | Critical | Medium | Reproducible engine, golden-file test suite vs known-correct payslips, AI anomaly flag, mandatory approval lock |
| **Scope creep into full HR/accounting** (re-opening base §3.4 boundary) | High | Medium | Hard line: payroll calc + payslip + disbursement only; GL/e-filing stay integrated-out |
| **Salary-data breach** (high-sensitivity PII) | Critical | Low | Field-level RBAC, self-scope, audit, encryption (base §14/§16) |
| **Double-booking under load** | Medium | Medium | Transactional slot hold + idempotent booking |
| **Disbursement format mismatch with bank** | Medium | Low | Exact `payroleg.json` schema parity; per-bank `transfer_type` config; dry-run export review |
| **No-show cost for paid services** | Medium | Medium | Prepayment-required option; reminder cadence |

## C9. Open questions (extends base §25)

1. **PPh 21 method confirmation** — confirm TER (2024+) monthly + December annual true-up is the required behavior for the target customer base; confirm handling of irregular income (THR/bonus) under TER. `⚠︎ verify with a payroll/tax SME before go-live.`
2. **Freelance tax** — do freelance payees (`FREELANCE ODAMA` lines) need PPh 23/26 withholding, or are they paid gross? Currently modeled as **gross, no withholding** — confirm.
3. **Attendance ↔ Timesheet unification** — should the daily check-in and the base §8.5 billable Timesheet share one time-entry surface (different posting), or stay fully separate UIs? (Recommended: shared entry, separate ledgers.)
4. **Disbursement execution** — manual BCA-file upload only (P0), or pull Xendit bulk disbursement into MVP for one-click payout?
5. **e-Filing** — is exporting statutory reports for manual filing acceptable at launch, or is direct DJP/BPJS submission a hard requirement? (Recommended: export-only at launch.)
6. **Appointments in MVP vs Phase 2** — pull booking pages earlier for agency design partners, or hold to Phase 2 as planned?

## C10. Glossary additions (extends base §26.5)

- **PPh 21** — Indonesian income tax withheld on employment income.
- **TER (Tarif Efektif Rata-rata)** — average-effective-rate monthly PPh 21 method (PP 58/2023), with annual progressive true-up in the final period.
- **PTKP** — non-taxable income threshold; status codes TK/0…K/3 (marital + dependents) drive TER category and annual relief.
- **BPJS Kesehatan / Ketenagakerjaan** — national health & employment social-security; employer + employee contributions (JHT, JKK, JKM, JP).
- **Lembur** — overtime; statutory hourly base = 1/173 × monthly salary, tiered multipliers.
- **Cuti** — leave; annual/sick/unpaid/etc., approval-gated, accrual-tracked.
- **THR** — Tunjangan Hari Raya; mandatory religious-holiday allowance.
- **NIP** — employee number (maps to `payroleg.json` "NIP"; `-` for freelance payees).
- **Disbursement batch** — bank-transfer file (BCA format) settling payslips + freelance payouts.
- **Payee** — recipient of a disbursement line: an Employee *or* a freelance payee (name + account only).

---

*Addendum prepared by the PRD Architect agent as a continuation of `PRD-altab-erp-crm.md` v1.0. It reuses that document's section conventions, data-model patterns (RLS, associations, shared Contact/Product), RBAC model, and integration philosophy so the frontend agent can build without context loss. All Indonesian statutory figures are flagged `⚠︎ verify` and must be confirmed against current regulation and a payroll/tax SME before any payroll go-live. The disbursement schema is locked to the real `research/payroleg.json` BCA format, including mixed employee/freelance payees.*
