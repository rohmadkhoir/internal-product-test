import { useEffect, useState } from "react";
import { Modal, Input, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useKnowledgeStore } from "@/stores/knowledgeDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import type { SOPDoc, SOPCategory } from "@/types/knowledge";

const CATS: SOPCategory[] = ["Sales", "Delivery", "HR", "Finance", "General"];
const field = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const empty = { title: "", category: "General" as SOPCategory, audience: "All", version: "1.0", summary: "", content: "" };

export function SopFormModal({
  open,
  onClose,
  doc,
}: {
  open: boolean;
  onClose: () => void;
  doc?: SOPDoc;
}) {
  const addDoc = useKnowledgeStore((s) => s.addDoc);
  const updateDoc = useKnowledgeStore((s) => s.updateDoc);
  const me = useWorkspaceStore((s) => s.member);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setForm(doc
      ? { title: doc.title, category: doc.category, audience: doc.audience, version: doc.version, summary: doc.summary, content: doc.content }
      : empty);
    setError(null);
  }, [doc, open]);

  const set = (p: Partial<typeof form>) => setForm((f) => ({ ...f, ...p }));

  const submit = () => {
    if (form.title.trim().length < 3 || form.summary.trim().length < 3) { setError("Judul & ringkasan wajib."); return; }
    if (doc) updateDoc(doc.id, { ...form });
    else addDoc({ ...form, ownerId: me.id });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={doc ? "Edit SOP" : "SOP baru"}>
      <div className="space-y-3">
        <Field label="Judul"><Input value={form.title} onChange={(e) => set({ title: e.target.value })} /></Field>
        <div className="grid grid-cols-3 gap-3">
          <Field label="Kategori">
            <select className={cn(field)} value={form.category} onChange={(e) => set({ category: e.target.value as SOPCategory })}>
              {CATS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Audience"><Input value={form.audience} onChange={(e) => set({ audience: e.target.value })} /></Field>
          <Field label="Versi"><Input value={form.version} onChange={(e) => set({ version: e.target.value })} /></Field>
        </div>
        <Field label="Ringkasan"><Input value={form.summary} onChange={(e) => set({ summary: e.target.value })} /></Field>
        <Field label="Isi">
          <textarea className={cn(field, "h-28 py-2")} value={form.content} onChange={(e) => set({ content: e.target.value })} placeholder="Langkah-langkah SOP…" />
        </Field>
        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>{doc ? "Simpan" : "Tambah"}</Button>
        </div>
      </div>
    </Modal>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><label className="text-sm font-medium">{label}</label>{children}</div>;
}
