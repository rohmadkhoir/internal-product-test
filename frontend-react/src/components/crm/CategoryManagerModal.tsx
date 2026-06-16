import { useState } from "react";
import { Plus, Pencil, Trash2, Check, X } from "lucide-react";
import { Modal, Input, Button, ConfirmDialog } from "@/components/ui";
import { useProductCategoryStore } from "@/stores/productCategoryStore";
import type { ProductCat } from "@/stores/productCategoryStore";

export function CategoryManagerModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { categories, addCategory, updateCategory, deleteCategory } = useProductCategoryStore();
  const [newLabel, setNewLabel] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [editLabel, setEditLabel] = useState("");
  const [delCat, setDelCat] = useState<ProductCat | null>(null);

  const startEdit = (c: ProductCat) => { setEditId(c.id); setEditLabel(c.label); };
  const saveEdit = () => { if (editId && editLabel.trim()) updateCategory(editId, editLabel); setEditId(null); };
  const add = () => { if (newLabel.trim()) { addCategory(newLabel); setNewLabel(""); } };

  return (
    <Modal open={open} onClose={onClose} title="Kelola kategori produk">
      <div className="space-y-3">
        <div className="space-y-1.5">
          {categories.map((c) => (
            <div key={c.id} className="flex items-center gap-2 rounded-md border border-border px-3 py-2">
              {editId === c.id ? (
                <>
                  <Input value={editLabel} onChange={(e) => setEditLabel(e.target.value)} className="h-8 flex-1" />
                  <Button size="icon" variant="ghost" onClick={saveEdit} aria-label="Simpan"><Check className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" onClick={() => setEditId(null)} aria-label="Batal"><X className="h-4 w-4" /></Button>
                </>
              ) : (
                <>
                  <span className="flex-1 text-sm">{c.label} <span className="text-xs text-muted-foreground">· {c.id}</span></span>
                  <Button size="icon" variant="ghost" onClick={() => startEdit(c)} aria-label="Edit"><Pencil className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" onClick={() => setDelCat(c)} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
                </>
              )}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 border-t border-border pt-3">
          <Input value={newLabel} onChange={(e) => setNewLabel(e.target.value)} placeholder="Kategori baru…" onKeyDown={(e) => { if (e.key === "Enter") add(); }} />
          <Button onClick={add}><Plus className="h-4 w-4" /> Tambah</Button>
        </div>
      </div>
      <ConfirmDialog
        open={!!delCat}
        onClose={() => setDelCat(null)}
        onConfirm={() => { if (delCat) deleteCategory(delCat.id); setDelCat(null); }}
        title="Hapus kategori?"
        message={delCat ? `"${delCat.label}" dihapus. Produk lama tetap menyimpan id-nya.` : ""}
      />
    </Modal>
  );
}
