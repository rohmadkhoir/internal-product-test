import type { Employee, Payslip, PayrollRun, DisbursementLine } from "@/types/payroll";

export const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

/**
 * SIMPLIFIED statutory calc — ⚠︎ verify against PMK/PP/Permenaker before go-live.
 * Real PPh21 TER + BPJS tiers/ceilings live in editable rate tables (backend).
 */
export function computePayslip(emp: Employee): Payslip {
  const gross = emp.baseSalaryIDR;
  const freelance = emp.employmentType === "freelance";
  // Freelance payees: net = amount, no employee BPJS/PPh21 in this MVP.
  const bpjsEmployee = freelance ? 0 : Math.round(gross * 0.04); // kes 1% + JHT 2% + JP 1% (⚠ verify)
  const pph21 = freelance ? 0 : gross > 5_000_000 ? Math.round(gross * 0.05) : 0; // placeholder TER (⚠ verify)
  const otherDeductions = 0;
  const net = gross - bpjsEmployee - pph21 - otherDeductions;
  return {
    employeeId: emp.id,
    employeeName: emp.fullName,
    nip: emp.employeeNumber || "-",
    bankAccount: emp.bankAccount,
    gross,
    bpjsEmployee,
    pph21,
    otherDeductions,
    net,
  };
}

export function buildRunTotals(payslips: Payslip[]) {
  return {
    totalGross: payslips.reduce((s, p) => s + p.gross, 0),
    totalNet: payslips.reduce((s, p) => s + p.net, 0),
    totalTax: payslips.reduce((s, p) => s + p.pph21, 0),
    totalBpjs: payslips.reduce((s, p) => s + p.bpjsEmployee, 0),
  };
}

/** Disbursement batch lines (BCA format, mirrors payroleg.json). */
export function buildDisbursement(run: PayrollRun): DisbursementLine[] {
  const d = new Date(run.payDate);
  const ddmmyy = `${String(d.getDate()).padStart(2, "0")}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getFullYear()).slice(2)}`;
  const monLabel = `${MONTHS[run.periodMonth - 1]} ${String(run.periodYear).slice(2)}`.toUpperCase();
  return run.payslips.map((p, i) => ({
    seq: i + 1,
    transactionId: `${ddmmyy}-${String(i + 1).padStart(2, "0")}`,
    transferType: "BCA",
    creditedAccount: p.bankAccount,
    receiverName: p.employeeName,
    amount: p.net,
    nip: p.nip,
    remark: p.nip === "-" ? "FREELANCE ODAMA" : `GAJI ${monLabel}`,
  }));
}

/** Build CSV string (header order == payroleg.json). */
export function disbursementCSV(lines: DisbursementLine[]): string {
  const header = ["No", "Transaction ID", "Transfer Type", "Credited Account", "Receiver Name", "Amount", "NIP", "Remark"];
  const rows = lines.map((l) => [l.seq, l.transactionId, l.transferType, l.creditedAccount, `"${l.receiverName}"`, l.amount, l.nip, `"${l.remark}"`].join(","));
  return [header.join(","), ...rows].join("\n");
}
