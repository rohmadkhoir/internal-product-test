import { useEffect, useState } from "react";
import { Modal, Input, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { usePayrollStore } from "@/stores/payrollDataStore";
import type { Employee, EmploymentType } from "@/types/payroll";

const field = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const TYPES: EmploymentType[] = ["permanent", "contract", "probation", "intern", "freelance"];
const empty = {
  fullName: "", employeeNumber: "", employmentType: "permanent" as EmploymentType, department: "", position: "",
  baseSalaryIDR: 0, bankName: "BCA", bankAccount: "", npwp: "", ptkpStatus: "TK/0", bpjsKes: "", bpjsTk: "", active: true,
};

export function EmployeeFormModal({
  open,
  onClose,
  employee,
}: {
  open: boolean;
  onClose: () => void;
  employee?: Employee;
}) {
  const { addEmployee, updateEmployee } = usePayrollStore();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setForm(employee
      ? { fullName: employee.fullName, employeeNumber: employee.employeeNumber, employmentType: employee.employmentType, department: employee.department, position: employee.position, baseSalaryIDR: employee.baseSalaryIDR, bankName: employee.bankName, bankAccount: employee.bankAccount, npwp: employee.npwp ?? "", ptkpStatus: employee.ptkpStatus, bpjsKes: employee.bpjsKes ?? "", bpjsTk: employee.bpjsTk ?? "", active: employee.active }
      : empty);
    setError(null);
  }, [employee, open]);

  const set = (p: Partial<typeof form>) => setForm((f) => ({ ...f, ...p }));

  const submit = () => {
    if (form.fullName.trim().length < 2 || form.baseSalaryIDR <= 0 || !form.bankAccount.trim()) { setError("Nama, gaji pokok, dan no. rekening wajib."); return; }
    const payload = { ...form, fullName: form.fullName.trim(), employeeNumber: form.employeeNumber.trim() || "-", npwp: form.npwp.trim() || undefined, bpjsKes: form.bpjsKes.trim() || undefined, bpjsTk: form.bpjsTk.trim() || undefined };
    if (employee) updateEmployee(employee.id, payload);
    else addEmployee(payload);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={employee ? "Edit karyawan" : "Karyawan baru"}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Nama lengkap"><Input value={form.fullName} onChange={(e) => set({ fullName: e.target.value })} /></Field>
          <Field label="NIP (- untuk freelance)"><Input value={form.employeeNumber} onChange={(e) => set({ employeeNumber: e.target.value })} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Tipe">
            <select className={cn(field)} value={form.employmentType} onChange={(e) => set({ employmentType: e.target.value as EmploymentType })}>
              {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="Departemen"><Input value={form.department} onChange={(e) => set({ department: e.target.value })} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Posisi"><Input value={form.position} onChange={(e) => set({ position: e.target.value })} /></Field>
          <Field label="Gaji pokok (IDR)"><Input type="number" min={0} value={form.baseSalaryIDR || ""} onChange={(e) => set({ baseSalaryIDR: Number(e.target.value) })} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Bank"><Input value={form.bankName} onChange={(e) => set({ bankName: e.target.value })} /></Field>
          <Field label="No. rekening"><Input value={form.bankAccount} onChange={(e) => set({ bankAccount: e.target.value })} /></Field>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Field label="NPWP"><Input value={form.npwp} onChange={(e) => set({ npwp: e.target.value })} /></Field>
          <Field label="PTKP"><Input value={form.ptkpStatus} onChange={(e) => set({ ptkpStatus: e.target.value })} placeholder="TK/0, K/1…" /></Field>
          <Field label="Aktif">
            <select className={cn(field)} value={form.active ? "1" : "0"} onChange={(e) => set({ active: e.target.value === "1" })}>
              <option value="1">Aktif</option><option value="0">Nonaktif</option>
            </select>
          </Field>
        </div>
        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>{employee ? "Simpan" : "Tambah"}</Button>
        </div>
      </div>
    </Modal>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><label className="text-sm font-medium">{label}</label>{children}</div>;
}
