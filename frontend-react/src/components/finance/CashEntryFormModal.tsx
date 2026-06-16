import { useEffect, useState } from "react";
import { Modal, Input, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useCashbookStore } from "@/stores/cashbookDataStore";
import { CASH_ACCOUNTS, accountCurrency } from "@/lib/cashbook";
import type { CashEntry, CashAccountId, CashDirection } from "@/types/finance";

const field = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const empty = {
  date: new Date().toISOString().slice(0, 10),
  description: "",
  account: "bca_pt" as CashAccountId,
  direction: "in" as CashDirection,
  amount: 0,
  category: "",
};

export function CashEntryFormModal({
  open,
  onClose,
  entry,
}: {
  open: boolean;
  onClose: () => void;
  entry?: CashEntry;
}) {
  const addEntry = useCashbookStore((s) => s.addEntry);
  const updateEntry = useCashbookStore((s) => s.updateEntry);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setForm(entry
      ? { date: entry.date, description: entry.description, account: entry.account, direction: entry.direction, amount: entry.amount, category: entry.category ?? "" }
      : empty);
    setError(null);
  }, [entry, open]);

  const set = (p: Partial<typeof form>) => setForm((f) => ({ ...f, ...p }));

  const submit = () => {
    if (form.description.trim().length < 2 || form.amount <= 0) { setError("Keterangan & nominal (>0) wajib."); return; }
    const payload = { ...form, description: form.description.trim(), category: form.category.trim() || undefined };
    if (entry) updateEntry(entry.id, payload);
    else addEntry(payload);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={entry ? "Edit transaksi" : "Transaksi baru"}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Tanggal"><Input type="date" value={form.date} onChange={(e) => set({ date: e.target.value })} /></Field>
          <Field label="Akun">
            <select className={cn(field)} value={form.account} onChange={(e) => set({ account: e.target.value as CashAccountId })}>
              {CASH_ACCOUNTS.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
            </select>
          </Field>
        </div>
        <Field label="Keterangan"><Input value={form.description} onChange={(e) => set({ description: e.target.value })} placeholder="Mis. Invoice klien / payroll…" /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Tipe">
            <select className={cn(field)} value={form.direction} onChange={(e) => set({ direction: e.target.value as CashDirection })}>
              <option value="in">Pemasukan</option>
              <option value="out">Pengeluaran</option>
            </select>
          </Field>
          <Field label={`Nominal (${accountCurrency(form.account)})`}>
            <Input type="number" min={0} value={form.amount || ""} onChange={(e) => set({ amount: Number(e.target.value) })} />
          </Field>
        </div>
        <Field label="Kategori (opsional)"><Input value={form.category} onChange={(e) => set({ category: e.target.value })} placeholder="Payroll, Software, Operasional…" /></Field>
        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>{entry ? "Simpan" : "Tambah"}</Button>
        </div>
      </div>
    </Modal>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><label className="text-sm font-medium">{label}</label>{children}</div>;
}
