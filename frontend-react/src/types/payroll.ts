/** HR Payroll (PRD addendum §B). MVP: employees + runs + payslips + disbursement.
 *  Statutory rates are SIMPLIFIED placeholders — ⚠︎ verify (PMK/PP/Permenaker). */

export type EmploymentType = "permanent" | "contract" | "probation" | "intern" | "freelance";

export interface Employee {
  id: string;
  memberId?: string; // → WorkMember (optional; freelance/non-login allowed)
  employeeNumber: string; // NIP ("-" allowed for freelance)
  fullName: string;
  employmentType: EmploymentType;
  department: string;
  position: string;
  npwp?: string;
  ptkpStatus: string; // TK/0 … K/3
  bpjsKes?: string;
  bpjsTk?: string;
  bankName: string;
  bankAccount: string;
  baseSalaryIDR: number;
  active: boolean;
}

export type PayrollRunStatus = "draft" | "approved" | "paid" | "closed";

export interface Payslip {
  employeeId: string;
  employeeName: string;
  nip: string;
  bankAccount: string;
  gross: number;
  bpjsEmployee: number;
  pph21: number;
  otherDeductions: number;
  net: number;
}

export interface PayrollRun {
  id: string;
  periodMonth: number; // 1-12
  periodYear: number;
  payDate: string;
  status: PayrollRunStatus;
  payslips: Payslip[];
  totalGross: number;
  totalNet: number;
  totalTax: number;
  totalBpjs: number;
  createdAt: string;
}

/** Mirrors research/payroleg.json BCA batch columns. */
export interface DisbursementLine {
  seq: number;
  transactionId: string; // DDMMYY-NN
  transferType: string; // "BCA"
  creditedAccount: string;
  receiverName: string;
  amount: number;
  nip: string; // "-" for freelance
  remark: string; // "GAJI APR 26"
}
