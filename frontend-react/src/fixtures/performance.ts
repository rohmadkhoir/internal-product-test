import type { KPIResult, OKR } from "@/types/performance";

export const okrs: OKR[] = [
  {
    id: "okr_1", ownerId: "m_17", cycle: "Q2 2026", objective: "Diversifikasi channel pemasaran",
    keyResults: [
      { id: "kr_1", name: "Revenue dari channel non-Dribbble", target: 20, current: 5, unit: "%" },
      { id: "kr_2", name: "Lead dari LinkedIn/IG", target: 50, current: 18, unit: "lead" },
      { id: "kr_3", name: "Sales conversion", target: 15, current: 11.7, unit: "%" },
    ],
  },
  {
    id: "okr_2", ownerId: "m_1", cycle: "Q2 2026", objective: "Delivery on-time & kapasitas seimbang",
    keyResults: [
      { id: "kr_4", name: "Project on-time", target: 95, current: 90, unit: "%" },
      { id: "kr_5", name: "PM/tim overload >120%", target: 0, current: 1, unit: "orang", lowerIsBetter: true },
      { id: "kr_6", name: "Project punya timeline sejak kickoff", target: 100, current: 100, unit: "%" },
    ],
  },
  {
    id: "okr_3", ownerId: "m_21", cycle: "Q2 2026", objective: "Konsistensi konten & QC",
    keyResults: [
      { id: "kr_7", name: "Konten per minggu", target: 4, current: 1, unit: "post" },
      { id: "kr_8", name: "QC SLA H+1 terpenuhi", target: 100, current: 78, unit: "%" },
    ],
  },
  {
    id: "okr_4", ownerId: "m_19", cycle: "Q2 2026", objective: "Disiplin invoice & AR",
    keyResults: [
      { id: "kr_9", name: "Invoice cycle-time", target: 1, current: 3, unit: "hari", lowerIsBetter: true },
      { id: "kr_10", name: "AR overdue rate", target: 5, current: 18, unit: "%", lowerIsBetter: true },
    ],
  },
];

export const kpiResults: KPIResult[] = [
  { id: "kp_1", employeeId: "m_20", metric: "Deals won", period: "2026-06", value: 2, unit: "deal" },
  { id: "kp_2", employeeId: "m_20", metric: "Lead di-follow-up", period: "2026-06", value: 24, unit: "lead" },
  { id: "kp_3", employeeId: "m_1", metric: "Project on-time", period: "2026-06", value: 90, unit: "%" },
  { id: "kp_4", employeeId: "m_4", metric: "Task selesai", period: "2026-06", value: 12, unit: "task" },
  { id: "kp_5", employeeId: "m_4", metric: "Utilization", period: "2026-06", value: 125, unit: "%" },
  { id: "kp_6", employeeId: "m_21", metric: "QC review", period: "2026-06", value: 31, unit: "review" },
  { id: "kp_7", employeeId: "m_19", metric: "Invoice diterbitkan", period: "2026-06", value: 8, unit: "invoice" },
];
