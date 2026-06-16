import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  checkins as seedCheckins,
  leaveRequests as seedLeave,
  workProjects as seedProjects,
  workTasks as seedTasks,
} from "@/fixtures/odama";
import type {
  CheckIn,
  LeaveRequest,
  LeaveStatus,
  ProjectStage,
  WorkProject,
  WorkProjectType,
  WorkTask,
  WorkTaskStatus,
} from "@/types/odama";

const uid = (p: string) =>
  `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

export interface NewTaskInput {
  title: string;
  brief: string;
  technicalSpec?: string;
  assigneeIds: string[];
  projectId: string;
  startDate: string;
  deadline: string;
  priority: WorkTask["priority"];
}

export interface NewProjectInput {
  name: string;
  description: string;
  type: WorkProjectType;
  ownerId: string;
  memberIds: string[];
}

export interface TemplateSpawnInput extends NewProjectInput {
  tasks: { title: string; estimateHours?: number; priority?: WorkTask["priority"] }[];
}

interface OdamaData {
  tasks: WorkTask[];
  projects: WorkProject[];
  checkins: CheckIn[];
  leave: LeaveRequest[];

  addTask: (input: NewTaskInput) => void;
  updateTask: (id: string, patch: Partial<WorkTask>) => void;
  deleteTask: (id: string) => void;
  deleteProject: (id: string) => void;
  setTaskStatus: (
    id: string,
    to: WorkTaskStatus,
    memberId: string,
    note?: string,
    blockedReason?: string,
  ) => void;
  addTaskNote: (id: string, memberId: string, text: string) => void;

  addProject: (input: NewProjectInput) => void;
  /** Create a project + its tasks from a product template; returns project id. */
  spawnProjectFromTemplate: (input: TemplateSpawnInput) => string;
  updateProject: (id: string, patch: Partial<WorkProject>) => void;
  setProjectStage: (id: string, stage: ProjectStage) => void;
  toggleMilestone: (projectId: string, milestoneId: string) => void;

  addCheckin: (checkin: CheckIn) => void;
  updateCheckin: (id: string, patch: Partial<CheckIn>) => void;
  deleteCheckin: (id: string) => void;
  setCheckinStatus: (id: string, status: LeaveStatus) => void;
  addLeave: (leave: LeaveRequest) => void;
  updateLeave: (id: string, patch: Partial<LeaveRequest>) => void;
  deleteLeave: (id: string) => void;
  setLeaveStatus: (id: string, status: LeaveStatus) => void;

  resetDemo: () => void;
}

/**
 * Single writable source of truth for Odama domain data. Seeded from fixtures,
 * persisted to localStorage so mutations survive refresh. API-ready: when the
 * backend lands, these actions call the service layer instead of mutating local
 * state (the UI stays the same).
 */
export const useOdamaStore = create<OdamaData>()(
  persist(
    (set) => ({
      tasks: seedTasks,
      projects: seedProjects,
      checkins: seedCheckins,
      leave: seedLeave,

      addTask: (input) =>
        set((s) => ({
          tasks: [
            {
              id: uid("wt"),
              ...input,
              status: "todo",
              links: [],
              notes: [],
              history: [
                {
                  id: uid("h"),
                  from: null,
                  to: "todo",
                  memberId: input.assigneeIds[0] ?? "",
                  at: new Date().toISOString(),
                },
              ],
              createdAt: new Date().toISOString(),
            },
            ...s.tasks,
          ],
        })),

      updateTask: (id, patch) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
        })),

      deleteTask: (id) => set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),

      deleteProject: (id) =>
        set((s) => ({
          projects: s.projects.filter((p) => p.id !== id),
          tasks: s.tasks.filter((t) => t.projectId !== id),
        })),

      setTaskStatus: (id, to, memberId, note, blockedReason) =>
        set((s) => ({
          tasks: s.tasks.map((t) => {
            if (t.id !== id || t.status === to) return t;
            return {
              ...t,
              status: to,
              blockedReason: to === "blocked" ? blockedReason : undefined,
              history: [
                ...t.history,
                { id: uid("h"), from: t.status, to, memberId, note, at: new Date().toISOString() },
              ],
            };
          }),
        })),

      addTaskNote: (id, memberId, text) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === id
              ? {
                  ...t,
                  notes: [
                    ...t.notes,
                    { id: uid("n"), memberId, text, createdAt: new Date().toISOString() },
                  ],
                }
              : t,
          ),
        })),

      addProject: (input) =>
        set((s) => {
          const deadline = new Date();
          deadline.setDate(deadline.getDate() + 30);
          return {
            projects: [
              {
                id: uid("wp"),
                ...input,
                stage: "kickoff",
                deadline: deadline.toISOString().slice(0, 10),
                milestones: [],
                createdAt: new Date().toISOString(),
              },
              ...s.projects,
            ],
          };
        }),

      spawnProjectFromTemplate: (input) => {
        const pid = uid("wp");
        const now = new Date().toISOString();
        const start = now.slice(0, 10);
        const dl = new Date(); dl.setDate(dl.getDate() + 30);
        const tdl = new Date(); tdl.setDate(tdl.getDate() + 14);
        set((s) => {
          const project: WorkProject = {
            id: pid,
            name: input.name,
            description: input.description,
            type: input.type,
            ownerId: input.ownerId,
            memberIds: input.memberIds,
            stage: "kickoff",
            deadline: dl.toISOString().slice(0, 10),
            milestones: [],
            createdAt: now,
          };
          const tasks: WorkTask[] = input.tasks.map((t) => ({
            id: uid("wt"),
            title: t.title,
            brief: `Dari template: ${input.name}`,
            assigneeIds: [input.ownerId],
            projectId: pid,
            startDate: start,
            deadline: tdl.toISOString().slice(0, 10),
            priority: t.priority ?? "medium",
            status: "todo",
            links: [],
            notes: [],
            history: [{ id: uid("h"), from: null, to: "todo", memberId: input.ownerId, at: now }],
            createdAt: now,
          }));
          return { projects: [project, ...s.projects], tasks: [...tasks, ...s.tasks] };
        });
        return pid;
      },

      updateProject: (id, patch) =>
        set((s) => ({
          projects: s.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        })),

      setProjectStage: (id, stage) =>
        set((s) => ({
          projects: s.projects.map((p) => (p.id === id ? { ...p, stage } : p)),
        })),

      toggleMilestone: (projectId, milestoneId) =>
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  milestones: p.milestones.map((m) =>
                    m.id === milestoneId ? { ...m, done: !m.done } : m,
                  ),
                }
              : p,
          ),
        })),

      addCheckin: (checkin) => set((s) => ({ checkins: [checkin, ...s.checkins] })),
      updateCheckin: (id, patch) =>
        set((s) => ({ checkins: s.checkins.map((c) => (c.id === id ? { ...c, ...patch } : c)) })),
      deleteCheckin: (id) => set((s) => ({ checkins: s.checkins.filter((c) => c.id !== id) })),
      setCheckinStatus: (id, status) =>
        set((s) => ({ checkins: s.checkins.map((c) => (c.id === id ? { ...c, status } : c)) })),
      addLeave: (leave) => set((s) => ({ leave: [leave, ...s.leave] })),
      updateLeave: (id, patch) =>
        set((s) => ({ leave: s.leave.map((l) => (l.id === id ? { ...l, ...patch } : l)) })),
      deleteLeave: (id) => set((s) => ({ leave: s.leave.filter((l) => l.id !== id) })),
      setLeaveStatus: (id, status) =>
        set((s) => ({
          leave: s.leave.map((l) => (l.id === id ? { ...l, status } : l)),
        })),

      resetDemo: () =>
        set({
          tasks: seedTasks,
          projects: seedProjects,
          checkins: seedCheckins,
          leave: seedLeave,
        }),
    }),
    {
      name: "altab.odama.data",
      // Bump when the seed schema changes; with no migrate, zustand discards
      // stale persisted data and re-seeds (v2 = lifecycle + client portal fields).
      version: 2,
    },
  ),
);
