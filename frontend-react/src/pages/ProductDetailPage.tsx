import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Pencil, Plus, Trash2, Rocket, ListChecks } from "lucide-react";
import { ProductFormModal } from "@/components/crm/ProductFormModal";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Badge,
  Input,
  Modal,
  EmptyState,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { useProducts } from "@/hooks/useCrm";
import { useCrmStore } from "@/stores/crmDataStore";
import { useOdamaStore } from "@/stores/odamaDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { useProductCategoryStore } from "@/stores/productCategoryStore";
import { formatCurrency } from "@/lib/format";
import { productCategory, productMargin } from "@/lib/products";
import type { TemplateTask } from "@/types";
import type { WorkProjectType } from "@/types/odama";

const field = "h-8 rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const PRIORITIES = ["low", "medium", "high"] as const;

const uid = () => `tt_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
const sizeFromPrice = (price: number): WorkProjectType =>
  price >= 10000 ? "big_monthly" : price >= 6000 ? "mid" : "low";

export function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: products } = useProducts();
  const updateProduct = useCrmStore((s) => s.updateProduct);
  const spawn = useOdamaStore((s) => s.spawnProjectFromTemplate);
  const me = useWorkspaceStore((s) => s.member);
  const categories = useProductCategoryStore((s) => s.categories);

  const [edit, setEdit] = useState(false);
  const [spawned, setSpawned] = useState<string | null>(null);

  const product = products.find((p) => p.id === id);
  if (!product) return <EmptyState title="Product tidak ditemukan" />;

  const template = product.template ?? [];
  const setTemplate = (next: TemplateTask[]) => updateProduct(product.id, { template: next });
  const addRow = () => setTemplate([...template, { id: uid(), title: "", priority: "medium" }]);
  const editRow = (rid: string, patch: Partial<TemplateTask>) =>
    setTemplate(template.map((t) => (t.id === rid ? { ...t, ...patch } : t)));
  const removeRow = (rid: string) => setTemplate(template.filter((t) => t.id !== rid));

  const createProject = () => {
    const valid = template.filter((t) => t.title.trim().length > 0);
    if (valid.length === 0) return;
    const pid = spawn({
      name: product.name,
      description: `Dibuat dari produk ${product.sku} (template)`,
      type: sizeFromPrice(product.price),
      ownerId: me.id,
      memberIds: [me.id],
      tasks: valid.map((t) => ({ title: t.title.trim(), estimateHours: t.estimateHours, priority: t.priority })),
    });
    setSpawned(pid);
  };

  return (
    <>
      <Button variant="ghost" size="sm" className="mb-2" onClick={() => navigate("/products")}>
        <ArrowLeft className="h-4 w-4" /> Products
      </Button>

      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold">{product.name}</h1>
          <p className="text-sm text-muted-foreground">
            {product.sku} · {categories.find((c) => c.id === productCategory(product))?.label ?? productCategory(product)} · <Badge variant={product.type === "service" ? "primary" : "neutral"}>{product.type}</Badge>
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setEdit(true)}><Pencil className="h-4 w-4" /> Edit</Button>
      </div>

      <div className="grid grid-cols-1 gap-6 desktop:grid-cols-3">
        {/* General info */}
        <Card className="desktop:col-span-1">
          <CardHeader><CardTitle>General Information</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-3 text-sm">
            <Info label="Sales Price" value={formatCurrency(product.price)} />
            <Info label="Cost" value={formatCurrency(product.cost)} />
            <Info label="Margin" value={`${productMargin(product)}%`} />
            <Info label="Tax" value={`${product.tax}%`} />
            <Info label="Unit" value={product.uom} />
            <Info label="Inventory" value={product.trackInventory ? "Tracked" : "—"} />
          </CardContent>
        </Card>

        {/* Project Template */}
        <Card className="desktop:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2"><ListChecks className="h-4 w-4" /> Project Template ({template.length})</CardTitle>
            <Button size="sm" disabled={template.filter((t) => t.title.trim()).length === 0} onClick={createProject}>
              <Rocket className="h-4 w-4" /> Create project from template
            </Button>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-xs text-muted-foreground">
              Task standar yang otomatis dibuat saat produk ini terjual. (Wiring auto-spawn dari Order = Fase 3; sekarang bisa dibuat manual.)
            </p>
            {template.length === 0 && <p className="py-4 text-center text-sm text-muted-foreground">Belum ada task. Tambahkan langkah kerja standar.</p>}
            {template.map((t, i) => (
              <div key={t.id} className="flex items-center gap-2">
                <span className="w-5 text-xs text-muted-foreground">{i + 1}.</span>
                <Input value={t.title} onChange={(e) => editRow(t.id, { title: e.target.value })} placeholder="Langkah kerja… (mis. Buat mockup)" className="flex-1" />
                <input
                  type="number" min={0} value={t.estimateHours ?? ""} placeholder="jam"
                  onChange={(e) => editRow(t.id, { estimateHours: e.target.value ? Number(e.target.value) : undefined })}
                  className={cn(field, "w-16")} aria-label="Estimasi jam"
                />
                <select value={t.priority ?? "medium"} onChange={(e) => editRow(t.id, { priority: e.target.value as TemplateTask["priority"] })} className={cn(field, "w-24")} aria-label="Prioritas">
                  {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
                <Button size="icon" variant="ghost" onClick={() => removeRow(t.id)} aria-label="Hapus task"><Trash2 className="h-4 w-4" /></Button>
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={addRow}><Plus className="h-4 w-4" /> Tambah task</Button>
          </CardContent>
        </Card>
      </div>

      <ProductFormModal open={edit} onClose={() => setEdit(false)} product={product} />

      <Modal open={!!spawned} onClose={() => setSpawned(null)} title="Project dibuat 🚀">
        <p className="text-sm">Project baru dibuat dari template <span className="font-medium">{product.name}</span> beserta task-nya.</p>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="outline" onClick={() => setSpawned(null)}>Tutup</Button>
          <Button onClick={() => spawned && navigate(`/workspace/projects/${spawned}`)}>Buka project</Button>
        </div>
      </Modal>
    </>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
