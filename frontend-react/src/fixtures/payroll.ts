import type { Employee } from "@/types/payroll";

/** Seed employees (linked to WorkMembers where applicable) + 1 freelance payee. */
export const employees: Employee[] = [
  { id: "emp_1", memberId: "m_1", employeeNumber: "ODM-001", fullName: "Dimas Prakoso", employmentType: "permanent", department: "Delivery", position: "Lead Project Manager", npwp: "09.123.456.7-001.000", ptkpStatus: "K/1", bpjsKes: "0001234567", bpjsTk: "23A1234567", bankName: "BCA", bankAccount: "5270123456", baseSalaryIDR: 18_000_000, active: true },
  { id: "emp_2", memberId: "m_3", employeeNumber: "ODM-002", fullName: "Bagas Pratama", employmentType: "permanent", department: "Design", position: "UI/UX Designer", ptkpStatus: "TK/0", bankName: "BCA", bankAccount: "5270987654", baseSalaryIDR: 9_500_000, active: true },
  { id: "emp_3", memberId: "m_18", employeeNumber: "ODM-003", fullName: "Cyntia", employmentType: "permanent", department: "HR", position: "HR", ptkpStatus: "K/0", bankName: "BCA", bankAccount: "5271122334", baseSalaryIDR: 11_000_000, active: true },
  { id: "emp_4", memberId: "m_20", employeeNumber: "ODM-004", fullName: "Aqila", employmentType: "contract", department: "Sales", position: "Sales", ptkpStatus: "TK/0", bankName: "BCA", bankAccount: "5273344556", baseSalaryIDR: 7_500_000, active: true },
  { id: "emp_5", memberId: "m_5", employeeNumber: "ODM-005", fullName: "Yoga Permana", employmentType: "probation", department: "Design", position: "Product Designer", ptkpStatus: "TK/0", bankName: "BCA", bankAccount: "5274455667", baseSalaryIDR: 6_500_000, active: true },
  // Freelance payee (no NIP, no tax/BPJS engine) — mirrors payroleg.json mixed batch.
  { id: "emp_6", employeeNumber: "-", fullName: "Galang Pradipta (Freelance)", employmentType: "freelance", department: "—", position: "3D/Motion", ptkpStatus: "-", bankName: "Jenius", bankAccount: "9012345678", baseSalaryIDR: 8_000_000, active: true },
];
