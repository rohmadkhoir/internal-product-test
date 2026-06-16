import { useEffect, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { Modal, Input, Button, ConfirmDialog } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useContentStore } from "@/stores/contentDataStore";
import { useMembersStore } from "@/stores/membersDataStore";
import {
  CONTENT_STATUSES, CONTENT_STATUS_LABEL,
  CONTENT_CATEGORIES, CONTENT_CATEGORY_LABEL,
  CONTENT_TYPES, CONTENT_TYPE_LABEL,
} from "@/lib/content";
import type { ContentItem, ContentStatus, ContentCategory, ContentTypeTag } from "@/types/content";

const field = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const today = () => new Date().toISOString().slice(0, 10);
const empty = {
  title: "", assigneeId: "", publishDate: today(), status: "todo" as ContentStatus,
  category: "shot_team" as ContentCategory, contentType: "social" as ContentTypeTag, channel: "", brief: "", references: "",
};

export function ContentItemFormModal({
  open,
  onClose,
  item,
  presetStatus,
}: {
  open: boolean;
  onClose: () => void;
  item?: ContentItem;
  presetStatus?: ContentStatus;
}) {
  const { addItem, updateItem, deleteItem, review } = useContentStore();
  const members = useMembersStore((s) => s.members);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);
  const [confirmDel, setConfirmDel] = useState(false);

  useEffect(() => {
    setForm(item
      ? { title: item.title, assigneeId: item.assigneeId, publishDate: item.publishDate, status: item.status, category: item.category, contentType: item.contentType, channel: item.channel ?? "", brief: item.brief ?? "", references: item.references ?? "" }
      : { ...empty, assigneeId: members[0]?.id ?? "", status: presetStatus ?? "todo" });
    setError(null);
  }, [item, open, members, presetStatus]);

  const set = (p: Partial<typeof form>) => setForm((f) => ({ ...f, ...p }));

  const submit = () => {
    if (form.title.trim().length < 2 || !form.assigneeId) { setError("Judul & assignee wajib."); return; }
    const payload = { ...form, title: form.title.trim(), channel: form.channel.trim() || undefined, brief: form.brief.trim() || undefined, references: form.references.trim() || undefined };
    if (item) updateItem(item.id, payload);
    else addItem(payload);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={item ? "Edit content item" : "Content item baru"}>
      <div className="space-y-3">
        <div className="space-y-1.5"><label className="text-sm font-medium">Judul</label><Input value={form.title} onChange={(e) => set({ title: e.target.value })} /></div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Assignee">
            <select className={cn(field)} value={form.assigneeId} onChange={(e) => set({ assigneeId: e.target.value })}>
              {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
          </Field>
          <Field label="Tanggal publish"><Input type="date" value={form.publishDate} onChange={(e) => set({ publishDate: e.target.value })} /></Field>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Field label="Status">
            <select className={cn(field)} value={form.status} onChange={(e) => set({ status: e.target.value as ContentStatus })}>
              {CONTENT_STATUSES.map((s) => <option key={s} value={s}>{CONTENT_STATUS_LABEL[s]}</option>)}
            </select>
          </Field>
          <Field label="Kategori">
            <select className={cn(field)} value={form.category} onChange={(e) => set({ category: e.target.value as ContentCategory })}>
              {CONTENT_CATEGORIES.map((c) => <option key={c} value={c}>{CONTENT_CATEGORY_LABEL[c]}</option>)}
            </select>
          </Field>
          <Field label="Tipe">
            <select className={cn(field)} value={form.contentType} onChange={(e) => set({ contentType: e.target.value as ContentTypeTag })}>
              {CONTENT_TYPES.map((t) => <option key={t} value={t}>{CONTENT_TYPE_LABEL[t]}</option>)}
            </select>
          </Field>
        </div>
        <Field label="Channel publish"><Input value={form.channel} onChange={(e) => set({ channel: e.target.value })} placeholder="Instagram, Dribbble, LinkedIn…" /></Field>
        <Field label="Brief"><Input value={form.brief} onChange={(e) => set({ brief: e.target.value })} /></Field>
        <Field label="References (URL)"><Input value={form.references} onChange={(e) => set({ references: e.target.value })} placeholder="https://…" /></Field>

        {item && item.status === "review" && (
          <div className="flex items-center gap-2 rounded-md border border-border bg-muted/40 p-2">
            <span className="text-xs font-medium">Approval gate:</span>
            <Button size="sm" onClick={() => { review(item.id, "approved"); onClose(); }}><Check className="h-3.5 w-3.5" /> Approve</Button>
            <Button size="sm" variant="outline" onClick={() => { review(item.id, "revision"); onClose(); }}><RotateCcw className="h-3.5 w-3.5" /> Request revision</Button>
          </div>
        )}
        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex items-center justify-between gap-2 pt-2">
          <div>{item && <Button variant="danger" onClick={() => setConfirmDel(true)}>Hapus</Button>}</div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>Batal</Button>
            <Button onClick={submit}>{item ? "Simpan" : "Tambah"}</Button>
          </div>
        </div>
      </div>
      {item && <ConfirmDialog open={confirmDel} onClose={() => setConfirmDel(false)} onConfirm={() => { deleteItem(item.id); setConfirmDel(false); onClose(); }} title="Hapus content?" message={`"${item.title}" akan dihapus.`} />}
    </Modal>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><label className="text-sm font-medium">{label}</label>{children}</div>;
}
