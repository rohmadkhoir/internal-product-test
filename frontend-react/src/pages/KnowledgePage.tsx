import { useMemo, useState } from "react";
import { Search, FileText, Plus, Pencil, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, Input, Badge, Button, Modal, EmptyState, ConfirmDialog } from "@/components/ui";
import { SopFormModal } from "@/components/manage/SopFormModal";
import { cn } from "@/lib/cn";
import { useKnowledgeStore } from "@/stores/knowledgeDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canEdit } from "@/lib/permissions";
import { memberById } from "@/fixtures/odama";
import { formatDate } from "@/lib/format";
import type { SOPCategory, SOPDoc } from "@/types/knowledge";

const CATEGORIES: (SOPCategory | "All")[] = ["All", "Sales", "Delivery", "HR", "Finance", "General"];

export function KnowledgePage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const docs = useKnowledgeStore((s) => s.docs);
  const deleteDoc = useKnowledgeStore((s) => s.deleteDoc);
  const editable = canEdit(role, "knowledge"); // founder & HR
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<SOPCategory | "All">("All");
  const [open, setOpen] = useState<SOPDoc | null>(null);
  const [formFor, setFormFor] = useState<SOPDoc | "new" | null>(null);
  const [delFor, setDelFor] = useState<SOPDoc | null>(null);

  const results = useMemo(() => {
    const q = query.toLowerCase();
    return docs.filter(
      (d) =>
        (cat === "All" || d.category === cat) &&
        (d.title.toLowerCase().includes(q) ||
          d.summary.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q)),
    );
  }, [docs, query, cat]);

  return (
    <>
      <PageHeader
        title="Knowledge / SOP"
        description={`${docs.length} dokumen · acuan proses Altab.`}
        actions={editable ? <Button onClick={() => setFormFor("new")}><Plus className="h-4 w-4" /> SOP baru</Button> : undefined}
      />

      <div className="mb-4 flex flex-col gap-3 tablet:flex-row tablet:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="pl-9" placeholder="Cari SOP…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                cat === c ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <EmptyState title="Tidak ada SOP cocok" description="Coba kata kunci atau kategori lain." />
      ) : (
        <div className="grid grid-cols-1 gap-3 tablet:grid-cols-2 desktop:grid-cols-3">
          {results.map((d) => (
            <Card key={d.id} onClick={() => setOpen(d)} className="cursor-pointer transition-shadow hover:shadow-md">
              <CardContent className="space-y-2 p-4">
                <div className="flex items-start justify-between gap-2">
                  <FileText className="h-5 w-5 shrink-0 text-muted-foreground" />
                  <Badge variant="neutral">{d.category}</Badge>
                </div>
                <p className="font-medium leading-snug">{d.title}</p>
                <p className="line-clamp-2 text-sm text-muted-foreground">{d.summary}</p>
                <p className="text-xs text-muted-foreground">
                  v{d.version} · {d.audience} · {formatDate(d.updatedAt)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.title} description={open ? `${open.category} · v${open.version} · audience: ${open.audience}` : undefined}>
        {open && (
          <div className="space-y-3">
            <p className="whitespace-pre-line text-sm text-muted-foreground">{open.content}</p>
            <div className="flex items-center justify-between border-t border-border pt-3">
              <p className="text-xs text-muted-foreground">
                Owner: {memberById(open.ownerId)?.name ?? "—"} · diperbarui {formatDate(open.updatedAt)}
              </p>
              {editable && (
                <div className="flex gap-1.5">
                  <Button size="sm" variant="outline" onClick={() => { setFormFor(open); setOpen(null); }}><Pencil className="h-3.5 w-3.5" /> Edit</Button>
                  <Button size="sm" variant="ghost" onClick={() => { setDelFor(open); setOpen(null); }}><Trash2 className="h-3.5 w-3.5" /> Hapus</Button>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      <SopFormModal open={formFor !== null} onClose={() => setFormFor(null)} doc={formFor && formFor !== "new" ? formFor : undefined} />
      <ConfirmDialog
        open={!!delFor}
        onClose={() => setDelFor(null)}
        onConfirm={() => { if (delFor) deleteDoc(delFor.id); setDelFor(null); }}
        title="Hapus SOP?"
        message={delFor ? `"${delFor.title}" akan dihapus.` : ""}
      />
    </>
  );
}
