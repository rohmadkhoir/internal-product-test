# PRD — Altab
### All-in-One ERP + CRM Operating System for Growing Businesses

> *"The power of enterprise software without the complexity of enterprise software."*

| Field | Value |
|---|---|
| **Document Version** | 1.0 |
| **Date** | 2026-06-13 |
| **Author** | PRD Architect (agent) |
| **Owner** | Rohmad |
| **Status** | Draft — for review |
| **Classification** | Confidential — Internal & Investor Use |
| **Target MVP Release** | Q1 2026 (Phase 1) |
| **Primary Source of Truth** | `research/erp-crm-benchmark-report.md` + `research/erp-crm-benchmark-data.json` (Odoo / ClickUp / HubSpot benchmark, 2026-06-13) |

> **Provenance note:** Competitive facts in this PRD inherit the source's verification flags. Odoo & ClickUp pricing are **verified scrapes**. **HubSpot pricing numbers are model-knowledge, JS-gated, flagged `⚠︎ verify`** — do not lock pricing/positioning decisions on them without re-verification. Role/field-level details marked `[ASSUMPTION]` were inferred.

---

## Table of Contents
1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Goals, Objectives & Non-Goals](#3-goals-objectives--non-goals)
4. [Product Vision](#4-product-vision)
5. [Target Users & Personas](#5-target-users--personas)
6. [User Stories & Use Cases](#6-user-stories--use-cases)
7. [Information Architecture & Navigation](#7-information-architecture--navigation)
8. [Core Features — Module Breakdown](#8-core-features--module-breakdown)
9. [User Flows](#9-user-flows)
10. [System Architecture](#10-system-architecture)
11. [Data Model & Database Schema](#11-data-model--database-schema)
12. [API Design (High-Level)](#12-api-design-high-level)
13. [Tech Stack](#13-tech-stack)
14. [Roles, Permissions & Security](#14-roles-permissions--security)
15. [Non-Functional Requirements](#15-non-functional-requirements)
16. [Compliance, Privacy & Legal](#16-compliance-privacy--legal)
17. [Integrations & Third-Party Services](#17-integrations--third-party-services)
18. [AI / Automation Layer](#18-ai--automation-layer)
19. [Analytics, Metrics & Instrumentation](#19-analytics-metrics--instrumentation)
20. [Success Metrics & KPIs](#20-success-metrics--kpis)
21. [Monetization & Pricing](#21-monetization--pricing)
22. [Go-to-Market](#22-go-to-market)
23. [Risks, Assumptions & Mitigations](#23-risks-assumptions--mitigations)
24. [Roadmap & Milestones](#24-roadmap--milestones)
25. [Open Questions & Decisions Needed](#25-open-questions--decisions-needed)
26. [Appendix: Competitive Synthesis, Feature Inventory, Dependency Map & Glossary](#26-appendix)

---

## 1. Executive Summary

### 1.1 What is Altab?
Altab is an **AI-native, all-in-one ERP + CRM operating system** for small and growing businesses (5–200 employees). It unifies the **front office** (CRM: leads, deals, contacts, quotes) and the **back office** (ERP-lite: orders, invoicing, payments, light inventory, projects) on a **single shared data model**, so the chain **Lead → Deal → Project → Invoice → Payment** flows unbroken with zero manual re-entry.

Altab is not a lightweight CRM with a few finance fields, nor a heavy ERP with a basic contact list. It deliberately occupies the **gap between the three category leaders** identified in our benchmark research.

### 1.2 The Problem
Growing companies are forced into a painful trade-off across the three tools they evaluate:
- **Odoo** has unmatched operational breadth (true back office) but **feels like an ERP** — steep, accountant-shaped, usually requires an implementation partner.
- **HubSpot** has best-in-class CRM UX and AI but **has no back office** (no inventory, no accounting, no order management) and **punishes growth** with contact-volume + per-hub pricing that scales steeply.
- **ClickUp** is flexible and modern but is **not a real CRM/ERP** — its "CRM" is a generic task list dressed up with custom fields; no money/inventory system of record.

The result: businesses stitch together 5–10 disconnected tools. Every handoff between sales and operations creates friction, errors, delays, and a missing "single source of truth."

### 1.3 The Solution & Differentiator
Altab delivers **HubSpot's usability + Odoo's operational breadth, at a price that doesn't punish growth.**

The core product thesis (validated by the benchmark's workflow analysis): **only Odoo owns the full chain `lead → deal → project → invoice → payment` on one schema — and it does so with a hard-to-use UX. Owning that full chain with a HubSpot-grade UX and native AI is the white space.**

### 1.4 Why Choose Altab over Odoo, HubSpot, or ClickUp?

| Buyer question | Odoo | HubSpot | ClickUp | **Altab's answer** |
|---|---|---|---|---|
| "I want one tool for sales AND operations" | ✅ but hard | ❌ no back office | ❌ not a real CRM/ERP | **✅ Front + back office, purpose-built objects** |
| "I want it to be easy to adopt without a consultant" | ❌ partner-led | ✅✅ | ✅ | **✅ Self-serve, opinionated defaults, guided onboarding** |
| "I don't want my bill to explode as I grow" | ✅ flat | ❌ stacks steeply | ⚠︎ AI add-ons | **✅ Transparent, no contact-volume tax** |
| "I want AI woven through everything" | ❌ weak | ✅✅ (pricey) | ✅ (add-on) | **✅ AI-native everywhere, fair metered credits** |
| "I want quote → invoice → payment built in" | ✅✅ | ⚠︎ partial | ❌ | **✅ Native quote-to-cash spine** |

**Positioning statement:** *"A modern ERP + CRM operating system for growing businesses that want the power of enterprise software without the complexity of enterprise software."* Core values: **Simplicity, Integration, Automation, Visibility, Scalability.**

### 1.5 Market Opportunity (directional — validate before pitching)
The combined ERP + CRM SaaS market is large and fragmented, with **no dominant player in the unified front+back-office category for the SMB-to-mid-market "missing middle."** Odoo owns breadth-at-low-price, HubSpot owns CRM-UX-at-premium-price, ClickUp owns flexible-work-management. None owns *integrated front+back office with great UX at fair pricing*. `[Quantitative TAM/SAM/SOM to be sourced before investor use — see §25.]`

---

## 2. Problem Statement

### 2.1 The Fragmented Stack (root problem)
A typical 50-person company runs sales in one tool, projects in another, invoicing in a third, and reconciles in spreadsheets. Information lives in 5–10 places. The benchmark's workflow analysis shows **no single incumbent closes the full `lead → deal → project → invoice → payment` loop on one data model except Odoo** — and Odoo's UX cost makes that loop inaccessible to non-technical SMBs.

### 2.2 Pain Points by Function

- **Sales:** Blind quoting (no real-time product/price/stock data at quote time); lost handoff context when a deal becomes a project; forecasting done in spreadsheets because pipeline data doesn't reflect operational reality.
- **Operations / Delivery:** Deal-to-project handoff is manual (HubSpot is weak here, ClickUp links tasks by hand). Work starts from incomplete briefs.
- **Finance:** Manual reconciliation between "what was sold" (CRM) and "what was billed" (finance tool). Delayed invoicing because project → invoice is disconnected. No back office in HubSpot/ClickUp at all.
- **Leadership:** No single trusted dashboard; toggling between CRM, accounting, and spreadsheets; reporting lag.

### 2.3 Why Current Solutions Fail (per benchmark)
| Tool | Why it fails the growing SMB |
|---|---|
| **Odoo** | Steep learning curve, dense accountant vocabulary, dated UX in places, weak AI, usually needs an implementation partner. |
| **HubSpot** | No back office (no inventory/accounting/order mgmt); price shock at scale; bill grows with contacts + hubs + seats. |
| **ClickUp** | Generic-object trap — "CRM" is custom fields on tasks; no money/inventory system of record; blank-canvas overwhelm. |

### 2.4 Cost of the Problem
Duplicate data entry, reconciliation labor, delayed cash collection, over-promising/under-delivering on quotes, and a hard scaling ceiling (~50–100 employees) where spreadsheets + point tools break but traditional ERP is too costly/complex to adopt.

---

## 3. Goals, Objectives & Non-Goals

### 3.1 Business Goals
- Capture the SMB-to-mid-market "missing middle" with an integrated front+back office.
- Land via a **free CRM + light invoicing** wedge (proven by HubSpot & ClickUp), expand to paid back-office modules.
- Achieve transparent, growth-friendly pricing as a competitive weapon against HubSpot's #1 complaint (cost at scale).

### 3.2 User Goals
- Run sales **and** delivery **and** billing in one place, without re-entering data.
- Adopt the product self-serve in **days, not months** — no consultant.
- Get a single source of truth and a real-time view of business health.

### 3.3 Product Goals
- Ship the **unbroken quote-to-cash spine** on one schema as the MVP centerpiece.
- Deliver **HubSpot-grade UX** (guided onboarding, one record timeline, low jargon) with **opinionated defaults** (pre-built pipelines, templates) to avoid ClickUp's blank-canvas problem.
- Make **AI native**, not bolted on, with clear metered unit economics.

### 3.4 Non-Goals (deliberately NOT built in v1–v2 — scope control)
The single biggest risk is **scope explosion** (matching Odoo's 47-app catalog). Hard boundaries:
- ❌ **Full double-entry accounting / GL + multi-country tax compliance** → localization black hole; **integrate Xero/QuickBooks** instead, build later.
- ❌ **Manufacturing / MRP / PLM** → narrow audience, very heavy.
- ❌ **Full HR suite** (recruitment, appraisals, payroll) → Phase 3+.
- ❌ **Website / eCommerce / CMS builder** → out of core scope.
- ❌ **Field Service, POS, eLearning, Events, Forum** → niche; ignore for v1–v2.

### 3.5 Objectives (OKR-style, first 12 months)
- **O1: Prove the integrated wedge.** KR: 80% of activated accounts use ≥2 connected modules (e.g., CRM + invoicing) within 30 days.
- **O2: Self-serve activation.** KR: median time-to-first-invoice < 1 day; no human onboarding required for Starter tier.
- **O3: Growth-friendly economics.** KR: Net Revenue Retention > 100%; expansion driven by modules/seats, not penalty pricing.

---

## 4. Product Vision

### 4.1 Year 1 — Foundation
The most usable integrated **front office + quote-to-cash spine** for SMBs. CRM core, configurable pipeline, product catalog, quote → order → invoice → payment link, light projects linked to deals, workflow automation, dashboard builder, and a native AI assistant — all self-serve.

### 4.2 Year 2–3 — Expansion
Operations + revenue depth: **inventory** (the key ERP differentiator vs HubSpot), **timesheet → billing**, **ticketing**, **marketing automation + lead scoring**, **approvals & purchase orders**, and **AI agents** (prospecting, support deflection). Begin mid-market penetration.

### 4.3 Year 4–5 — Operating System
The business operating system: enterprise trust (SSO/SAML, audit, custom roles, multi-entity/multi-currency), an **open API + custom objects (Studio-like)**, AI as a primary interface (conversational analytics across all business data), and industry-tuned editions.

---

## 5. Target Users & Personas

**Primary segment:** Growing businesses 5–200 employees — agencies, professional services, distributors, and operations-light product companies — that have outgrown spreadsheets but find Odoo too heavy and HubSpot too expensive/back-office-less.

| Persona | Goals | Pain Points | Key Metrics | Altab Usage | Frequency / Tech Savviness |
|---|---|---|---|---|---|
| **Founder / Owner** | One view of business health; delegate ops; predictable cash | Surprised by cash flow; processes live in their head; toggling tools | Revenue growth, cash runway, margin | Executive dashboard, cash view, pipeline glance | 3–5×/week, 5–15 min · Moderate |
| **Sales Manager** | Hit quota, accurate forecast, coach reps | CRM data stale; forecasts are guesswork; can't tie activity to outcome | Quota attainment, win rate, forecast accuracy | Pipeline, forecast dashboard, activity reports | Heavy daily · Moderate–high |
| **Sales Rep** | Close faster, less admin | Tool-switching to quote/check stock/get approval; data entry steals selling time | Quota, activities, pipeline generated | Contacts/deals, quote builder, activity timeline, AI assist | Constant · Moderate–high |
| **Operations / Project Manager** | Deliver on time & on budget | Deal→project handoff is manual; no real-time project financials | On-time %, budget variance, margin | Projects, tasks, deal→project intake, time tracking | Heavy daily · Moderate |
| **Finance / Bookkeeper** | Accurate, timely invoicing & collection | Manual reconciliation CRM↔finance; delayed invoicing | DSO, days-to-invoice, AR aging | Invoices, payments, AR aging, Xero/QBO sync | Daily; month-end intensive · Moderate |
| **Ops/Inventory Lead** *(Phase 2)* | Stock matches orders | No link between sales pipeline and stock; surprises | Stock accuracy, turnover | Inventory, stock moves, reorder | Daily · Moderate |
| **Admin / IT** | Control access & data | Role sprawl, security | Access incidents | Roles & permissions, audit, integrations | Periodic · High |
| **Client (external)** *(Phase 2 portal)* | See status, pay easily | Emailing for status; surprise invoices | Satisfaction, on-time payment | Client portal: status, invoices, approvals | Weekly–monthly · Assume low |

**Jobs-to-be-Done (primary):**
- *When a deal closes,* I want the project, invoice schedule, and customer context created automatically, *so I never re-key data or lose handoff context.*
- *When I quote a customer,* I want real-time product/price/availability, *so I stop over-promising.*
- *When I check on the business,* I want one dashboard of pipeline + cash + delivery, *so I decide without assembling spreadsheets.*

---

## 6. User Stories & Use Cases

Priorities: **P0 = MVP**, P1 = Phase 2, P2 = Phase 3, P3 = later.

### 6.1 CRM & Pipeline
- **P0** — As a *sales rep*, I want to create a Contact, Company, and Deal and see every email/call/note on one timeline, so I have full context. *(AC: any object associates to any other; all activities render on a single chronological timeline.)*
- **P0** — As a *sales manager*, I want configurable pipelines (stages, probability, aging/rotting signals), so I can forecast reliably. *(AC: multiple pipelines; per-stage probability; weighted + unweighted forecast; deal flagged when idle > threshold.)*
- **P0** — As a *rep*, I want a Deal to carry a `lifecycle_stage` (subscriber→lead→MQL→SQL→opportunity→customer), so status is a clean spine across modules.

### 6.2 Quote-to-Cash
- **P0** — As a *rep*, I want to add products/services from a shared catalog to a Deal and generate a Quote with prices/taxes/discounts, so pricing reflects the catalog. *(AC: quote pulls live price/cost/tax/UoM from Product entity.)*
- **P0** — As a *customer*, I want to accept/e-sign a quote online, so the order is confirmed without back-and-forth.
- **P0** — As *finance*, I want quote acceptance to auto-create an Order and Invoice and a payment link, so cash collection starts immediately. *(AC: on Quote `accepted` → Order + Invoice created; payment link issued; deal → `closed-won`.)*

### 6.3 Deal → Project (the differentiating handoff)
- **P0** — As an *ops manager*, I want a won Deal to auto-create a Project with the customer, scope, and source order linked, so handoff is lossless. *(AC: Project.source_order_id set; customer + deal context carried over.)*
- **P1** — As a *PM*, I want to log timesheets against tasks and mark them billable, so time flows to an invoice. *(AC: billable timesheet → invoice line.)*

### 6.4 Automation, Dashboards, AI
- **P0** — As an *ops lead*, I want trigger→action automation rules (e.g., "when deal → won, create project + notify finance"), so manual steps disappear.
- **P0** — As a *founder*, I want a widget-based dashboard builder, so I assemble a pipeline+cash+delivery view.
- **P0** — As *any user*, I want an AI assistant to draft emails, summarize a record's history, and answer "what's the status of X?", so I move faster.

### 6.5 Admin
- **P0** — As an *admin*, I want roles + record-level (owner/team) permissions, so people see only what they should.
- **P1** — As an *ops lead*, I want stock levels linked to products so quotes reflect availability.

---

## 7. Information Architecture & Navigation

**Design principle (from benchmark UX lessons):** HubSpot-style left-nav with a **central record timeline**; ClickUp-grade speed, custom fields, and multi-view (list/board/calendar); **progressive disclosure** — start with CRM, reveal modules as needed. Ship **opinionated defaults** (pre-built pipelines, templates) to avoid Odoo density + ClickUp blank-canvas overwhelm.

```text
Altab
│
├── CORE NAVIGATION
│   ├── Global Search (⌘K / Ctrl+K)
│   ├── Command Palette
│   ├── Notifications
│   ├── AI Assistant (omnipresent)
│   └── Profile & Settings
│
├── HOME / DASHBOARDS
│   ├── Executive Dashboard (pipeline + cash + delivery)
│   ├── Role Dashboards (Sales, Ops, Finance)
│   └── Custom Dashboards (widget builder)
│
├── CRM (front office)            [MVP]
│   ├── Contacts
│   ├── Companies
│   ├── Deals (Pipelines)
│   ├── Activities & Timeline
│   ├── Quotes
│   └── Products / Services (shared catalog)
│
├── SALES & BILLING (quote-to-cash)   [MVP]
│   ├── Quotes
│   ├── Orders (Sales Orders)
│   ├── Invoices
│   └── Payments / Payment Links
│
├── PROJECTS (delivery)           [MVP light → P2 deep]
│   ├── Projects (from Deals)
│   ├── Tasks (list / board / calendar)
│   └── Timesheets → Billing       [Phase 2]
│
├── OPERATIONS                    [Phase 2]
│   ├── Inventory & Stock Moves
│   ├── Purchase Orders / Vendors
│   └── Approvals
│
├── SERVICE & MARKETING           [Phase 2]
│   ├── Tickets / Help Desk + KB
│   └── Marketing: Forms, Email, Lead Scoring, Nurture
│
├── AUTOMATION                    [MVP rules → P2 agents]
│   ├── Rules (trigger → action)
│   └── AI Agents (prospecting, support)   [Phase 2]
│
├── REPORTS & DASHBOARDS          [MVP builder]
│
├── SETTINGS
│   ├── Company Profile
│   ├── Roles & Permissions
│   ├── Pipelines & Custom Fields
│   ├── Integrations (Xero/QBO, payments, email/calendar)
│   ├── API & Webhooks            [Enterprise]
│   └── Billing & Subscription
│
└── CLIENT PORTAL (external)      [Phase 2]
    ├── Project Status
    ├── Invoices & Payments
    └── Approvals
```

---

## 8. Core Features — Module Breakdown

For every module: **Purpose · Key Features (with priority) · Workflow · Inputs · Outputs · Dependencies · Success Metrics.** Priorities: **P0 = MVP**, **P1 = Phase 2**, **P2 = Phase 3**.

### 8.1 Smart CRM Core — *P0*
**Purpose:** Be the single customer system of record. Steal HubSpot's two gold-standard patterns: **(1) associations** (any object ↔ any object) and **(2) one central activity timeline**; plus the **lifecycle stage** spine. Ship typed entities (Contact/Company/Deal) — explicitly *not* ClickUp's generic-object approach.

| Feature | Description | Priority |
|---|---|---|
| Contacts / Companies | Typed entities with custom fields; company hierarchy (parent/child) | P0 |
| Deals & Associations | Any object associates to any object; surfaced on the record | P0 |
| Activity Timeline | Email/call/meeting/note unified, chronological, per record | P0 |
| Lifecycle Stage | subscriber→lead→MQL→SQL→opportunity→customer | P0 |
| Custom Fields & Views | Per-object custom fields; list/board/calendar views | P0 |
| Email & Calendar Sync | Gmail/Outlook two-way; activities auto-logged | P0 |
| Duplicate Detection / Merge | Across contacts/companies | P1 |

- **Workflow:** contact created → associated to company → deal created → activities logged → converts to customer.
- **Inputs:** contact/company/deal fields, lifecycle stage, owner. **Outputs:** unified customer record, pipeline reports.
- **Dependencies:** Auth/RBAC, Activity service. **Success Metrics:** % records with ≥1 association; daily active record views.

### 8.2 Sales Pipeline — *P0*
**Purpose:** Make revenue visible and forecastable.

| Feature | Description | Priority |
|---|---|---|
| Configurable Pipelines | Multiple pipelines; custom stages, order, probability % | P0 |
| Kanban + List/Table views | Drag-drop cards; data-heavy table view | P0 |
| Aging / Rotting Signals | Flag idle deals past threshold (Odoo lesson) | P0 |
| Forecasting | Weighted + unweighted; Commit/Upside/Pipeline categories | P0 |
| Sequences (automated outreach) | Multi-step email/task cadences (HubSpot pattern) | P1 |
| Meeting Scheduler | Share availability → auto-create activity | P1 |

- **Workflow:** lead → qualify → proposal → negotiation → won/lost. **Outputs:** kanban, forecast, conversion & aging reports.
- **Dependencies:** CRM core. **Success Metrics:** forecast accuracy, win rate, avg deal age.

### 8.3 Product / Service Catalog — *P0*
**Purpose:** The second universal shared entity (Odoo lesson: Contact + Product are reused by every module). One catalog feeds quotes, orders, invoices, and (Phase 2) inventory.

| Feature | Description | Priority |
|---|---|---|
| Product/Service records | name, type (good/service), price, cost, tax, UoM | P0 |
| `track_inventory` flag | Marks items managed by inventory (Phase 2) | P0 (field) / P1 (logic) |
| Price/tax engine (basic) | Line totals, discounts, taxes | P0 |

- **Dependencies:** none (core). **Success Metrics:** % quotes built from catalog (vs free-text).

### 8.4 Quote-to-Cash (Quote → Order → Invoice → Payment) — *P0*
**Purpose:** The **product centerpiece** — the unbroken chain only Odoo fully owns, delivered with great UX. This is the front↔back-office bridge HubSpot/ClickUp lack end-to-end.

| Feature | Description | Priority |
|---|---|---|
| Quote builder | Line items from catalog; taxes, discounts, validity | P0 |
| Online accept / e-sign | Customer accepts via link | P0 |
| Order (Sales Order) | Auto-created on quote acceptance | P0 |
| Invoice | Generated from order/milestones; templates & branding | P0 |
| Payment links | Stripe/Xendit/Midtrans hosted payment | P0 |
| Payment reconciliation | Match payments to invoices; bank feed | P1 |
| Recurring invoices / subscriptions | Retainers, subscriptions | P1 |
| Credit notes & customer statements | AR hygiene | P1 |

- **Workflow:** quote → accept → order → invoice → payment link → (P1) reconcile.
- **Inputs:** products, prices, taxes, customer. **Outputs:** order, invoice, revenue, payment status.
- **Dependencies:** CRM, Catalog, Payments integration. **Success Metrics:** time-to-first-invoice, DSO, % invoices paid via link.
- **Scope guard:** **No full GL/double-entry/tax compliance** — push journal data to Xero/QuickBooks (§17).

### 8.5 Projects & Tasks (Deal → Project) — *P0 (light) → P1 (deep)*
**Purpose:** Make the deal→project handoff seamless — the benchmark's "key edge" that HubSpot does weakly and ClickUp does manually.

| Feature | Description | Priority |
|---|---|---|
| Auto-create Project from won Deal | Carries customer, scope, `source_order_id` | P0 |
| Tasks | Assignee, status, dates, custom fields; list/board/calendar | P0 |
| Timesheets → billable → invoice | Log hours, mark billable, push to invoice | P1 |
| Project financials | Budget vs actual, margin | P1 |

- **Success Metrics:** % won deals with auto-created projects; project on-time %, margin.

### 8.6 Workflow Automation Engine — *P0*
**Purpose:** Remove manual handoffs (e.g., deal won → create project + notify finance).

| Feature | Description | Priority |
|---|---|---|
| Trigger → Action rules | On create/update/stage-change → action | P0 |
| Branches, delays, multi-action | Visual builder | P1 |
| Quotas by tier | Fair-use limits (ClickUp model) | P1 |

### 8.7 Dashboards & Reporting — *P0*
**Purpose:** A widget-based dashboard builder (ClickUp strength) over real business objects (so it can report on revenue/cash, which ClickUp can't).

| Feature | Description | Priority |
|---|---|---|
| Widget dashboard builder | Drag-drop widgets over any entity | P0 |
| Standard reports | Pipeline, forecast, AR aging, project margin | P0 |
| Scheduled / shared reports | Email/export | P1 |

### 8.8 Inventory & Stock — *P1 (key ERP differentiator vs HubSpot)*
Stock levels, multi-location, reservations, reorder rules; localization-light (unlike accounting). Links to Product (`track_inventory`) and Orders.

### 8.9 Service & Marketing — *P1*
- **Help Desk / Ticketing + KB** — reuses CRM contacts (natural extension once CRM exists).
- **Marketing** — forms, email, lead scoring, nurture workflows feeding the pipeline.

### 8.10 HR & Advanced Ops — *P2/P3*
Employee records, time-off, approvals, purchase orders/vendors. Self-contained; safe to defer.

### 8.11 AI Layer — *P0 assistant → P1 agents* (see §18)

---

## 9. User Flows

### 9.1 Flow A — Quote-to-Cash (the spine)
1. Rep opens a Deal, adds products/services from the **shared catalog**.
2. Rep generates a **Quote** (auto-priced, taxed); sends link to customer.
3. Customer **accepts/e-signs** online.
4. System auto-creates **Order + Invoice**, issues a **payment link**, moves deal to **Closed-Won**.
5. (P1) Payment received → reconciled against invoice; revenue recognized.

### 9.2 Flow B — Deal → Project → Billing (the differentiator)
1. Deal marked **Won** → automation rule fires.
2. **Project** auto-created with customer + `source_order_id`; finance notified.
3. Team logs **tasks** and (P1) **billable timesheets**.
4. (P1) Billable time → **invoice line** → payment link.

### 9.3 Flow C — AI-Assisted Daily Work
1. Rep opens a stale Deal; AI **summarizes** the timeline and suggests next action.
2. Rep asks AI to **draft a follow-up email**; edits and sends (auto-logged).
3. Founder asks AI in natural language: *"What's overdue in AR this week?"* → AI returns the list from live data.

```mermaid
flowchart TD
    A["Lead captured"] --> B["Deal in pipeline"]
    B --> C{"Deal won?"}
    C -- "No" --> B
    C -- "Yes" --> D["Quote accepted / e-signed"]
    D --> E["Order auto-created"]
    E --> F["Invoice + payment link"]
    E --> G["Project auto-created (source_order_id)"]
    G --> H["Tasks and billable timesheets (P1)"]
    H --> F
    F --> I["Payment received and reconciled (P1)"]
    I --> J["Dashboards: pipeline + cash + delivery"]
```

---

## 10. System Architecture

**Style:** Modern multi-tenant SaaS. A **modular monolith** for MVP (one shared schema, fast to build and keep the "one data model" thesis intact), with clear service boundaries so high-load or heavy domains (AI, billing, inventory) can be extracted later. **Single shared database** is the architectural lesson from Odoo (one schema, many modules) and the prerequisite for the unbroken chain.

```mermaid
flowchart TD
    Client["Web App (browser) and Mobile (PWA)"] -->|HTTPS / REST + WebSocket| GW["API Gateway / BFF"]

    subgraph Backend["Altab Backend (modular monolith, multi-tenant)"]
        Auth["Auth & RBAC (record-level rules)"]
        CRM["CRM & Activity Timeline"]
        QTC["Quote-to-Cash (Quote/Order/Invoice/Payment)"]
        PROJ["Projects & Tasks"]
        AUTO["Automation Engine (trigger to action)"]
        DASH["Reporting & Dashboards"]
        INV["Inventory (Phase 2)"]
        AISVC["AI Orchestration Service"]
        EVENTS["Event Bus (domain events)"]
    end

    GW <--> Auth
    GW <--> CRM
    GW <--> QTC
    GW <--> PROJ
    GW <--> AUTO
    GW <--> DASH
    GW <--> INV
    GW <--> AISVC

    CRM --> EVENTS
    QTC --> EVENTS
    PROJ --> EVENTS
    EVENTS --> AUTO
    EVENTS --> DASH

    subgraph Data["Data Layer"]
        DB[("PostgreSQL — single shared schema, RLS per tenant")]
        REDIS[("Redis — cache, queues")]
        OBJ[("Object Storage — files/attachments")]
        VEC[("Vector store — AI retrieval")]
    end

    Backend <-->|read/write| DB
    Backend <--> REDIS
    Backend <--> OBJ
    AISVC <--> VEC

    subgraph External["External Services"]
        PAY["Payments: Stripe / Xendit / Midtrans"]
        ACC["Accounting sync: Xero / QuickBooks"]
        MAIL["Email/Calendar: Gmail / Outlook"]
        LLM["LLM: Claude API (Anthropic)"]
    end

    QTC <--> PAY
    QTC <--> ACC
    CRM <--> MAIL
    AISVC <--> LLM
```

**Key patterns:**
- **Multi-tenancy:** row-level security (RLS) by `tenant_id` on every table; tenant isolation enforced at the data layer.
- **Event-driven automation:** domain events (`deal.won`, `quote.accepted`, `invoice.paid`) feed the Automation Engine and dashboards — this is how the unbroken chain stays decoupled yet seamless.
- **AI as a service:** a dedicated orchestration layer (prompting, retrieval over the vector store, tool-calling into modules) so AI is native and centrally governed.

---

## 11. Data Model & Database Schema

**Two non-negotiable patterns (from benchmark §7):**
1. **HubSpot associations + central activity timeline** — any object ↔ any object; every interaction on one timeline (`Activity.related_to` is polymorphic).
2. **Odoo shared Contact + Product** — reused by every module; no duplicate customer/product records.

**Core entities (MVP in bold; Phase 2/3 noted):**

| Entity | Key fields | Relationships |
|---|---|---|
| **Contact** | name, email, phone, lifecycle_stage, owner_id, company_id | → Company, Deal, Ticket, Activity |
| **Company** | name, domain, industry, size, owner_id, parent_company_id | → Contacts, Deals |
| **Deal** | name, amount, stage_id, pipeline_id, close_date, owner_id, probability, lifecycle_stage | → Contact/Company, Line Items, Quote, Project |
| **Product** | name, type(good/service), price, cost, tax, uom, track_inventory | → Deal lines, Quote, Order, Invoice, Inventory |
| **Quote** | contact_id, lines, totals, status, valid_until | → Deal, Order |
| **Order** | contact_id, lines, status, total, source_quote_id | → Quote, Invoice, Project, Inventory |
| **Invoice** | contact_id, lines, taxes, due_date, payment_status | → Order, Payment |
| **Payment** | invoice_id, amount, method, date | → Invoice |
| **Project** | name, customer_id, status, source_order_id | → Order, Tasks, Timesheets |
| **Task** | name, assignee_id, status, project_id, custom_fields | → Project, Timesheet |
| **Activity** | type(email/call/meeting/note), timestamp, related_to (polymorphic) | → ALL (timeline) |
| Timesheet *(P1)* | task_id, user_id, hours, billable, invoice_id | → Task, Invoice |
| Ticket *(P1)* | subject, status, priority, contact_id | → Contact, Company |
| Inventory Item / Stock Move *(P1)* | product_id, qty, location | → Product, Order |
| Vendor / Purchase Order *(P1)* | name, terms | → Inventory |
| Campaign *(P1)* | name, channel, audience | → Contacts |
| Employee / Department *(P3)* | — | → Timesheet, Approvals |

```mermaid
erDiagram
    COMPANY ||--o{ CONTACT : "employs"
    COMPANY ||--o{ DEAL : "has"
    CONTACT ||--o{ DEAL : "is party to"
    DEAL ||--o{ DEAL_LINE : "contains"
    PRODUCT ||--o{ DEAL_LINE : "listed in"
    DEAL ||--o| QUOTE : "produces"
    QUOTE ||--o| ORDER : "becomes"
    ORDER ||--o{ INVOICE : "billed by"
    INVOICE ||--o{ PAYMENT : "settled by"
    ORDER ||--o| PROJECT : "delivers via"
    PROJECT ||--o{ TASK : "breaks into"
    TASK ||--o{ TIMESHEET : "logs"
    TIMESHEET }o--o| INVOICE : "billed on"
    CONTACT ||--o{ ACTIVITY : "timeline"
    DEAL ||--o{ ACTIVITY : "timeline"

    CONTACT {
        uuid id PK
        uuid tenant_id FK
        string name
        string email
        string lifecycle_stage
        uuid company_id FK
        uuid owner_id FK
    }
    COMPANY {
        uuid id PK
        uuid tenant_id FK
        string name
        string domain
        uuid parent_company_id FK
    }
    DEAL {
        uuid id PK
        uuid tenant_id FK
        string name
        decimal amount
        uuid pipeline_id FK
        uuid stage_id FK
        date close_date
        int probability
    }
    PRODUCT {
        uuid id PK
        string name
        string type
        decimal price
        decimal cost
        decimal tax
        bool track_inventory
    }
    QUOTE {
        uuid id PK
        uuid deal_id FK
        string status
        date valid_until
        decimal total
    }
    ORDER {
        uuid id PK
        uuid source_quote_id FK
        string status
        decimal total
    }
    INVOICE {
        uuid id PK
        uuid order_id FK
        date due_date
        string payment_status
    }
    PAYMENT {
        uuid id PK
        uuid invoice_id FK
        decimal amount
        string method
    }
    PROJECT {
        uuid id PK
        uuid customer_id FK
        uuid source_order_id FK
        string status
    }
    TASK {
        uuid id PK
        uuid project_id FK
        uuid assignee_id FK
        string status
    }
    TIMESHEET {
        uuid id PK
        uuid task_id FK
        uuid invoice_id FK
        decimal hours
        bool billable
    }
    ACTIVITY {
        uuid id PK
        string type
        timestamp ts
        string related_to
    }
```

**Notes:** every table carries `tenant_id` (RLS). `Activity.related_to` is polymorphic (object type + id) to realize the universal timeline. Index hot paths: `(tenant_id, pipeline_id, stage_id)` on Deal; `(tenant_id, related_to, ts)` on Activity; `(tenant_id, payment_status, due_date)` on Invoice.

---

## 12. API Design (High-Level)

REST (JSON) for MVP; consistent resource semantics; webhooks for events. GraphQL considered later for the dashboard builder's flexible queries.

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/v1/contacts` | Create contact | Bearer (RBAC: contacts.write) |
| GET | `/v1/contacts/:id` | Contact 360 (with associations + timeline) | contacts.read |
| POST | `/v1/deals` | Create deal | deals.write |
| PATCH | `/v1/deals/:id` | Update stage/fields (emits `deal.updated`/`deal.won`) | deals.write |
| GET | `/v1/pipelines/:id/forecast` | Weighted/unweighted forecast | deals.read |
| POST | `/v1/quotes` | Create quote from deal + catalog lines | quotes.write |
| POST | `/v1/quotes/:id/accept` | Customer accept → emits `quote.accepted` | public-signed link |
| POST | `/v1/orders` | Create order (usually system, from quote) | orders.write |
| POST | `/v1/invoices` | Create invoice from order | invoices.write |
| POST | `/v1/invoices/:id/payment-link` | Issue payment link (Stripe/Xendit/Midtrans) | invoices.write |
| POST | `/v1/projects` | Create project (system on `deal.won`) | projects.write |
| POST | `/v1/automations` | Define trigger→action rule | automation.admin |
| POST | `/v1/ai/ask` | Natural-language query / assistant action over tenant data | ai.use |
| POST | `/v1/webhooks` | Register webhook for domain events | admin |

**Key domain events (webhook payloads):** `deal.won`, `quote.accepted`, `order.created`, `invoice.created`, `invoice.paid`, `project.created`, `task.completed`.

---

## 13. Tech Stack

| Layer | Choice | Why (for this product) |
|---|---|---|
| **Frontend** | **Next.js (React) + TypeScript** | Best-in-class DX, SSR/SSG for fast loads, strong ecosystem for data-dense B2B UIs; supports PWA mobile. |
| **UI/Styling** | **Tailwind CSS + shadcn/ui** | Consistent, fast to build the HubSpot-grade polished UX; accessible primitives. |
| **State/Data** | **TanStack Query** | Server-state caching for snappy record/timeline views (ClickUp-grade speed). |
| **Backend** | **Node.js (NestJS)** ✅ *decided* | NestJS = fast iteration + modular structure mirroring the modular monolith; single language (TypeScript) shared with the frontend simplifies a small team. **Locked for MVP.** Heavy domains (AI, billing) can be extracted to Go later at scale without a full rewrite. |
| **Database** | **PostgreSQL** + **Drizzle/Prisma ORM** | One shared, relational schema is the core thesis; RLS for multi-tenant isolation; strong JSON support for custom fields. |
| **Cache/Queue** | **Redis** | Caching, rate limits, background jobs, automation queue. |
| **Search** | **Postgres FTS → OpenSearch later** | Global search (⌘K) and record search. |
| **Vector store** | **pgvector (MVP) → dedicated later** | AI retrieval over tenant data; keep in Postgres early for simplicity. |
| **AI** | **Claude API (Anthropic)** — latest models (e.g., **Opus 4.8** for complex reasoning, **Haiku 4.5** for cheap high-volume tasks) | Native AI layer; strong tool-calling for agentic actions across modules; tier models by cost/latency. |
| **Object storage** | **S3-compatible** | Attachments, documents, invoice PDFs. |
| **Infra/Deploy** | **Vercel (frontend) + containerized backend (AWS/GCP) / Fly.io** | Global edge for frontend; scalable backend; IaC. |
| **Auth** | **OAuth2/OIDC + JWT; SSO/SAML (Enterprise)** | Standard, secure; enterprise readiness later. |
| **Integrations** | Stripe/Xendit/Midtrans, Xero/QuickBooks, Gmail/Outlook (Nylas or native APIs) | Payments + accounting sync + email/calendar. |

> **AI model note:** Default to the latest Claude family. Use a **router**: cheap model (Haiku) for summarization/classification at volume, frontier model (Opus) for multi-step reasoning/agents. Meter usage as credits (§18, §21).

---

## 14. Roles, Permissions & Security

**Model (synthesis of all three benchmarks):** global roles **+ record-level (owner/team) rules** — not just global roles. Odoo's groups+record-rules and HubSpot's teams+object/field permissions both confirm record-level scoping is required.

| Role | CRM | Quote-to-Cash | Projects | Automation | Settings/Admin |
|---|---|---|---|---|---|
| **Owner/Admin** | Full | Full | Full | Full | Full (roles, billing, integrations) |
| **Sales Manager** | Full (team) | Create quotes/orders | Read | Create rules | — |
| **Sales Rep** | Own + team-shared | Create quotes | Read own | — | — |
| **Ops/PM** | Read | Read orders | Full (own/team projects) | — | — |
| **Finance** | Read | Full invoices/payments | Read | — | Integrations (accounting) |
| **Member** | Scoped by team/ownership | — | Assigned tasks | — | — |
| **Client (portal, P2)** | — | Own invoices/pay | Own project status | — | — |

**Security baseline:** TLS in transit; encryption at rest; **tenant isolation via RLS**; PII field protection; audit log of sensitive actions (Enterprise: full audit trail); secrets in a vault; least-privilege service credentials; rate limiting; OWASP ASVS alignment. **Payments handled by PCI-compliant providers (Stripe/Xendit/Midtrans)** — Altab does not store raw card data.

---

## 15. Non-Functional Requirements

| Attribute | Target |
|---|---|
| **Performance** | P95 page interactive < 2s; record timeline load < 1s; API P95 < 300ms for reads. (Counter ClickUp's at-scale performance complaints.) |
| **Scalability** | Multi-tenant; horizontal scale of stateless services; partition hot tables by tenant; handle 10k+ tenants. |
| **Availability** | 99.9% target; graceful degradation (AI/optional services fail soft). |
| **Reliability** | Idempotent domain events; retries with backoff on automation actions; no double-invoicing on retries. |
| **Security** | See §14, §16. |
| **Accessibility** | WCAG 2.1 AA. |
| **i18n / l10n** | Multi-language UI, multi-currency (full multi-entity in Enterprise); IDR + USD first. |
| **Observability** | Structured logs, tracing, per-tenant metrics, automation run logs, AI usage/credit metering. |
| **Maintainability** | Modular boundaries; typed end-to-end; contract tests on domain events. |

---

## 16. Compliance, Privacy & Legal

- **Indonesia UU PDP (Personal Data Protection Law)** — primary jurisdiction; consent, data subject rights, breach notification.
- **GDPR / CCPA** — for international customers: consent tracking, data export, right-to-deletion.
- **PCI-DSS** — satisfied by delegating card handling to compliant payment providers.
- **Data residency & retention** — configurable retention; region-aware storage on the roadmap (Enterprise).
- **Audit trail** — immutable log of sensitive actions (who/when/what/source module).
- **SOC 2 readiness** — target for Enterprise/mid-market trust (later phase).

---

## 17. Integrations & Third-Party Services

| Integration | Purpose | Phase |
|---|---|---|
| **Stripe / Xendit / Midtrans** | Payment links, card/bank/e-wallet collection (Xendit/Midtrans for Indonesia) | P0 |
| **Xero / QuickBooks** | Accounting sync — **push invoice/payment journals out** instead of building a GL (deliberate scope guard) | P0 |
| **Gmail / Outlook + Calendar** | Email/activity sync, meeting scheduling | P0 |
| **E-signature** | Quote acceptance (native first; DocuSign/PrivyID later) | P0 native / P1 ext |
| **Webhooks + Open API** | Extensibility | P1 → Enterprise |
| **Data enrichment (Clearbit/Apollo)** | Company/contact enrichment | P2 |
| **Marketplace / app ecosystem** | Third-party apps (HubSpot ecosystem lesson) | Phase 3 |

---

## 18. AI / Automation Layer

**Thesis:** AI is Odoo's weak flank and HubSpot's expensive strength. Altab makes AI **native everywhere at fair, metered pricing** — a core differentiator, not an add-on afterthought.

### 18.1 MVP — AI Assistant (P0)
- **Writing:** draft emails, quote cover notes, follow-ups (auto-logged to timeline).
- **Summarization:** summarize a record's full history / a long thread.
- **Record Q&A (conversational analytics):** *"What's overdue in AR?"*, *"Which deals are rotting?"* — retrieval over tenant data + tool-calls into modules.

### 18.2 Phase 2 — AI Agents (P1)
- **Prospecting agent** (sales), **support-deflection agent** (tickets/KB), **data/enrichment agent**. Mirrors HubSpot Breeze's per-function agent direction.

### 18.3 Automation Engine (P0)
- Visual **trigger → action** rules over domain events (`deal.won → create project + notify finance`). Branches/delays in P1. **Fair-use quotas by tier** (ClickUp model).

### 18.4 AI Economics & Guardrails
- **Metered "AI credits"** with transparent unit economics (ClickUp Super Credits lesson). **Model routing:** Haiku for high-volume cheap tasks, Opus for multi-step reasoning.
- Guardrails: per-tenant data isolation in retrieval; no cross-tenant leakage; action-confirmation for write operations; eval suite for accuracy on summarization/Q&A before release.

---

## 19. Analytics, Metrics & Instrumentation

**North Star Metric:** **Weekly Active Connected Accounts** — accounts using ≥2 connected modules weekly (e.g., CRM + invoicing). This directly measures the integration thesis.

**Instrumented events (minimum):** `account_activated`, `module_connected`, `deal_created`, `quote_sent`, `quote_accepted`, `invoice_created`, `invoice_paid`, `project_auto_created`, `automation_rule_fired`, `ai_action_invoked`, `ai_credit_consumed`.

**Frameworks:** AARRR for funnel (Acquisition→Activation→Retention→Referral→Revenue); HEART for UX quality.

---

## 20. Success Metrics & KPIs

| KPI | Target (first 12 months) |
|---|---|
| **Time-to-first-invoice** (activation) | Median < 1 day |
| **Multi-module adoption** | ≥ 80% of activated accounts use ≥2 connected modules in 30 days |
| **Deal→Project automation usage** | ≥ 60% of won deals auto-create a project |
| **Quote-to-cash completion** | ≥ 50% of sent quotes reach paid invoice |
| **Net Revenue Retention** | > 100% |
| **Free→Paid conversion** | ≥ 5% of free accounts (wedge → expansion) |
| **DSO improvement (customer outcome)** | Measurable reduction vs pre-Altab baseline |
| **AI engagement** | ≥ 40% of weekly active users invoke an AI action |

**MVP definition of success:** an SMB can self-serve sign up, build a pipeline, send a quote, and collect payment via link — with a project auto-created on win — **without any human onboarding**, and return weekly.

---

## 21. Monetization & Pricing

**Strategy (from benchmark §8):** Transparency wins; **don't punish growth** (HubSpot's #1 complaint = contact-volume + per-hub stacking). Use a **free wedge** (HubSpot/ClickUp proved it), an **Odoo-style "core suite for one seat price,"** and **metered AI credits** (ClickUp model).

> ⚠️ **Indicative only — validate before launch.** Anchors: Odoo Standard ≈ Rp110k/user/mo (verified, all-apps); ClickUp $7/$12 (verified); **HubSpot numbers `⚠︎ verify`** (JS-gated).

| Tier | Indicative price | Includes |
|---|---|---|
| **Free** | $0 | Core CRM, limited records, light invoicing (the wedge) |
| **Starter** | ~$12–19 / seat / mo | CRM + pipeline + projects + quote-to-cash (invoicing/payment links) |
| **Business** | ~$29–39 / seat / mo | + Automation, dashboards, inventory (P2), ticketing |
| **Enterprise** | Custom | SSO/SAML, custom roles, audit, API, multi-entity/multi-currency |
| **AI credits** | Metered add-on | Pooled credits; transparent unit pricing; model-routed |

**Unit economics to model before pricing lock:** AI cost-per-credit vs price-per-credit margin; payment processing pass-through; target LTV:CAC ≥ 3:1.

---

## 22. Go-to-Market

- **Wedge:** free CRM + light invoicing to land SMBs self-serve (no implementation partner — the anti-Odoo).
- **Expansion:** convert to paid via quote-to-cash + automation + (Phase 2) inventory.
- **Positioning line:** *"HubSpot's usability, Odoo's operations, without the price that punishes growth."*
- **Initial segments:** agencies & professional services (deal→project→invoice is their daily pain), then operations-light distributors (inventory in Phase 2).
- **Channels:** product-led growth (free tier, templates, content/SEO on "Odoo alternative" / "HubSpot too expensive" intent), founder-led sales for mid-market.
- **Geography:** Indonesia first (Xendit/Midtrans, IDR, UU PDP), then broader SEA / global.

---

## 23. Risks, Assumptions & Mitigations

| Risk | Impact | Likelihood | Mitigation |
|---|---|---|---|
| **Scope explosion** (matching Odoo's 47-app breadth in v1) | High | High | Hard non-goals (§3.4); MVP = quote-to-cash spine only; ruthless prioritization via benchmark matrix |
| **Underestimating accounting/tax depth** | High | Medium | Do **not** build GL; integrate Xero/QuickBooks; revisit later |
| **Generic-object trap** (ClickUp's mistake) | High | Low | Ship **typed** business entities from day one |
| **AI cost/quality** | Medium | Medium | Metered credits with clear unit economics; model routing; eval gates |
| **Blank-canvas overwhelm** (poor activation) | High | Medium | Opinionated defaults, templates, guided onboarding, progressive disclosure |
| **Multi-tenant data leakage** | Critical | Low | RLS + tenant-scoped retrieval + security testing |
| **Pricing miscalibration** (HubSpot numbers unverified) | Medium | Medium | Re-verify competitor pricing; model unit economics before lock |
| **Payments/localization (Indonesia)** | Medium | Medium | Xendit/Midtrans first; validate e-wallet/VA flows |

**Key assumptions:** SMBs want front+back office in one tool; self-serve adoption is achievable for quote-to-cash; transparent pricing is a real wedge against HubSpot; Indonesia-first GTM is viable. (All to be validated — §25.)

---

## 24. Roadmap & Milestones

**MoSCoW for MVP (Phase 1):**
- **Must:** Smart CRM core (associations + timeline + lifecycle), configurable pipeline, product catalog, quote→order→invoice→payment link, deal→project (light), automation rules, dashboard builder, AI assistant, roles + record-level permissions, guided onboarding.
- **Should:** email/calendar sync, basic forecasting, Xero/QBO push.
- **Could:** sequences, meeting scheduler, duplicate merge.
- **Won't (yet):** inventory, timesheet billing, ticketing, marketing, HR, accounting GL, manufacturing.

**Recommended build order (from benchmark §11.7):**
1. CRM core + pipeline + activity timeline + product catalog
2. Quote → Order → Invoice → Payment
3. Automation engine + dashboard builder + AI assistant
4. Deal → Project → Timesheet → billing
5. Inventory (Phase 2 differentiator)
6. Ticketing + marketing (Phase 2)
7. Enterprise (SSO/roles/API/multi-entity)
8. HR / advanced ops (Phase 3)

```mermaid
gantt
    title Altab Roadmap (indicative)
    dateFormat  YYYY-MM-DD
    section Phase 1 — Foundation (MVP)
    CRM core + pipeline + catalog      :p1a, 2026-01-01, 70d
    Quote-to-Cash spine                :p1b, after p1a, 60d
    Automation + Dashboards + AI assist:p1c, after p1a, 70d
    Deal to Project (light) + onboarding:p1d, after p1b, 40d
    section Phase 2 — Operations & Depth
    Inventory + Timesheet billing      :p2a, after p1d, 90d
    Ticketing + Marketing + AI agents  :p2b, after p2a, 90d
    section Phase 3 — Enterprise & Scale
    SSO/Roles/API/Multi-entity         :p3a, after p2b, 90d
    HR + Advanced ops                  :p3b, after p3a, 90d
```

**Definition of Done per milestone:** feature behind tenant flag, instrumented (§19), permission-scoped (§14), covered by contract tests on its domain events, and validated against the relevant Success Metric (§20).

---

## 25. Open Questions & Decisions Needed

### 25.1 Decisions Made (locked) — owner sign-off 2026-06-13
| # | Decision | Resolution | Rationale |
|---|---|---|---|
| D1 | **Backend language** | ✅ **NestJS** for MVP | TypeScript shared with frontend; fast iteration for a small team; extract heavy domains to Go later at scale. |
| D2 | **Launch geography** | ✅ **Indonesia first**, SEA later | Single payment regime (Xendit/Midtrans), single legal regime (UU PDP), local market knowledge. Architecture kept multi-currency-ready (§15) so SEA is a switch-on, not a rewrite. |
| D3 | **Market sizing (TAM/SAM/SOM)** | ⏸ **Deferred** to fundraising prep | Not derivable from the product-focused `research/` dossier; will be sourced from credible market reports before any investor pitch (see §1.5). |
| D4 | **HubSpot pricing verification** | ⏸ **Skipped for now** | Numbers remain flagged `⚠︎ verify`; do **not** make competitive pricing claims until re-verified. Odoo/ClickUp pricing already verified. |

### 25.2 Still Open
1. **Accounting depth** — confirm Xero/QuickBooks integration is acceptable to target buyers vs expecting native books.
2. **AI credit pricing** — exact cost-to-price ratio pending model-cost modeling.
3. **Client portal timing** — Phase 2 confirmed, or pull into MVP for agencies?
4. **Role/field-level permission details** — some competitor specifics were `[ASSUMPTION]`; finalize Altab's own RBAC matrix with design partners.

---

## 26. Appendix

### 26.1 Competitive Synthesis (Common / Advantages / Weaknesses / Gaps)

**Common features (table stakes — must match):** native CRM objects, sales pipeline/kanban, dashboards/reporting, workflow automation, ease of onboarding, an AI assistant.

| | Competitive advantage | Key weakness | Altab's opportunity |
|---|---|---|---|
| **Odoo** | Breadth, true back office, flat all-apps price, open source | Steep UX, partner-led, weak AI | Breadth **with** great UX + AI, self-serve |
| **ClickUp** | Flexibility, modern UX, collaboration, AI-credit packaging | Not a real CRM/ERP, no finance/inventory | Opinionated typed business objects on ClickUp-grade UX |
| **HubSpot** | CRM UX, associations + timeline, marketing/sales depth, AI, ecosystem | No back office, expensive at scale | Front+back office at fair, growth-friendly pricing |

**Consolidated white space:** *An AI-native, SMB-friendly platform unifying CRM (HubSpot-grade UX) with ERP-lite back office (Odoo-grade orders/inventory/invoicing) on one data model, priced transparently without growth penalties.*

### 26.2 Feature Inventory (priority-tagged)

| Capability | Priority | Benchmark basis |
|---|---|---|
| CRM objects (Contact/Company/Deal) + associations + timeline | **P0** | HubSpot best; copy associations model |
| Configurable sales pipeline (stages/probability/aging) | **P0** | All three; Odoo aging signal |
| Product/Service catalog (shared entity) | **P0** | Odoo Contact+Product lesson |
| Quote → Order → Invoice → Payment link | **P0** | Only Odoo owns full chain |
| Deal → Project (auto-create) | **P0** | Benchmark "key edge" |
| Workflow automation (trigger→action) | **P0** | All three |
| Widget dashboard builder | **P0** | ClickUp strength |
| Native AI assistant (write/summarize/Q&A) | **P0** | Differentiator vs Odoo |
| Roles + record-level permissions | **P0** | Odoo record rules + HubSpot teams |
| Guided onboarding + templates | **P0** | HubSpot table stakes |
| Inventory / stock | **P1** | ERP differentiator vs HubSpot |
| Timesheet → billing | **P1** | Odoo project→invoice |
| Ticketing / help desk + KB | **P1** | HubSpot Service |
| Marketing (forms/email/lead scoring/nurture) | **P1** | HubSpot Marketing |
| Approvals + purchase orders/vendors | **P1** | Odoo Approvals/Purchase |
| AI agents (prospecting/support) | **P1** | HubSpot Breeze direction |
| SSO/SAML, audit, custom roles, API, multi-entity | **P2** | Enterprise trust |
| HR suite, advanced ops | **P3** | Deferred |
| Accounting GL, Manufacturing, Website/eCommerce, POS, Field Service | **Out** | Deliberate non-goals |

### 26.3 Module Dependency Map

```mermaid
flowchart LR
    AUTH["Auth & RBAC"] --> CRM["CRM Core + Timeline"]
    CRM --> PIPE["Sales Pipeline"]
    CAT["Product Catalog"] --> QTC["Quote-to-Cash"]
    CRM --> QTC
    PIPE --> QTC
    QTC --> PROJ["Projects & Tasks"]
    QTC --> PAY["Payments integration"]
    QTC --> ACCT["Accounting sync (Xero/QBO)"]
    EVT["Event Bus"] --> AUTO["Automation Engine"]
    CRM --> EVT
    QTC --> EVT
    PROJ --> EVT
    AUTO --> PROJ
    AUTO --> NOTIF["Notifications"]
    CRM --> DASH["Dashboards"]
    QTC --> DASH
    PROJ --> DASH
    AI["AI Layer"] --> CRM
    AI --> QTC
    AI --> DASH
    CAT -.->|Phase 2| INV["Inventory"]
    QTC -.->|Phase 2| INV
    CRM -.->|Phase 2| TKT["Ticketing"]
    CRM -.->|Phase 2| MKT["Marketing"]
    PROJ -.->|Phase 2| TS["Timesheet Billing"]
```

**Critical-path dependency:** `Auth → CRM Core → (Pipeline + Catalog) → Quote-to-Cash → Projects + Automation + Dashboards + AI`. Inventory, ticketing, marketing, and timesheet-billing hang off this spine in Phase 2.

### 26.4 Recommended MVP (one line)
**The integrated front office + quote-to-cash spine with AI assist:** CRM core (associations + timeline) → pipeline → catalog → quote→order→invoice→payment link → deal→project (light) → automation + dashboards + AI assistant, all self-serve with opinionated defaults.

### 26.5 Glossary
- **Quote-to-Cash:** the end-to-end chain quote → order → invoice → payment.
- **Associations:** any object ↔ any object relationships surfaced on a record (HubSpot pattern).
- **Lifecycle stage:** status spine subscriber→lead→MQL→SQL→opportunity→customer.
- **Record-level permission:** access scoped by ownership/team, not just global role.
- **RLS:** Row-Level Security — Postgres tenant isolation by `tenant_id`.
- **AI credits:** metered units for AI usage with transparent unit economics.
- **MoSCoW:** Must / Should / Could / Won't prioritization.

### 26.6 References
- `research/erp-crm-benchmark-report.md` — full product-logic benchmark (Odoo / ClickUp / HubSpot), 2026-06-13.
- `research/erp-crm-benchmark-data.json` — structured benchmark data.
- `Reference/reference-prd-1.md`, `Reference/reference-prd-2.md` — PRD format references.

---

*Prepared by the PRD Architect agent from the `research/` dossier. Verified-scraped facts are used as-is; HubSpot pricing and inferred role/field details are flagged `⚠︎ verify` / `[ASSUMPTION]` and must be confirmed before locking pricing or permission specifications. This PRD is detailed enough for designers to wireframe, developers to estimate, PMs to backlog, and leadership to prioritize.*
