import { create } from "zustand";
import { persist } from "zustand/middleware";
import { employees as seedEmployees } from "@/fixtures/payroll";
import { computePayslip, buildRunTotals } from "@/lib/payroll";
import type { Employee, PayrollRun, PayrollRunStatus } from "@/types/payroll";

const uid = (p: string) => `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
const plusDays = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

export type NewEmployee = Omit<Employee, "id">;

interface PayrollData {
  employees: Employee[];
  runs: PayrollRun[];
  addEmployee: (e: NewEmployee) => void;
  updateEmployee: (id: string, patch: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
  /** Create + calculate a run for a period from active employees. */
  createRun: (periodMonth: number, periodYear: number) => string;
  setRunStatus: (id: string, status: PayrollRunStatus) => void;
  deleteRun: (id: string) => void;
  resetDemo: () => void;
}

export const usePayrollStore = create<PayrollData>()(
  persist(
    (set, get) => ({
      employees: seedEmployees,
      runs: [],

      addEmployee: (e) => set((s) => ({ employees: [{ id: uid("emp"), ...e }, ...s.employees] })),
      updateEmployee: (id, patch) => set((s) => ({ employees: s.employees.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
      deleteEmployee: (id) => set((s) => ({ employees: s.employees.filter((x) => x.id !== id) })),

      createRun: (periodMonth, periodYear) => {
        const id = uid("run");
        const payslips = get().employees.filter((e) => e.active).map(computePayslip);
        const totals = buildRunTotals(payslips);
        const run: PayrollRun = {
          id,
          periodMonth,
          periodYear,
          payDate: plusDays(3),
          status: "draft",
          payslips,
          ...totals,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ runs: [run, ...s.runs] }));
        return id;
      },
      setRunStatus: (id, status) => set((s) => ({ runs: s.runs.map((r) => (r.id === id ? { ...r, status } : r)) })),
      deleteRun: (id) => set((s) => ({ runs: s.runs.filter((r) => r.id !== id) })),

      resetDemo: () => set({ employees: seedEmployees, runs: [] }),
    }),
    { name: "altab.payroll.data", version: 1 },
  ),
);
