import { useEffect, useState } from "react";
import { Modal, Input, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useCrmStore } from "@/stores/crmDataStore";
import { CATEGORY_ORDER, CATEGORY_LABEL } from "@/lib/crm";
import type { Company, ContactCategory } from "@/types";

const field = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const empty = {
  name: "", domain: "", industry: "", size: 0, city: "", website: "",
  category: "customer" as ContactCategory,
};

export function CompanyFormModal({
  open,
  onClose,
  company,
  presetCategory,
}: {
  open: boolean;
  onClose: () => void;
  company?: Company;
  presetCategory?: ContactCategory;
}) {
  const addCompany = useCrmStore((s) => s.addCompany);
  const updateCompany = useCrmStore((s) => s.updateCompany);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setForm(company
      ? { name: company.name, domain: company.domain, industry: company.industry, size: company.size, city: company.city ?? "", website: company.website ?? "", category: company.category ?? "customer" }
      : { ...empty, category: presetCategory ?? "customer" });
    setError(null);
  }, [company, open, presetCategory]);

  const set = (p: Partial<typeof form>) => setForm((f) => ({ ...f, ...p }));

  const submit = () => {
    if (form.name.trim().length < 2) { setError("Nama wajib."); return; }
    if (company) updateCompany(company.id, form);
    else addCompany({ ...form, ownerId: "u_2" });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={company ? "Edit company" : "New company"}>
      <div className="space-y-3">
        <Field label="Nama"><Input value={form.name} onChange={(e) => set({ name: e.target.value })} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Domain"><Input value={form.domain} onChange={(e) => set({ domain: e.target.value })} placeholder="example.com" /></Field>
          <Field label="Industry"><Input value={form.industry} onChange={(e) => set({ industry: e.target.value })} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="City"><Input value={form.city} onChange={(e) => set({ city: e.target.value })} /></Field>
          <Field label="Website"><Input value={form.website} onChange={(e) => set({ website: e.target.value })} placeholder="https://…" /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Employees"><Input type="number" min={0} value={form.size || ""} onChange={(e) => set({ size: Number(e.target.value) })} /></Field>
          <Field label="Category">
            <select className={cn(field)} value={form.category} onChange={(e) => set({ category: e.target.value as ContactCategory })}>
              {CATEGORY_ORDER.map((c) => <option key={c} value={c}>{CATEGORY_LABEL[c]}</option>)}
            </select>
          </Field>
        </div>
        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>{company ? "Simpan" : "Tambah"}</Button>
        </div>
      </div>
    </Modal>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><label className="text-sm font-medium">{label}</label>{children}</div>;
}
