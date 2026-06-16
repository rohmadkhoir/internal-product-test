import { useRecruitmentStore } from "@/stores/recruitmentDataStore";
import type { Candidate } from "@/types/recruitment";

export const useCandidates = () => ({
  data: useRecruitmentStore((s) => s.candidates) as Candidate[],
  loading: false,
  error: null,
});
