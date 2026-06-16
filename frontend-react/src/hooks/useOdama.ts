import { useAsync } from "./useAsync";
import { odamaService } from "@/services/odamaService";
import { useOdamaStore } from "@/stores/odamaDataStore";
import type {
  CheckIn,
  LeaveRequest,
  WorkProject,
  WorkTask,
} from "@/types/odama";

/** Mutable domain data comes from the writable store (persisted). Kept in the
 *  `{ data, loading, error }` shape so pages don't change. */
const sync = <T>(data: T) => ({ data, loading: false, error: null });

export const useWorkTasks = () =>
  sync<WorkTask[]>(useOdamaStore((s) => s.tasks));
export const useWorkProjects = () =>
  sync<WorkProject[]>(useOdamaStore((s) => s.projects));
export const useCheckins = () =>
  sync<CheckIn[]>(useOdamaStore((s) => s.checkins));
export const useLeaveRequests = () =>
  sync<LeaveRequest[]>(useOdamaStore((s) => s.leave));

// Internal staff only (external clients excluded from team/capacity/dashboards).
export const useMembers = () =>
  useAsync(
    () => odamaService.listMembers().then((ms) => ms.filter((m) => m.role !== "client")),
    [],
  );
export const useWorkNotifications = () =>
  useAsync(odamaService.listNotifications, []);
