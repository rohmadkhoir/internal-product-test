# PRD — Altab · Module Addendum II
### Content Scheduling (Production Calendar) · Team Chat (Record-Native)

> *Continuation of the Altab ERP + CRM PRD. Read together with `PRD-altab-erp-crm.md` (v1.0) and `PRD-altab-appointments-payroll.md` (v1.1 addendum). This addendum extends — it does not replace — those documents.*

| Field | Value |
|---|---|
| **Document Version** | 1.2 (second addendum to base PRD v1.0) |
| **Date** | 2026-06-15 |
| **Author** | PRD Architect (agent) |
| **Owner** | Rohmad |
| **Status** | Draft — for review |
| **Classification** | Confidential — Internal & Investor Use |
| **Extends** | `PRD-altab-erp-crm.md` v1.0 · `PRD-altab-appointments-payroll.md` v1.1 |
| **Scope of this addendum** | Two new capability areas: **(D) Content Scheduling**, **(E) Team Chat (record-native)** |
| **Primary sources** | User-supplied Notion *Shot Schedule* spec + Slack-architecture spec (this request), `Reference/PRD raf.md` (Odama standup / structured daily reporting), base benchmark `research/erp-crm-benchmark-report.md` |

> **Locked decisions for this addendum (Owner, 2026-06-15):** (1) **Chat is record-native** — channels/messages wire into the CRM/ERP data model (link to Deal/Project/Ticket, share records, @mention records, bot posts domain events). (2) **Standup ⇄ Check-in unified** — a structured standup post in `#daily-standup` *also* satisfies the HR daily check-in and updates attendance/availability from v1.1. (3) **Content Scheduling is wired** to Projects/Tasks, Marketing campaigns, and publish-back metrics — not a standalone calendar.

---

## 0. How to read this addendum (for the frontend agent)

Same conventions as base PRD v1.0 and addendum v1.1:

- **Module specs** use the 7-part shape: **Purpose · Key Features (priority) · Workflow · Inputs · Outputs · Dependencies · Success Metrics.**
- **New entities** join the base data model with `tenant_id` + RLS (base §11).
- **New routes** slot into the existing IA tree (base §7); **new endpoints** follow base §12; **new roles** extend base §14; **new events** feed the Automation Engine + Event Bus (base §10).
- Section letters continue the v1.1 scheme: v1.1 used **A/B/C**, this addendum uses **D/E/F**.
- Priorities: **P0 = MVP of this module set**, **P1 = next**, **P2 = later**. These modules sit in the base roadmap around **Phase 2** (see §F4).

### 0.1 Scope-positioning disclosure (read before building — this is the key tension)
Base PRD v1.0 **explicitly warns against the ClickUp/Slack "everything-app, generic-object" trap** (base §2.3, §3.4, §23) and against scope explosion. Chat and a content calendar are, on their face, exactly the kind of generic-collaboration surfaces that warning targets. **We proceed only because of a specific, defensible rationale:**

1. **They serve Altab's beachhead ICP.** Base §22 names **agencies & professional services** as the launch segment. A creative/content team's two daily realities are *production scheduling* (the "shot schedule") and *team communication*. These are not generic add-ons for this ICP — they are the daily surface.
2. **They are wired to the business object model, not generic.** This is the anti-ClickUp move: chat links to Deals/Projects/Tickets and surfaces domain events; content items link to Projects/Campaigns and publish-back metrics. The differentiation is *context-native collaboration on one data model* — the exact thesis base §1.3 sells. A standalone Slack/Notion clone would be scope-creep; a record-native one is thesis-reinforcing.
3. **They reuse infrastructure already specified.** The base architecture already includes **WebSocket transport, a domain Event Bus, Redis queues, and object storage** (base §10) — chat and content scheduling consume that, not a new stack.

> **Hard guard:** we do **not** build a general-purpose "everything app." No docs/wiki product, no whiteboard, no generic database builder. Chat = team comms wired to records. Content Scheduling = production calendar wired to projects/marketing. Anything beyond that is out of scope for this addendum.

### 0.2 Table of contents
- [D. Content Scheduling (Production Calendar)](#d-content-scheduling-production-calendar)
- [E. Team Chat (Record-Native)](#e-team-chat-record-native)
- [F. Cross-cutting additions](#f-cross-cutting-additions)

---

# D. Content Scheduling (Production Calendar)

> Generalizes the user's Notion *"Odama Studio Shot Schedule"* into a reusable **production/content calendar** for agencies and marketing teams — improved with workload balancing, approval gates, multi-channel publishing, publish-back metrics, and AI assist. The "Shot" remains a first-class content type, not the only one.

## D1. Why this module

Creative and marketing teams plan *what gets made and published, by whom, by when*. Today (per the supplied Notion reference) this lives in a hand-built Notion database — a single source of truth for assignments, deadlines, briefs, and feedback, viewed as Calendar/Board/Table. The gaps Altab improves on:

- **No capacity guardrail** — Notion can't warn that "Emir" has 6 shots due the same week. We add **workload balancing**.
- **No approval gate** — review/approval is ad-hoc in comments. We add a **structured approval workflow**.
- **No loop closure** — Notion stops at "published"; it never pulls back how the shot performed. We add **publish-back metrics**.
- **Disconnected from delivery & revenue** — a content item isn't linked to the Project/Campaign/Deal it serves. We **wire it to the spine** (base §8.5 Projects, §8.9 Marketing).

**JTBD:** *When I plan our content/shots, I want each piece assigned with a brief, scheduled on a calendar that respects each member's capacity, moved through a clear status + approval flow, and linked to the project/campaign it serves — so nothing slips, nobody is overloaded, and I can see what shipped and how it did.*

## D2. Personas touched (extends base §5)

| Persona | Need here |
|---|---|
| **Content/Creative Lead** *(new)* | Plan the calendar, balance workload, assign briefs, run approvals. |
| **Designer / Content Producer** | See "my shots this week," open brief + references, upload assets, move status, request review. |
| **Reviewer / Approver** | Give threaded feedback, approve or request revision with a clear gate. |
| **Marketing Manager** | Tie content to campaigns; see what's scheduled vs published; read performance. |

## D3. Information architecture additions (extends base §7)

```text
Altab
├── CONTENT                          [NEW — Phase 2]
│   ├── Calendar (primary view)
│   ├── Board (Kanban: by Status / Member / Type)
│   ├── Table (raw DB: filter/sort/export)
│   ├── Workload (capacity heatmap per member)
│   ├── Gallery (visual grid — for shots/visual deliverables)
│   └── Boards manager (multiple content boards, e.g. "Shot Schedule", "Social Calendar")
│
└── SETTINGS
    └── Content
        ├── Taxonomy (Category tags, Content Type tags) — locked dropdowns
        ├── Status workflow + approval gates
        ├── Publishing channels (Dribbble, IG, Behance, LinkedIn, …)
        └── Capacity rules (max WIP / week per member)
```

**Content item detail page** (improves the supplied "Page Content Structure"):
- **Header:** title, assignee(s), date, status, category, content type, channel(s), linked Project/Campaign/Deal.
- **Brief & References:** rich text + reference URL list (the Notion "Betterment / Public / Moneda" pattern), with link previews.
- **Design Assets:** Figma links + uploaded files (object storage, base §10), **versioned** (revision rounds).
- **Feedback & Approval thread:** threaded comments with author, timestamp, @mention, and a **typed approval action** (Approve / Request Revision) — shares the comment/thread infra with Chat (§E).
- **Activity:** status history + publish record + performance metrics.

## D4. Module spec — Content Scheduling

**Purpose:** Plan, assign, schedule, review/approve, publish, and measure content/production pieces on a capacity-aware calendar, wired to the projects, campaigns, and deals they serve.

| Feature | Description | Priority |
|---|---|---|
| **Content Item** | Core record: title, assignee(s), publish/exec date, theme/brief, category, content type, status, channel(s), priority, order; optional links: project_id, campaign_id, deal_id | P0 |
| **Taxonomy (locked dropdowns)** | **Category** (Shot Team, Product Team, Marketing, …) and **Content Type** (Landing Page, Mobile UI, Web App, Interaction/Motion, Branding, …) as tenant-managed select sets — single source of truth | P0 |
| **Status workflow** | Configurable: To Do → In Progress → Review → Approved → Done → Published (per board) | P0 |
| **Calendar view (primary)** | Map items by date; drag to reschedule; month/week; color by status/type | P0 |
| **Board / Kanban view** | Group by Status, Member, or Type to spot bottlenecks | P0 |
| **Table view** | Raw DB with filter/sort, bulk edit, **CSV/XLSX export** (base export parity) | P0 |
| **Brief + References + Assets** | Rich brief, reference URL list, Figma/file uploads with **versioning** | P0 |
| **Feedback & Approval thread** | Threaded comments (@mention, timestamp) + typed **Approve / Request Revision** gate; revision rounds tracked | P0 |
| **Workload / capacity view** | Heatmap of items per member per week; **WIP limit** warning to prevent overload (the explicit Notion gap) | P1 |
| **Multiple boards** | Several content boards per tenant (Shot Schedule, Social Calendar, Blog) | P1 |
| **Project / Campaign linkage** | Link item to a Project/Task (base §8.5) and a Marketing Campaign (base §8.9); optionally spawn a task | P1 |
| **Publish-back metrics** | After publish, store URL + per-channel metrics (views/likes/saves) — closes the loop | P1 |
| **Recurring / series** | Cadence templates (e.g., "3 shots/week") auto-create scheduled placeholders | P2 |
| **Gallery view** | Visual grid for shots/visual deliverables (thumbnail from asset) | P2 |
| **AI assist** | Generate shot themes/ideas from a brief, suggest a schedule that balances workload, draft captions/alt-text, auto-tag category/type (base §18) | P2 |

- **Workflow:** Lead creates item (brief, type, category, assignee, date) → appears on member's calendar/"my content" → producer moves To Do→In Progress, uploads assets → moves to Review → reviewer leaves threaded feedback → **Approve / Request Revision** (revision loops back) → Approved→Done → published (URL + channel recorded) → metrics pulled back.
- **Inputs:** brief, references, taxonomy tags, assignee, date, assets, links to project/campaign.
- **Outputs:** scheduled calendar, workload picture, approved assets, published content record + performance, exportable audit.
- **Dependencies:** CRM/Activity (timeline), Projects/Tasks (base §8.5), Marketing (base §8.9), Object storage, Comment/Thread infra (shared with §E), AI layer.
- **Success Metrics:** on-time publish rate; revision rounds per item (lower = clearer briefs); member workload balance (variance across team); % items linked to a project/campaign; published-content performance captured.

## D5. User stories — Content Scheduling

- **P0** — As a *content lead*, I want to create a content item with brief, type, category, assignee, and date, so the team knows exactly what to make and when. *(AC: item appears on Calendar by date and on the assignee's "my content".)*
- **P0** — As a *designer*, I want to open my item, read the brief + references, upload Figma/asset links, and move status with one click, so my workflow is in one place. *(AC: status changes from card without opening detail; assets stored + versioned.)*
- **P0** — As a *reviewer*, I want to leave threaded feedback and Approve or Request Revision, so approval is explicit and traceable. *(AC: typed approval action recorded with author+timestamp; "Request Revision" returns status to In Progress and logs the round.)*
- **P0** — As an *auditor/PM*, I want Table view with filter/sort/export, so I can rec­ap monthly tasks. *(AC: filter by member/type/status/date; export CSV/XLSX.)*
- **P1** — As a *content lead*, I want a workload view that warns when a member exceeds their weekly WIP limit, so no one is overloaded. *(AC: heatmap per member/week; visual warning past configurable limit.)*
- **P1** — As a *marketing manager*, I want to link a content item to a campaign and see its published performance, so I connect production to results. *(AC: campaign_id link; published URL + metrics stored and shown.)*
- **P2** — As *any user*, I want AI to suggest shot themes from a brief and propose a balanced schedule, so planning is faster.

---

# E. Team Chat (Record-Native)

> Slack-grade team communication, **wired into Altab's data model**. Improves the user's Slack-architecture spec by making channels/messages first-class citizens of the CRM/ERP — link to records, share records, @mention records, and let a system bot post domain events — and by **unifying the structured `#daily-standup` post with the HR daily check-in** from addendum v1.1.

## E1. Why this module & the differentiator

Generic chat (Slack) is a separate island from where the work's data lives — people copy-paste deal numbers and project links into messages. Altab's wedge: **chat that knows your business objects.** A `#acme-deal` channel is linked to the Acme Deal; the bot announces `invoice.paid`; you `/share` a project into a channel; you `@mention` a ticket. This is the same "one data model" thesis (base §1.3) applied to communication — and it's the anti-Slack, anti-ClickUp differentiation.

**JTBD:** *When my team communicates, I want messages tied to the deals/projects/tickets they're about, important business events to flow into the right channels automatically, and my daily standup to double as my attendance check-in — so communication and the system of record are one thing, not two.*

## E2. Personas touched
Everyone (chat is horizontal). Notable role nuances: **Members** (post/read in their channels), **Channel admins** (manage membership/topic), **Guests** (external/client, scoped to specific channels — ties to base client-portal pattern), **Bots/Apps** (webhook-driven, e.g., the Altab system bot and 3rd-party integrations).

## E3. Information architecture additions (extends base §7)

```text
Altab
├── CHAT                              [NEW — Phase 2]
│   ├── Sidebar (command center)
│   │   ├── Workspace switcher + Compose (global action)
│   │   ├── Threads · Huddles · Drafts & Scheduled · Directory
│   │   ├── Starred (drag-and-drop pins)
│   │   ├── Channels (public  #name  / private  🔒name)
│   │   ├── Direct Messages (1:1 + group) with presence + unread badges
│   │   └── Apps / Bots
│   └── Channel view
│       ├── Header: name, topic, member count+avatars, Start Huddle,
│       │           notif settings, search-in-channel, more
│       ├── Context tabs: Messages · Out of Office · Files · (+ Add view)
│       ├── Message feed (date dividers, message blocks, hover actions)
│       └── Composer (rich text, attach, @/emoji, slash commands, schedule send)
│
└── SETTINGS
    └── Chat
        ├── Channel management / retention policy
        ├── Notification preferences
        └── App / webhook integrations
```

## E4. Module spec — Team Chat

**Purpose:** Real-time, threaded team communication wired to Altab records, with channels/DMs/huddles, rich composer, search, and a system bot that bridges chat and the business object model.

| Feature | Description | Priority |
|---|---|---|
| **Channels** | Public (`#name`) and private (`🔒name`); topic/description; membership; archive; star/favorite | P0 |
| **Direct Messages** | 1:1 and group DMs; presence indicator; unread badges | P0 |
| **Message feed** | Date dividers; message blocks (avatar, name, timestamp, content); edit/delete with history | P0 |
| **Threads** | Reply-in-thread; thread list view; participant tracking | P0 |
| **Reactions & mentions** | Emoji reactions; `@user`, `@channel`; mention notifications | P0 |
| **Rich composer** | Bold/italic/underline/strike, links, ordered/unordered lists, code snippet/block; attachments; emoji picker | P0 |
| **Files** | Per-channel file repository; uploads to object storage; previews | P0 |
| **Search** | In-channel + global message/file search (base FTS, base §13) | P0 |
| **Drafts & Scheduled Send** | Save drafts; schedule a message for later (timer dropdown) | P1 |
| **Huddles** | Lightweight audio/video call in a channel; history/access; (transcription P2) | P1 |
| **Slash commands** | `/` shortcuts (e.g., `/remind`, `/poll`, `/huddle`, plus record commands below) | P1 |
| **Record linking (differentiator)** | Link a channel to a Deal/Project/Ticket; `/share` a record into chat with a live preview card; `@mention` a record (e.g., `@deal:Acme`) | **P0 (the wedge)** |
| **System bot — event feed** | Posts subscribed domain events (`deal.won`, `invoice.paid`, `appointment.booked`, `payroll.approved`, …) into chosen channels | **P0 (the wedge)** |
| **Convert message → object** | Turn a message/thread into a Task / Ticket / Deal (carries context + link back) | P1 |
| **Out of Office tab** | Per-channel OOO view sourced from approved **Leave/Cuti** (addendum v1.1 §B4.3) | P1 |
| **Structured standup ⇄ check-in** | A `#daily-standup` post using the To-do / Blocker / Needs template *also* writes the HR daily check-in + availability (addendum v1.1 §B4.2) | **P0 (sync)** |
| **Apps / webhooks** | Inbound/outbound webhooks; 3rd-party bots | P2 |

- **Workflow (standup-as-check-in):** member opens `#daily-standup` → composer offers the **structured template** (To-do, Blocker, Needs [+ availability hours]) → on send, message posts to channel **and** an `attendance.check-in` is recorded (states 🟢🟡🔴 from v1.1) → PM reads the channel; HR sees attendance auto-updated. *Resolves the Odama reference's open question "daily standup nyambung ke Dashboard HR?" — yes, one post, both outcomes.*
- **Workflow (record-native):** create channel `#acme` → link to Acme Deal → bot posts deal stage changes + invoice.paid → team `/share` the project → on close, `/convert` a thread into a follow-up Task.
- **Inputs:** messages, attachments, channel membership, record links, domain-event subscriptions, standup template fields.
- **Outputs:** searchable conversation history, threads, huddle records, attendance entries (from standup), tasks/tickets/deals created from chat, notifications.
- **Dependencies:** WebSocket + Event Bus + Redis (base §10), CRM/records (linking), Attendance/Leave (v1.1), Object storage, Notifications, AI layer, Auth/RBAC (channel-scoped).
- **Success Metrics:** DAU/WAU of chat; % active channels linked to a record; standup→check-in completion rate (single action); messages converted to tasks/tickets; huddle adoption; search usage.

## E5. User stories — Chat

- **P0** — As a *member*, I want public/private channels and DMs with threads, reactions, and @mentions, so my team communicates in one place. *(AC: create/join channels; thread replies; reactions; mention notifications.)*
- **P0** — As a *member*, I want a rich composer (formatting, attachments, emoji, slash commands), so messages are expressive. *(AC: bold/italic/lists/code; attach; `/` commands; placeholder `Message #channel`.)*
- **P0** — As a *sales rep*, I want to link a channel to a Deal and `/share` records into chat, so conversation has business context. *(AC: channel↔deal link; shared record renders a live preview card with permission check.)*
- **P0** — As *any user*, I want the system bot to post key events (deal won, invoice paid, appointment booked) into a channel, so the team stays aware without polling. *(AC: per-channel event subscription; bot posts on event with deep link.)*
- **P0** — As a *designer*, I want my `#daily-standup` post (To-do/Blocker/Needs) to also complete my HR check-in, so I do it once. *(AC: structured post writes an attendance record + availability; 🟢🟡🔴 state reflects it.)*
- **P1** — As a *PM*, I want to convert a chat thread into a Task or Ticket, so decisions become tracked work. *(AC: convert action creates the object, links back to the thread.)*
- **P1** — As a *member*, I want to schedule a message and save drafts, so I send at the right time. *(AC: scheduled-send timer; drafts persist.)*
- **P1** — As a *team*, I want huddles for quick audio/video, so we avoid scheduling a meeting. *(AC: start/join huddle in channel; history recorded.)*
- **P1** — As a *teammate*, I want an Out-of-Office tab driven by approved leave, so I know who's away. *(AC: OOO list sourced from v1.1 Leave; shows return date.)*

## E6. Real-time & message model notes
- **Transport:** WebSocket (already in base architecture §10) for live feed/typing/presence; Redis pub/sub fan-out; message persistence in Postgres; attachments in object storage.
- **Message blocks:** body stored as rich/structured JSON (supports the standup template and record-preview cards) — not just plaintext.
- **Ordering & delivery:** per-channel monotonic sequence; idempotent send; optimistic UI with retry (consistent with v1.1 non-functional reliability).

---

# F. Cross-cutting additions

## F1. Data model additions (extends base §11; all tables `tenant_id` + RLS)

**Content Scheduling:**

| Entity | Key fields | Relationships |
|---|---|---|
| **ContentBoard** | tenant_id, name, default_view, status_workflow(json) | → ContentItem |
| **ContentItem** | tenant_id, board_id, title, publish_date, status, category_id, content_type_id, priority, order, project_id?, campaign_id?, deal_id?, published_url?, metrics(json) | → ContentBoard, Category, Type, ContentAssignee, ContentAsset, Comment, Project, Campaign |
| **ContentAssignee** | tenant_id, content_item_id, user_id, role(owner/contributor/reviewer) | → ContentItem, User |
| **ContentCategory** *(taxonomy)* | tenant_id, name, color | → ContentItem |
| **ContentType** *(taxonomy)* | tenant_id, name, color | → ContentItem |
| **ContentAsset** | tenant_id, content_item_id, kind(figma/image/file/link), url, version, uploaded_by | → ContentItem |
| **ContentApproval** | tenant_id, content_item_id, reviewer_id, decision(approved/revision), round, note, ts | → ContentItem |
| **CapacityRule** *(config)* | tenant_id, user_id?, max_wip_per_week | → User |

**Chat:**

| Entity | Key fields | Relationships |
|---|---|---|
| **Channel** | tenant_id, name, type(public/private/dm/group_dm), topic, description, is_archived, created_by, linked_record_type?, linked_record_id? | → ChannelMember, Message |
| **ChannelMember** | tenant_id, channel_id, user_id, role(member/admin/guest), last_read_at, notif_pref, starred | → Channel, User |
| **Message** | tenant_id, channel_id, sender_id, body(json/rich), ts, thread_root_id?, reply_count, edited_at, attachments(json), kind(normal/standup/system/record_share) | → Channel, MessageReaction, ContentAsset |
| **MessageReaction** | tenant_id, message_id, user_id, emoji | → Message |
| **Huddle** | tenant_id, channel_id, started_by, started_at, ended_at, participants(json) | → Channel |
| **ScheduledMessage / Draft** | tenant_id, user_id, channel_id, body, scheduled_at?, status | → Channel, User |
| **EventSubscription** | tenant_id, channel_id, event_type | → Channel (drives system bot) |
| **Comment** *(shared infra)* | tenant_id, related_to_type, related_to_id, author_id, body, ts, thread_root_id? | → polymorphic (ContentItem, records) |
| **Presence** *(ephemeral, Redis-backed)* | user_id, status, status_text, until | → User |

```mermaid
erDiagram
    CONTENT_BOARD ||--o{ CONTENT_ITEM : "contains"
    CONTENT_CATEGORY ||--o{ CONTENT_ITEM : "tags"
    CONTENT_TYPE ||--o{ CONTENT_ITEM : "typed as"
    CONTENT_ITEM ||--o{ CONTENT_ASSIGNEE : "assigned to"
    CONTENT_ITEM ||--o{ CONTENT_ASSET : "has"
    CONTENT_ITEM ||--o{ CONTENT_APPROVAL : "reviewed by"
    CONTENT_ITEM }o--o| PROJECT : "serves"
    CONTENT_ITEM }o--o| CAMPAIGN : "part of"

    CHANNEL ||--o{ CHANNEL_MEMBER : "has"
    CHANNEL ||--o{ MESSAGE : "holds"
    CHANNEL ||--o{ EVENT_SUBSCRIPTION : "subscribes"
    MESSAGE ||--o{ MESSAGE_REACTION : "gets"
    MESSAGE ||--o{ MESSAGE : "threads"
    CHANNEL }o--o| DEAL : "linked to"
    CHANNEL }o--o| PROJECT : "linked to"

    CONTENT_ITEM {
        uuid id PK
        uuid tenant_id FK
        uuid board_id FK
        string title
        date publish_date
        string status
        uuid project_id FK
        uuid campaign_id FK
        json metrics
    }
    MESSAGE {
        uuid id PK
        uuid tenant_id FK
        uuid channel_id FK
        uuid sender_id FK
        json body
        timestamp ts
        uuid thread_root_id FK
        string kind
    }
    CHANNEL {
        uuid id PK
        uuid tenant_id FK
        string name
        string type
        string linked_record_type
        uuid linked_record_id
    }
```

**Index hot paths:** `(tenant_id, board_id, publish_date)` and `(tenant_id, status)` on ContentItem; `(tenant_id, channel_id, ts)` and `(tenant_id, thread_root_id)` on Message; `(tenant_id, user_id, channel_id)` on ChannelMember.

## F2. API & domain events (extends base §12)

| Method | Endpoint | Description | Auth scope |
|---|---|---|---|
| POST/GET/PATCH | `/v1/content-items` | CRUD content items | `content.write` / `content.read` |
| POST | `/v1/content-items/:id/approve` · `/request-revision` | Approval gate → `content.approved` | `content.review` |
| GET | `/v1/content/workload?from=&to=` | Capacity heatmap data | `content.read` |
| GET | `/v1/content-items/export?format=csv\|xlsx` | Table export | `content.read` |
| GET/POST | `/v1/channels` | List/create channels | `chat.access` |
| POST | `/v1/channels/:id/link` | Link channel to a record | `chat.write` + record perm |
| POST | `/v1/channels/:id/messages` | Post message → `message.posted` | `chat.write` (member) |
| POST | `/v1/messages/:id/react` · `/reply` | Reactions / threads | `chat.write` |
| POST | `/v1/messages/:id/convert` | Message → Task/Ticket/Deal | scoped to target object |
| POST | `/v1/channels/:id/standup` | Structured standup post → also `attendance.check-in` | `chat.write` + `hr.self` |
| POST | `/v1/channels/:id/huddle` | Start/join huddle → `huddle.started` | `chat.write` |
| POST | `/v1/channels/:id/subscriptions` | Subscribe channel to domain events (bot) | `chat.admin` |

**New domain events:** `content.scheduled`, `content.status_changed`, `content.approved`, `content.published`; `channel.created`, `message.posted`, `mention.created`, `huddle.started`, `message.converted`. The **system bot** is an Event Bus *consumer* (base §10): for each channel `EventSubscription`, it renders matching events (`deal.won`, `invoice.paid`, `appointment.booked` (v1.1), `payroll.approved` (v1.1), `content.published`) into channel messages.

**Example automations:** `content.status_changed → Review` → notify reviewer + post to content channel; `content.approved` → unblock publish + (P1) create publish task; `message.posted in #daily-standup (standup kind)` → upsert attendance check-in; `deal.won` → bot posts to the deal's linked channel.

## F3. RBAC additions (extends base §14)

| Role | Content | Chat |
|---|---|---|
| **Owner/Admin** | Full | Full (all channels, retention, apps) |
| **Content/Creative Lead** *(new)* | Full (boards, taxonomy, assign, approve) | Member + channel admin |
| **Marketing Manager** | Full content + campaign linkage | Member |
| **Designer/Producer** | Own items (edit assets/status), comment | Member |
| **Reviewer/Approver** | Review + approve assigned items | Member |
| **Member (any staff)** | Read board, own assigned items | Post/read in joined channels |
| **Guest (external/client)** | — | Scoped to specific guest channels only |
| **Bot/App** | — | Post via webhook to subscribed channels |

**Access rules:** private channels are membership-gated (record-level, base §14); a shared record-preview card **re-checks the viewer's permission** on the underlying record (no leaking a deal via chat). Guest channels reuse the base client-portal isolation pattern. Message retention + export honor base §16 (UU PDP) — see §F6.

## F4. Roadmap placement (extends base §24)

Both land in **Phase 2**, riding existing infra; neither displaces the MVP quote-to-cash spine.

| Release | Items | Base-roadmap fit |
|---|---|---|
| **Phase 2.x** | **Team Chat** (channels/DMs/threads + record linking + system bot + standup⇄check-in) | Reuses WebSocket/Event Bus (base §10); record-native = thesis-reinforcing; powers stickiness for the agency ICP |
| **Phase 2.x** | **Content Scheduling** (calendar/board/table/workload + approval + project/campaign link + publish metrics) | Extends Projects (base §8.5) + Marketing (base §8.9) for the creative-services beachhead |

```mermaid
gantt
    title Content & Chat (indicative — appended to base roadmap)
    dateFormat  YYYY-MM-DD
    section Phase 2.x — Chat
    Channels/DMs/threads + composer + search   :c1, 2026-09-15, 40d
    Record linking + system event bot          :c2, after c1, 30d
    Standup-as-check-in + OOO + huddles         :c3, after c2, 30d
    section Phase 2.x — Content
    Content item + taxonomy + Calendar/Board/Table :d1, after c1, 40d
    Approval flow + assets/versioning + feedback   :d2, after d1, 30d
    Workload + project/campaign link + publish metrics :d3, after d2, 30d
```

## F5. Pricing & packaging (extends base §21)

- **Team Chat:** **included** across paid tiers (Starter+) as an **engagement/stickiness driver** — it deepens daily usage of the platform and reinforces "one place." Free tier gets capped channels/history.
- **Content Scheduling:** **Business tier** (it amplifies the Marketing/agency value); a single content board with a member cap in **Starter** as a wedge.
- Neither is metered per-message/per-item (avoid the base §21 "don't punish growth" anti-pattern); huddles' audio/video infrastructure cost is the one usage-sensitive line to watch (model before enabling broadly).

## F6. Non-functional & compliance specifics (extends base §15/§16)

| Attribute | Target |
|---|---|
| **Real-time** | Message delivery P95 < 1s in-channel; presence/typing < 2s; optimistic send + retry (no lost messages). |
| **Scale** | Channel fan-out via Redis pub/sub; paginate/virtualize long feeds; search via base FTS (→ OpenSearch later). |
| **Permission integrity** | Shared record cards re-authorize on the viewer; private channels strictly membership-gated. |
| **Retention & privacy (UU PDP, base §16)** | Configurable message retention; export (admin); right-to-deletion honored; chat is **PII-bearing** — audit admin access. |
| **Content integrity** | Asset versioning immutable per round; approval decisions audit-logged with author+timestamp+round. |
| **Reuse** | No new transport/eventing stack — WebSocket + Event Bus + Redis + object storage from base §10. |

## F7. Risks added (extends base §23)

| Risk | Impact | Likelihood | Mitigation |
|---|---|---|---|
| **"Becoming ClickUp/Slack"** — scope dilutes the ERP/CRM thesis | High | High | Hard guard (§0.1): record-native only; no docs/wiki/whiteboard; reuse base infra; sell as ICP-fit, not generic |
| **Real-time infra complexity** (chat scale, huddles) | Medium | Medium | Reuse base WebSocket/Redis; phase huddles after text chat; load-test fan-out |
| **Chat data leakage via shared records** | High | Low | Re-authorize record cards per viewer; membership-gated private channels; audit |
| **Notification fatigue** (bot event spam) | Medium | Medium | Per-channel event subscriptions + granular notif prefs; digest options |
| **Content/chat PII retention** (UU PDP) | Medium | Medium | Retention policy + export + deletion; admin-access audit |
| **Standup⇄check-in coupling confusion** | Low | Medium | Clear UX that one standup post = one attendance record; idempotent on edit/repost |

## F8. Open questions (extends base §25)

1. **Chat build-vs-embed** — build native real-time chat, or embed a CPaaS (e.g., Stream/Sendbird) behind Altab's record-linking layer to cut time-to-market? (Recommend: evaluate embed for v1 of chat, keep the record-native layer ours.)
2. **Huddles (audio/video)** — native WebRTC vs a provider (Daily/LiveKit/Twilio)? Provider strongly recommended; confirm cost model before broad enable.
3. **Guest/client channels** — pull external client channels into MVP (agencies want client comms in-platform), or hold to the base client-portal phase?
4. **Standup template fields** — lock the exact structured fields (To-do / Blocker / Needs / availability hours) and confirm they map cleanly onto v1.1 attendance/availability semantics.
5. **Content publish-back** — which channels need real metric integrations first (Dribbble / Instagram / LinkedIn / Behance), and which are manual-entry at launch?
6. **Search scope** — is global cross-object search (records + messages + content) expected, or per-surface search at launch?

## F9. Glossary additions (extends base §26.5)

- **Content item / Shot** — a single planned production/content piece (e.g., a Dribbble shot, a landing-page design, a social post).
- **Content board** — a calendar/database of content items (e.g., "Shot Schedule", "Social Calendar").
- **Workload / capacity view** — per-member heatmap to prevent overbooking; WIP limit = max in-progress items per week.
- **Approval gate** — typed Approve / Request-Revision step with rounds, distinct from free-text comments.
- **Record-native chat** — channels/messages wired to business objects (link, share, @mention, event-bot).
- **System bot** — Event Bus consumer that posts domain events into subscribed channels.
- **Huddle** — lightweight ad-hoc audio/video call inside a channel.
- **Standup-as-check-in** — a structured `#daily-standup` post that also writes the HR attendance check-in (v1.1).
- **Out of Office (OOO)** — channel availability view sourced from approved Leave/Cuti (v1.1 §B4.3).

---

*Addendum II prepared by the PRD Architect agent as a continuation of `PRD-altab-erp-crm.md` v1.0 and `PRD-altab-appointments-payroll.md` v1.1. It reuses the established section conventions, data-model patterns (RLS, associations, shared infra), RBAC model, Event Bus, and integration philosophy so the frontend agent builds without context loss. The defining design choice is **record-native collaboration** — chat and content scheduling wired to the business object model rather than generic surfaces — which keeps these features aligned with Altab's "one data model" thesis and away from the ClickUp/Slack everything-app trap (base §2.3, §23). Cross-module syncs: standup⇄check-in and OOO⇄leave bridge to addendum v1.1; content⇄projects/campaigns and chat⇄records bridge to base v1.0.*
