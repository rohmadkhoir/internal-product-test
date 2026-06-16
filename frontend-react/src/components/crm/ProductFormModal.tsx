import { useEffect, useState } from "react";
import { Modal, Input, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useCrmStore } from "@/stores/crmDataStore";
import { useProductCategoryStore } from "@/stores/productCategoryStore";
import type { Product, ProductCategory } from "@/types";

const field = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const empty = { name: "", sku: "", type: "service" as Product["type"], price: 0, cost: 0, tax: 11, uom: "unit", trackInventory: false, category: "services" as ProductCategory };

export function ProductFormModal({
  open,
  onClose,
  product,
}: {
  open: boolean;
  onClose: () => void;
  product?: Product;
}) {
  const addProduct = useCrmStore((s) => s.addProduct);
  const updateProduct = useCrmStore((s) => s.updateProduct);
  const categories = useProductCategoryStore((s) => s.categories);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setForm(product
      ? { name: product.name, sku: product.sku, type: product.type, price: product.price, cost: product.cost, tax: product.tax, uom: product.uom, trackInventory: product.trackInventory, category: product.category ?? "services" }
      : empty);
    setError(null);
  }, [product, open]);

  const set = (p: Partial<typeof form>) => setForm((f) => ({ ...f, ...p }));

  const submit = () => {
    if (form.name.trim().length < 2 || form.price <= 0) { setError("Nama & harga wajib."); return; }
    if (product) updateProduct(product.id, form);
    else addProduct(form);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={product ? "Edit product" : "New product"}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Nama"><Input value={form.name} onChange={(e) => set({ name: e.target.value })} /></Field>
          <Field label="SKU"><Input value={form.sku} onChange={(e) => set({ sku: e.target.value })} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Type">
            <select className={cn(field)} value={form.type} onChange={(e) => set({ type: e.target.value as Product["type"] })}>
              <option value="service">service</option>
              <option value="good">good</option>
            </select>
          </Field>
          <Field label="Unit"><Input value={form.uom} onChange={(e) => set({ uom: e.target.value })} /></Field>
        </div>
        <Field label="Category">
          <select className={cn(field)} value={form.category} onChange={(e) => set({ category: e.target.value as ProductCategory })}>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </Field>
        <div className="grid grid-cols-3 gap-3">
          <Field label="Price (USD)"><Input type="number" min={0} value={form.price || ""} onChange={(e) => set({ price: Number(e.target.value) })} /></Field>
          <Field label="Cost (USD)"><Input type="number" min={0} value={form.cost || ""} onChange={(e) => set({ cost: Number(e.target.value) })} /></Field>
          <Field label="Tax %"><Input type="number" min={0} value={form.tax} onChange={(e) => set({ tax: Number(e.target.value) })} /></Field>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.trackInventory} onChange={(e) => set({ trackInventory: e.target.checked })} />
          Track inventory
        </label>
        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>{product ? "Simpan" : "Tambah"}</Button>
        </div>
      </div>
    </Modal>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><label className="text-sm font-medium">{label}</label>{children}</div>;
}
