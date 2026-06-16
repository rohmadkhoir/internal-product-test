import { useApprovalsStore } from "@/stores/approvalsDataStore";
import type { ApprovalRequest } from "@/types/approvals";

export const useApprovals = () => ({
  data: useApprovalsStore((s) => s.requests) as ApprovalRequest[],
  loading: false,
  error: null,
});
