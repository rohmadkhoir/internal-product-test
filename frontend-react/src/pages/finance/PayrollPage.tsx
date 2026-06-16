import { useState } from "react";
import { Plus, Pencil, Trash2, Download, FileText, Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { EmployeeFormModal } from "@/components/payroll/EmployeeFormModal";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Card,
  CardContent,
  Button,
  Badge,
  Input,
  Modal,
  Tabs,
  DataTable,
  EmptyState,
  ConfirmDialog,
  type TabItem,
  type Column,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { usePayrollStore } from "@/stores/payrollDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import { MONTHS, buildDisbursement, disbursementCSV } from "@/lib/payroll";
import { formatMoney } from "@/lib/currency";
import { formatDate } from "@/lib/format";
import type { Employee, PayrollRun } from "@/types/payroll";

const field = "h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const VIEWS: TabItem[] = [
  { value: "overview", label: "Payroll & Karyawan" },
  { value: "activity", label: "Activity" },
];
const RUN_STATUSES = ["draft", "approved", "paid"] as const;
const idr = (n: number) => formatMoney(n, "IDR");

export function PayrollPage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const { employees, runs, createRun, deleteRun, deleteEmployee } = usePayrollStore();
  const [view, setView] = useState("overview");
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [openRun, setOpenRun] = useState<PayrollRun | null>(null);
  const [empFor, setEmpFor] = useState<Employee | "new" | null>(null);
  const [delEmp, setDelEmp] = useState<Employee | null>(null);
  const [delRun, setDelRun] = useState<PayrollRun | null>(null);

  if (!canView(role, "payroll")) return <NoAccessNotice message="Payroll untuk Finance, HR & Founder." />;

  // Always read the freshest run object (status changes) when a run modal is open.
  const liveRun = openRun ? runs.find((r) => r.id === openRun.id) ?? null : null;

  const empColumns: Column<Employee>[] = [
    {
      key: "name", header: "Karyawan", sortable: true, sortValue: (e) => e.fullName,
      render: (e) => <div><p className="font-medium">{e.fullName}</p><p className="text-xs text-muted-foreground">{e.position} · {e.department}</p></div>,
    },
    { key: "nip", header: "NIP", render: (e) => e.employeeNumber },
    { key: "type", header: "Tipe", render: (e) => <Badge variant={e.employmentType === "freelance" ? "warning" : "neutral"}>{e.employmentType}</Badge> },
    { key: "bank", header: "Rekening", render: (e) => <span className="text-muted-foreground">{e.bankName} {e.bankAccount}</span> },
    { key: "salary", header: "Gaji pokok", className: "text-right", sortable: true, sortValue: (e) => e.baseSalaryIDR, render: (e) => idr(e.baseSalaryIDR) },
    {
      key: "actions", header: "", className: "text-right",
      render: (e) => (
        <div className="flex justify-end gap-1" onClick={(ev) => ev.stopPropagation()}>
          <Button size="icon" variant="ghost" onClick={() => setEmpFor(e)} aria-label="Edit"><Pencil className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" onClick={() => setDelEmp(e)} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Payroll"
        description="Gaji bulanan Indonesia. Rate PPh21/BPJS = placeholder ⚠︎ verify (rate table = 🔌 backend)."
        actions={view === "overview" ? <Button onClick={() => setEmpFor("new")}><Plus className="h-4 w-4" /> Karyawan</Button> : undefined}
      />

      <Tabs items={VIEWS} value={view} onChange={setView} className="mb-4" />

      {view === "overview" ? (
        <>
          <Card className="mb-4">
            <CardContent className="flex flex-wrap items-end gap-3 p-4">
              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground">Bulan</label>
                <select className={cn(field)} value={month} onChange={(e) => setMonth(Number(e.target.value))}>
                  {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground">Tahun</label>
                <select className={cn(field)} value={year} onChange={(e) => setYear(Number(e.target.value))}>
                  {[year - 1, year, year + 1].map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
              <Button onClick={() => { const id = createRun(month, year); const r = usePayrollStore.getState().runs.find((x) => x.id === id); if (r) setOpenRun(r); }}>
                <Plus className="h-4 w-4" /> Buat & hitung run
              </Button>
              <p className="ml-auto self-center text-xs text-muted-foreground">{employees.length} karyawan · {runs.length} run tercatat</p>
            </CardContent>
          </Card>

          <h2 className="mb-2 text-sm font-medium text-muted-foreground">Karyawan</h2>
          <DataTable
            columns={empColumns}
            rows={employees}
            getRowId={(e) => e.id}
            empty={<EmptyState title="Belum ada karyawan" />}
            pageSize={12}
            selectable
            csvFilename="karyawan"
            csvColumns={[
              { header: "Karyawan", value: (e) => e.fullName },
              { header: "Posisi", value: (e) => e.position },
              { header: "Departemen", value: (e) => e.department },
              { header: "NIP", value: (e) => e.employeeNumber },
              { header: "Tipe", value: (e) => e.employmentType },
              { header: "Bank", value: (e) => `${e.bankName} ${e.bankAccount}` },
              { header: "Gaji pokok", value: (e) => e.baseSalaryIDR },
            ]}
          />
        </>
      ) : (
        <PayrollActivity runs={runs} onOpen={setOpenRun} onDelete={setDelRun} />
      )}

      <RunDetailModal run={liveRun} onClose={() => setOpenRun(null)} />
      <EmployeeFormModal open={empFor !== null} onClose={() => setEmpFor(null)} employee={empFor && empFor !== "new" ? empFor : undefined} />
      <ConfirmDialog open={!!delEmp} onClose={() => setDelEmp(null)} onConfirm={() => { if (delEmp) deleteEmployee(delEmp.id); setDelEmp(null); }} title="Hapus karyawan?" message={delEmp ? `"${delEmp.fullName}" akan dihapus.` : ""} />
      <ConfirmDialog open={!!delRun} onClose={() => setDelRun(null)} onConfirm={() => { if (delRun) deleteRun(delRun.id); setDelRun(null); }} title="Hapus run?" message={delRun ? `Run ${MONTHS[delRun.periodMonth - 1]} ${delRun.periodYear} akan dihapus.` : ""} />
    </>
  );
}

function PayrollActivity({ runs, onOpen, onDelete }: { runs: PayrollRun[]; onOpen: (r: PayrollRun) => void; onDelete: (r: PayrollRun) => void }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [month, setMonth] = useState(0); // 0 = semua bulan
  const [year, setYear] = useState(0); // 0 = semua tahun

  const years = Array.from(new Set(runs.map((r) => r.periodYear))).sort((a, b) => b - a);
  const term = q.trim().toLowerCase();
  const rows = runs.filter((r) => {
    if (status !== "all" && r.status !== status) return false;
    if (month && r.periodMonth !== month) return false;
    if (year && r.periodYear !== year) return false;
    if (!term) return true;
    return `${MONTHS[r.periodMonth - 1]} ${r.periodYear}`.toLowerCase().includes(term);
  });

  const columns: Column<PayrollRun>[] = [
    { key: "period", header: "Periode", sortable: true, sortValue: (r) => r.periodYear * 100 + r.periodMonth, render: (r) => <span className="font-medium">{MONTHS[r.periodMonth - 1]} {r.periodYear}</span> },
    { key: "pay", header: "Pay date", sortable: true, sortValue: (r) => r.payDate, render: (r) => formatDate(r.payDate) },
    { key: "emp", header: "Karyawan", sortable: true, sortValue: (r) => r.payslips.length, render: (r) => `${r.payslips.length}` },
    { key: "gross", header: "Gross", className: "text-right", sortable: true, sortValue: (r) => r.totalGross, render: (r) => idr(r.totalGross) },
    { key: "net", header: "Net", className: "text-right", sortable: true, sortValue: (r) => r.totalNet, render: (r) => <span className="font-medium">{idr(r.totalNet)}</span> },
    { key: "status", header: "Status", sortable: true, sortValue: (r) => r.status, render: (r) => <StatusBadge status={r.status} /> },
    {
      key: "actions", header: "", className: "text-right",
      render: (r) => (
        <div className="flex justify-end gap-1" onClick={(e) => e.stopPropagation()}>
          <Button size="sm" variant="outline" onClick={() => onOpen(r)}>Buka</Button>
          <Button size="icon" variant="ghost" onClick={() => onDelete(r)} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative min-w-44 flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari periode…" className="pl-8" />
        </div>
        <select className={cn(field)} value={month} onChange={(e) => setMonth(Number(e.target.value))} aria-label="Filter bulan">
          <option value={0}>Semua bulan</option>
          {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
        </select>
        <select className={cn(field)} value={year} onChange={(e) => setYear(Number(e.target.value))} aria-label="Filter tahun">
          <option value={0}>Semua tahun</option>
          {years.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
        <select className={cn(field)} value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter status">
          <option value="all">Semua status</option>
          {RUN_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(r) => r.id}
        onRowClick={onOpen}
        empty={<EmptyState title="Belum ada payroll run" description="Buat run di tab Payroll & Karyawan, atau ubah filter." />}
        pageSize={12}
        selectable
        csvFilename="payroll-activity"
        csvColumns={[
          { header: "Periode", value: (r) => `${MONTHS[r.periodMonth - 1]} ${r.periodYear}` },
          { header: "Pay date", value: (r) => formatDate(r.payDate) },
          { header: "Karyawan", value: (r) => r.payslips.length },
          { header: "Gross", value: (r) => r.totalGross },
          { header: "Net", value: (r) => r.totalNet },
          { header: "Status", value: (r) => r.status },
        ]}
      />
    </>
  );
}

function RunDetailModal({ run, onClose }: { run: PayrollRun | null; onClose: () => void }) {
  const setRunStatus = usePayrollStore((s) => s.setRunStatus);
  if (!run) return null;

  const lines = buildDisbursement(run);
  const exportCSV = () => {
    const csv = disbursementCSV(lines);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `disbursement-${MONTHS[run.periodMonth - 1]}-${run.periodYear}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Modal open={!!run} onClose={onClose} title={`Payroll ${MONTHS[run.periodMonth - 1]} ${run.periodYear}`} description={`Pay date ${formatDate(run.payDate)}`}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={run.status} />
          {run.status === "draft" && <Button size="sm" onClick={() => setRunStatus(run.id, "approved")}>Approve run</Button>}
          {run.status === "approved" && <Button size="sm" onClick={() => setRunStatus(run.id, "paid")}>Tandai paid</Button>}
          <Button size="sm" variant="outline" onClick={exportCSV}><Download className="h-3.5 w-3.5" /> Export disbursement (CSV)</Button>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm tablet:grid-cols-4">
          <Stat label="Gross" value={idr(run.totalGross)} />
          <Stat label="BPJS" value={idr(run.totalBpjs)} />
          <Stat label="PPh21" value={idr(run.totalTax)} />
          <Stat label="Net" value={idr(run.totalNet)} strong />
        </div>

        <div>
          <p className="mb-1 text-sm font-medium">Payslips</p>
          <div className="overflow-x-auto rounded-md border border-border">
            <table className="w-full text-xs">
              <thead><tr className="border-b border-border text-left text-muted-foreground">
                <th className="p-2">Karyawan</th><th className="p-2 text-right">Gross</th><th className="p-2 text-right">BPJS</th><th className="p-2 text-right">PPh21</th><th className="p-2 text-right">Net</th>
              </tr></thead>
              <tbody>
                {run.payslips.map((p) => (
                  <tr key={p.employeeId} className="border-b border-border/50 last:border-0">
                    <td className="p-2">{p.employeeName}</td>
                    <td className="p-2 text-right">{idr(p.gross)}</td>
                    <td className="p-2 text-right text-muted-foreground">{idr(p.bpjsEmployee)}</td>
                    <td className="p-2 text-right text-muted-foreground">{idr(p.pph21)}</td>
                    <td className="p-2 text-right font-medium">{idr(p.net)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <p className="mb-1 flex items-center gap-1.5 text-sm font-medium"><FileText className="h-3.5 w-3.5" /> Disbursement batch (format BCA · payroleg.json)</p>
          <div className="overflow-x-auto rounded-md border border-border">
            <table className="w-full text-xs">
              <thead><tr className="border-b border-border text-left text-muted-foreground">
                <th className="p-2">No</th><th className="p-2">Transaction ID</th><th className="p-2">Account</th><th className="p-2">Receiver</th><th className="p-2 text-right">Amount</th><th className="p-2">NIP</th><th className="p-2">Remark</th>
              </tr></thead>
              <tbody>
                {lines.map((l) => (
                  <tr key={l.seq} className="border-b border-border/50 last:border-0">
                    <td className="p-2">{l.seq}</td><td className="p-2">{l.transactionId}</td><td className="p-2">{l.creditedAccount}</td>
                    <td className="p-2">{l.receiverName}</td><td className="p-2 text-right">{idr(l.amount)}</td><td className="p-2">{l.nip}</td>
                    <td className="p-2"><Badge variant={l.nip === "-" ? "warning" : "neutral"} className="text-[10px]">{l.remark}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">🔌 Journal push (Xero/QBO), payslip PDF, e-filing, dan rate table statutori = backend.</p>
      </div>
    </Modal>
  );
}

function Stat({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="rounded-md border border-border p-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={cn("tabular-nums", strong && "font-semibold")}>{value}</p>
    </div>
  );
}
