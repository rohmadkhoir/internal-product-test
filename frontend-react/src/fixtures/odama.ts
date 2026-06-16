import type {
  CheckIn,
  LeaveRequest,
  WorkMember,
  WorkNotification,
  WorkProject,
  WorkTask,
} from "@/types/odama";
import { todayWIB, wibDateOffset } from "@/lib/checkin";

const today = todayWIB();
const yesterday = wibDateOffset(-1);

// Roles aligned to PRD3 org (§23). m_1 Lead PM & m_2 PM own projects; leadership
// (founder/coo/vp/hr/finance/sales) added as m_15–m_20 for role-aware gating.
export const members: WorkMember[] = [
  { id: "m_1", name: "Dimas Prakoso", email: "dimas@altab.studio", role: "lead_pm", title: "Lead Project Manager" },
  { id: "m_2", name: "Sheila Putri", email: "sheila@altab.studio", role: "pm", title: "Project Manager" },
  { id: "m_3", name: "Bagas Pratama", email: "bagas@altab.studio", role: "designer", title: "UI/UX Designer" },
  { id: "m_4", name: "Sinta Maharani", email: "sinta@altab.studio", role: "designer", title: "Brand Designer" },
  { id: "m_5", name: "Yoga Permana", email: "yoga@altab.studio", role: "designer", title: "Product Designer" },
  { id: "m_6", name: "Nadia Putri", email: "nadia@altab.studio", role: "designer", title: "UI Designer" },
  { id: "m_7", name: "Fajar Nugroho", email: "fajar@altab.studio", role: "designer", title: "Motion Designer" },
  { id: "m_8", name: "Citra Lestari", email: "citra@altab.studio", role: "designer", title: "UX Researcher" },
  { id: "m_9", name: "Aditya Wibowo", email: "aditya@altab.studio", role: "designer", title: "UI/UX Designer" },
  { id: "m_10", name: "Maya Sari", email: "maya@altab.studio", role: "designer", title: "Brand Designer" },
  { id: "m_11", name: "Rafi Hidayat", email: "rafi@altab.studio", role: "ad", title: "Art Director" },
  { id: "m_12", name: "Ilyas Saputra", email: "ilyas@altab.studio", role: "developer", title: "Lead Developer" },
  { id: "m_13", name: "Faishal Akbar", email: "faishal@altab.studio", role: "developer", title: "Developer" },
  { id: "m_14", name: "Bayu Aji", email: "bayu@altab.studio", role: "developer", title: "Frontend Developer" },
  { id: "m_15", name: "Rohmad", email: "rohmad@altab.studio", role: "founder", title: "Founder / CEO" },
  { id: "m_16", name: "Rendra", email: "rendra@altab.studio", role: "coo", title: "COO" },
  { id: "m_17", name: "Nayu", email: "nayu@altab.studio", role: "vp", title: "VP Pemasaran / Account Lead" },
  { id: "m_18", name: "Cyntia", email: "cyntia@altab.studio", role: "hr", title: "HR" },
  { id: "m_19", name: "Tyas", email: "tyas@altab.studio", role: "finance", title: "Finance Admin" },
  { id: "m_20", name: "Aqila", email: "aqila@altab.studio", role: "sales", title: "Sales" },
  { id: "m_21", name: "Dicky Maulana", email: "dicky@altab.studio", role: "cd", title: "Creative Director" },
  // External clients (Client Portal)
  { id: "m_22", name: "Kopi Nusantara", email: "owner@kopinusantara.id", role: "client", title: "Client — Kopi Nusantara" },
  { id: "m_23", name: "Sentosa Bank", email: "pmo@sentosabank.co", role: "client", title: "Client — Sentosa Bank" },
];

// Capacity note: m_4 (Sinta) is deliberately spread across many projects to
// land >120% utilization — the exact overload the capacity engine should flag.
export const workProjects: WorkProject[] = [
  { id: "wp_1", name: "Rebrand — Kopi Nusantara", description: "Full brand refresh + packaging.", type: "big_monthly", stage: "hifi", deadline: wibDateOffset(30), ownerId: "m_1", memberIds: ["m_1", "m_3", "m_4", "m_12"], createdAt: "2026-05-04",
    clientId: "m_22",
    deliverables: [
      { name: "Moodboard v2.pdf", url: "https://figma.com/file/kopi-moodboard" },
      { name: "Logo exploration.pdf", url: "https://figma.com/file/kopi-logo" },
    ],
    milestones: [
      { id: "ms_1", name: "Kickoff & brief", dueDate: "2026-05-06", done: true, invoiceTrigger: true },
      { id: "ms_2", name: "Moodboard approved", dueDate: "2026-05-20", done: true, invoiceTrigger: false },
      { id: "ms_3", name: "Hi-Fi sign-off", dueDate: wibDateOffset(6), done: false, invoiceTrigger: true },
    ] },
  { id: "wp_2", name: "Website — Sentosa Bank", description: "Corporate site redesign & build.", type: "big_monthly", stage: "development", deadline: wibDateOffset(20), ownerId: "m_2", memberIds: ["m_2", "m_5", "m_6", "m_13", "m_4"], createdAt: "2026-05-11",
    clientId: "m_23",
    deliverables: [
      { name: "Hi-Fi homepage.fig", url: "https://figma.com/file/sentosa" },
    ],
    milestones: [
      { id: "ms_4", name: "Wireframes", dueDate: "2026-05-30", done: true, invoiceTrigger: false },
      { id: "ms_5", name: "Hi-Fi design", dueDate: "2026-06-09", done: true, invoiceTrigger: true },
      { id: "ms_6", name: "Dev build", dueDate: wibDateOffset(-2), done: false, invoiceTrigger: true },
    ] },
  { id: "wp_3", name: "Mobile App — FitJourney", description: "Fitness app UI/UX + frontend.", type: "mid", stage: "prototype", deadline: wibDateOffset(15), ownerId: "m_1", memberIds: ["m_1", "m_7", "m_8", "m_14", "m_4"], createdAt: "2026-05-18",
    milestones: [
      { id: "ms_7", name: "User flows", dueDate: "2026-06-11", done: true, invoiceTrigger: false },
      { id: "ms_8", name: "Prototype demo", dueDate: wibDateOffset(3), done: false, invoiceTrigger: true },
    ] },
  { id: "wp_4", name: "Design System — Internal", description: "Altab component library.", type: "low", stage: "moodboard", deadline: wibDateOffset(40), ownerId: "m_2", memberIds: ["m_2", "m_9", "m_10", "m_4"], createdAt: "2026-04-28",
    milestones: [
      { id: "ms_9", name: "Token foundation", dueDate: wibDateOffset(10), done: false, invoiceTrigger: false },
    ] },
  { id: "wp_5", name: "Campaign — Lebaran 2026", description: "Seasonal social campaign assets.", type: "report", stage: "handover", deadline: wibDateOffset(2), ownerId: "m_1", memberIds: ["m_1", "m_3", "m_11", "m_4"], createdAt: "2026-05-25",
    milestones: [
      { id: "ms_10", name: "Key visual", dueDate: "2026-06-06", done: true, invoiceTrigger: true },
      { id: "ms_11", name: "Asset delivery", dueDate: wibDateOffset(1), done: false, invoiceTrigger: true },
    ] },
  { id: "wp_6", name: "Brand Guideline — Aurora", description: "Brand system + guideline book.", type: "big_monthly", stage: "wireframe", deadline: wibDateOffset(25), ownerId: "m_1", memberIds: ["m_1", "m_4", "m_7", "m_12"], createdAt: "2026-05-28",
    milestones: [
      { id: "ms_12", name: "Brand audit", dueDate: "2026-06-04", done: true, invoiceTrigger: true },
      { id: "ms_13", name: "Guideline draft", dueDate: wibDateOffset(8), done: false, invoiceTrigger: false },
    ] },
  { id: "wp_7", name: "Pitch Deck — Series A", description: "Investor deck design.", type: "mid", stage: "kickoff", deadline: wibDateOffset(10), ownerId: "m_2", memberIds: ["m_2", "m_9", "m_4"], createdAt: "2026-06-02",
    milestones: [
      { id: "ms_14", name: "Content outline", dueDate: wibDateOffset(4), done: false, invoiceTrigger: false },
    ] },
];

export const workTasks: WorkTask[] = [
  {
    id: "wt_1", title: "Logo exploration — 3 directions", brief: "Sketch and present three logo directions for review.", assigneeIds: ["m_4"], projectId: "wp_1", startDate: "2026-06-08", deadline: wibDateOffset(2), priority: "high", status: "in_progress", links: ["https://figma.com/file/kopi-logo"], createdAt: "2026-06-08",
    notes: [{ id: "n_1", memberId: "m_4", text: "Direction B feels strongest.", createdAt: yesterday + "T03:00:00Z" }],
    history: [{ id: "h_1", from: "todo", to: "in_progress", memberId: "m_4", at: "2026-06-09T02:00:00Z" }],
  },
  {
    id: "wt_2", title: "Packaging mockups", brief: "Apply chosen direction to packaging set.", assigneeIds: ["m_3"], projectId: "wp_1", startDate: "2026-06-10", deadline: wibDateOffset(5), priority: "medium", status: "todo", links: [], notes: [], history: [], createdAt: "2026-06-10",
  },
  {
    id: "wt_3", title: "Frontend — landing hero", brief: "Build the animated hero section.", technicalSpec: "Next.js + Framer Motion. Reuse Button & Container from DS. Lighthouse ≥ 90.", assigneeIds: ["m_12"], projectId: "wp_1", startDate: "2026-06-09", deadline: wibDateOffset(-2), priority: "high", status: "blocked", blockedReason: "Menunggu final asset hero dari tim desain.", links: ["https://github.com/odama/kopi-web/pull/14"], createdAt: "2026-06-09",
    notes: [], history: [{ id: "h_2", from: "in_progress", to: "blocked", memberId: "m_12", note: "Blocked by missing assets", at: yesterday + "T07:30:00Z" }],
  },
  {
    id: "wt_4", title: "Sitemap & wireframes", brief: "Define IA and low-fi wireframes.", assigneeIds: ["m_5", "m_6"], projectId: "wp_2", startDate: "2026-06-02", deadline: "2026-06-09", priority: "high", status: "done", links: [], createdAt: "2026-06-02",
    notes: [], history: [{ id: "h_3", from: "in_progress", to: "done", memberId: "m_5", at: "2026-06-09T08:00:00Z" }],
  },
  {
    id: "wt_5", title: "Hi-fi homepage design", brief: "Polished homepage in brand style.", assigneeIds: ["m_6"], projectId: "wp_2", startDate: "2026-06-10", deadline: wibDateOffset(3), priority: "high", status: "in_progress", links: ["https://figma.com/file/sentosa"], createdAt: "2026-06-10", notes: [], history: [{ id: "h_4", from: "todo", to: "in_progress", memberId: "m_6", at: today + "T01:30:00Z" }],
  },
  {
    id: "wt_6", title: "Build component library setup", brief: "Scaffold the front-end repo.", technicalSpec: "Vite + TS + Tailwind. Storybook for docs. Token sync from Figma variables.", assigneeIds: ["m_13"], projectId: "wp_2", startDate: "2026-06-08", deadline: wibDateOffset(4), priority: "medium", status: "in_progress", links: [], createdAt: "2026-06-08", notes: [], history: [] ,
  },
  {
    id: "wt_7", title: "User flows — onboarding", brief: "Map onboarding & empty states.", assigneeIds: ["m_8"], projectId: "wp_3", startDate: "2026-06-05", deadline: "2026-06-11", priority: "medium", status: "done", links: [], createdAt: "2026-06-05", notes: [], history: [{ id: "h_5", from: "in_progress", to: "done", memberId: "m_8", at: "2026-06-11T09:00:00Z" }],
  },
  {
    id: "wt_8", title: "Screen designs — workout tracker", brief: "Design the core tracking screens.", assigneeIds: ["m_7"], projectId: "wp_3", startDate: "2026-06-09", deadline: wibDateOffset(1), priority: "high", status: "in_progress", links: ["https://figma.com/file/fitjourney"], createdAt: "2026-06-09", notes: [], history: [] },
  {
    id: "wt_9", title: "Frontend — auth screens", brief: "Implement login/register flow.", technicalSpec: "React Native (Expo). Token in SecureStore. Form validation with Zod.", assigneeIds: ["m_14"], projectId: "wp_3", startDate: "2026-06-10", deadline: wibDateOffset(6), priority: "medium", status: "todo", links: [], notes: [], history: [], createdAt: "2026-06-10" },
  {
    id: "wt_10", title: "Audit existing components", brief: "Inventory current UI patterns.", assigneeIds: ["m_9", "m_10"], projectId: "wp_4", startDate: "2026-05-29", deadline: "2026-06-06", priority: "low", status: "done", links: [], createdAt: "2026-05-29", notes: [], history: [{ id: "h_6", from: "in_progress", to: "done", memberId: "m_9", at: "2026-06-06T08:00:00Z" }] },
  {
    id: "wt_11", title: "Design tokens — color & type", brief: "Define foundation tokens.", assigneeIds: ["m_10"], projectId: "wp_4", startDate: "2026-06-08", deadline: wibDateOffset(2), priority: "medium", status: "in_progress", links: [], notes: [], history: [], createdAt: "2026-06-08" },
  {
    id: "wt_12", title: "Lebaran key visual", brief: "Hero key visual for the campaign.", assigneeIds: ["m_11"], projectId: "wp_5", startDate: "2026-06-09", deadline: wibDateOffset(-1), priority: "high", status: "in_progress", links: [], notes: [], history: [], createdAt: "2026-06-09" },
  {
    id: "wt_13", title: "Social templates (10 sizes)", brief: "Adapt KV to all placements.", assigneeIds: ["m_3"], projectId: "wp_5", startDate: "2026-06-11", deadline: wibDateOffset(4), priority: "medium", status: "todo", links: [], notes: [], history: [], createdAt: "2026-06-11" },
];

/** Today's submitted check-ins. Some members deliberately have none, so the PM
 *  dashboard shows "belum check-in". */
export const checkins: CheckIn[] = [
  { id: "ci_1", memberId: "m_3", date: today, type: "standup", entries: [{ category: "P", taskName: "Packaging mockups", projectId: "wp_1", hours: 5 }, { category: "P", taskName: "Social templates", projectId: "wp_5", hours: 3 }], hasBlocker: false, createdAt: today + "T01:10:00Z" },
  { id: "ci_2", memberId: "m_4", date: today, type: "standup", entries: [{ category: "P", taskName: "Logo exploration", projectId: "wp_1", hours: 8 }], hasBlocker: false, createdAt: today + "T01:20:00Z" },
  { id: "ci_3", memberId: "m_5", date: today, type: "standup", entries: [{ category: "P", taskName: "Sentosa QA fixes", projectId: "wp_2", hours: 4 }, { category: "O", taskName: "Internal sync", hours: 2 }], hasBlocker: false, createdAt: today + "T01:25:00Z" },
  { id: "ci_4", memberId: "m_6", date: today, type: "standup", entries: [{ category: "P", taskName: "Hi-fi homepage", projectId: "wp_2", hours: 8 }], hasBlocker: false, createdAt: today + "T01:30:00Z" },
  { id: "ci_5", memberId: "m_7", date: today, type: "standup", entries: [{ category: "P", taskName: "Workout tracker screens", projectId: "wp_3", hours: 6 }], hasBlocker: false, createdAt: today + "T01:40:00Z" },
  { id: "ci_6", memberId: "m_12", date: today, type: "standup", entries: [{ category: "P", taskName: "Landing hero frontend", projectId: "wp_1", hours: 3 }], hasBlocker: true, blockerNote: "Menunggu final asset hero dari tim desain sebelum bisa lanjut.", createdAt: today + "T01:05:00Z" },
  { id: "ci_7", memberId: "m_13", date: today, type: "standup", entries: [{ category: "TS", taskName: "Component library setup", projectId: "wp_2", hours: 8 }], hasBlocker: false, estimate: "80% selesai hari ini", createdAt: today + "T01:15:00Z" },
  { id: "ci_8", memberId: "m_9", date: today, type: "standup", entries: [{ category: "P", taskName: "Design tokens", projectId: "wp_4", hours: 7 }], hasBlocker: false, createdAt: today + "T02:00:00Z" },
  { id: "ci_9", memberId: "m_14", date: yesterday, type: "standup", entries: [{ category: "TS", taskName: "Auth screens spike", projectId: "wp_3", hours: 8 }], hasBlocker: false, estimate: "Mulai besok", createdAt: yesterday + "T01:30:00Z" },
];

export const leaveRequests: LeaveRequest[] = [
  { id: "lr_1", memberId: "m_8", startDate: wibDateOffset(3), endDate: wibDateOffset(4), reason: "Acara keluarga.", status: "pending", createdAt: today + "T02:30:00Z" },
  { id: "lr_2", memberId: "m_11", startDate: wibDateOffset(7), endDate: wibDateOffset(7), reason: "Urusan pribadi.", status: "pending", createdAt: yesterday + "T04:00:00Z" },
  { id: "lr_3", memberId: "m_5", startDate: "2026-06-02", endDate: "2026-06-02", reason: "Sakit.", status: "approved", createdAt: "2026-06-01T08:00:00Z" },
];

export const workNotifications: WorkNotification[] = [
  { id: "wn_1", memberId: "m_1", type: "blocked", title: "Task blocked", body: "Frontend — landing hero is blocked (Kopi Nusantara)", read: false, createdAt: yesterday + "T07:30:00Z" },
  { id: "wn_2", memberId: "m_1", type: "overdue", title: "Task overdue", body: "Lebaran key visual passed its deadline", read: false, createdAt: today + "T00:10:00Z" },
  { id: "wn_3", memberId: "m_2", type: "overdue", title: "Task overdue", body: "Frontend — landing hero passed its deadline", read: false, createdAt: today + "T00:10:00Z" },
];

/* lookups */
export const memberById = (id: string) => members.find((m) => m.id === id);
export const workProjectById = (id: string) =>
  workProjects.find((p) => p.id === id);
export const workTaskById = (id: string) => workTasks.find((t) => t.id === id);
