import { mockResource } from "./client";
import {
  checkins,
  leaveRequests,
  members,
  workNotifications,
  workProjects,
  workTasks,
} from "@/fixtures/odama";
import type {
  CheckIn,
  LeaveRequest,
  WorkMember,
  WorkNotification,
  WorkProject,
  WorkTask,
} from "@/types/odama";

/** Odama Internal Tool endpoints (mock-first, API-ready). */
export const odamaService = {
  listMembers: () => mockResource<WorkMember[]>("/v1/work/members", members),
  listCheckins: () => mockResource<CheckIn[]>("/v1/work/checkins", checkins),
  listProjects: () => mockResource<WorkProject[]>("/v1/work/projects", workProjects),
  listTasks: () => mockResource<WorkTask[]>("/v1/work/tasks", workTasks),
  listLeave: () => mockResource<LeaveRequest[]>("/v1/work/leave", leaveRequests),
  listNotifications: () =>
    mockResource<WorkNotification[]>("/v1/work/notifications", workNotifications),
};
