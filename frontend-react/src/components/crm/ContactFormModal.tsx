import { useEffect, useState } from "react";
import { Modal, Input, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useCrmStore } from "@/stores/crmDataStore";
import { useCompanies } from "@/hooks/useCrm";
import { CATEGORY_ORDER, CATEGORY_LABEL } from "@/lib/crm";
import type { Contact, ContactCategory, LifecycleStage } from "@/types";

const STAGES: LifecycleStage[] = ["subscriber", "lead", "mql", "sql", "opportunity", "customer"];
const field = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const empty = {
  name: "", email: "", phone: "", title: "", companyId: "", city: "",
  lifecycleStage: "lead" as LifecycleStage, category: "customer" as ContactCategory,
};

export function ContactFormModal({
  open,
  onClose,
  contact,
  presetCategory,
  presetCompanyId,
}: {
  open: boolean;
  onClose: () => void;
  contact?: Contact;
  presetCategory?: ContactCategory;
  presetCompanyId?: string;
}) {
  const addContact = useCrmStore((s) => s.addContact);
  const updateContact = useCrmStore((s) => s.updateContact);
  const { data: companies } = useCompanies();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setForm(contact
      ? { name: contact.name, email: contact.email, phone: contact.phone, title: contact.title, companyId: contact.companyId, city: contact.city ?? "", lifecycleStage: contact.lifecycleStage, category: contact.category ?? "customer" }
      : { ...empty, companyId: presetCompanyId ?? companies[0]?.id ?? "", category: presetCategory ?? "customer" });
    setError(null);
  }, [contact, open, companies, presetCategory, presetCompanyId]);

  const set = (p: Partial<typeof form>) => setForm((f) => ({ ...f, ...p }));

  const submit = () => {
    if (form.name.trim().length < 2 || !form.companyId) {
      setError("Nama & company wajib.");
      return;
    }
    if (contact) updateContact(contact.id, form);
    else addContact({ ...form, ownerId: "u_2" });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={contact ? "Edit contact" : "New contact"}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Nama"><Input value={form.name} onChange={(e) => set({ name: e.target.value })} /></Field>
          <Field label="Title"><Input value={form.title} onChange={(e) => set({ title: e.target.value })} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Email"><Input type="email" value={form.email} onChange={(e) => set({ email: e.target.value })} /></Field>
          <Field label="Phone"><Input value={form.phone} onChange={(e) => set({ phone: e.target.value })} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Company">
            <select className={cn(field)} value={form.companyId} onChange={(e) => set({ companyId: e.target.value })}>
              <option value="">— pilih —</option>
              {companies.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <Field label="City"><Input value={form.city} onChange={(e) => set({ city: e.target.value })} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Category">
            <select className={cn(field)} value={form.category} onChange={(e) => set({ category: e.target.value as ContactCategory })}>
              {CATEGORY_ORDER.map((c) => <option key={c} value={c}>{CATEGORY_LABEL[c]}</option>)}
            </select>
          </Field>
          <Field label="Lifecycle">
            <select className={cn(field)} value={form.lifecycleStage} onChange={(e) => set({ lifecycleStage: e.target.value as LifecycleStage })}>
              {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
        </div>
        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>{contact ? "Simpan" : "Tambah"}</Button>
        </div>
      </div>
    </Modal>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><label className="text-sm font-medium">{label}</label>{children}</div>;
}
