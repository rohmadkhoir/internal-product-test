import { useState } from "react";
import { Plus, Clock, ListChecks, Pencil, Trash2, Search, Tags } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader";
import { ProductFormModal } from "@/components/crm/ProductFormModal";
import { CategoryManagerModal } from "@/components/crm/CategoryManagerModal";
import {
  Button,
  Badge,
  Card,
  Input,
  Tabs,
  DataTable,
  EmptyState,
  ConfirmDialog,
  type TabItem,
  type Column,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { useProducts } from "@/hooks/useCrm";
import { useCrmStore } from "@/stores/crmDataStore";
import { useProductCategoryStore } from "@/stores/productCategoryStore";
import { formatCurrency } from "@/lib/format";
import { productCategory, productMargin } from "@/lib/products";
import type { Product } from "@/types";

const VIEWS: TabItem[] = [
  { value: "kanban", label: "Kanban" },
  { value: "list", label: "List" },
];

export function ProductsPage() {
  const { data: products } = useProducts();
  const deleteProduct = useCrmStore((s) => s.deleteProduct);
  const categories = useProductCategoryStore((s) => s.categories);
  const navigate = useNavigate();
  const [view, setView] = useState("kanban");
  const [formFor, setFormFor] = useState<"new" | null>(null);
  const [delFor, setDelFor] = useState<Product | null>(null);
  const [catMgr, setCatMgr] = useState(false);

  const catLabel = (id: string) => categories.find((c) => c.id === id)?.label ?? id;

  return (
    <>
      <PageHeader
        title="Products & Services"
        description="Katalog yang memberi makan quote/order — tiap jasa bisa punya project template."
        actions={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setCatMgr(true)}><Tags className="h-4 w-4" /> Kelola kategori</Button>
            <Button onClick={() => setFormFor("new")}><Plus className="h-4 w-4" /> New product</Button>
          </div>
        }
      />

      <Tabs items={VIEWS} value={view} onChange={setView} className="mb-4" />

      {view === "kanban" ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {categories.map((cat) => {
            const col = products.filter((p) => productCategory(p) === cat.id);
            return (
              <div key={cat.id} className="w-72 shrink-0">
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-sm font-medium">{cat.label}</span>
                  <span className="text-xs text-muted-foreground">{col.length}</span>
                </div>
                <div className="min-h-24 space-y-2 rounded-lg bg-muted/40 p-2">
                  {col.length === 0 && <p className="px-2 py-6 text-center text-xs text-muted-foreground">—</p>}
                  {col.map((p) => (
                    <ProductCard key={p.id} product={p} onOpen={() => navigate(`/products/${p.id}`)} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <ListView products={products} catLabel={catLabel} onOpen={(id) => navigate(`/products/${id}`)} onDelete={setDelFor} />
      )}

      <ProductFormModal open={formFor !== null} onClose={() => setFormFor(null)} />
      <CategoryManagerModal open={catMgr} onClose={() => setCatMgr(false)} />
      <ConfirmDialog
        open={!!delFor}
        onClose={() => setDelFor(null)}
        onConfirm={() => { if (delFor) deleteProduct(delFor.id); setDelFor(null); }}
        title="Hapus product?"
        message={delFor ? `"${delFor.name}" akan dihapus.` : ""}
      />
    </>
  );
}

function ProductCard({ product, onOpen }: { product: Product; onOpen: () => void }) {
  const tasks = product.template?.length ?? 0;
  return (
    <Card className="cursor-pointer space-y-2 p-3 transition-shadow hover:shadow-md" onClick={onOpen}>
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium leading-snug">{product.name}</p>
        <Badge variant={product.type === "service" ? "primary" : "neutral"} className="text-[10px]">{product.type}</Badge>
      </div>
      <p className="text-sm font-semibold">{formatCurrency(product.price)}</p>
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><ListChecks className="h-3 w-3" /> {tasks} task</span>
        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {product.uom}</span>
      </div>
    </Card>
  );
}

function ListView({
  products,
  catLabel,
  onOpen,
  onDelete,
}: {
  products: Product[];
  catLabel: (id: string) => string;
  onOpen: (id: string) => void;
  onDelete: (p: Product) => void;
}) {
  const columns: Column<Product>[] = [
    {
      key: "name", header: "Product / Service", sortable: true, sortValue: (p) => p.name,
      render: (p) => (
        <div>
          <p className="font-medium">{p.name}</p>
          <p className="text-xs text-muted-foreground">{p.sku}</p>
        </div>
      ),
    },
    { key: "category", header: "Category", sortable: true, sortValue: (p) => catLabel(productCategory(p)), render: (p) => catLabel(productCategory(p)) },
    { key: "type", header: "Type", render: (p) => <Badge variant={p.type === "service" ? "primary" : "neutral"}>{p.type}</Badge> },
    { key: "price", header: "Price", sortable: true, sortValue: (p) => p.price, render: (p) => formatCurrency(p.price) },
    { key: "margin", header: "Margin", sortable: true, sortValue: (p) => productMargin(p), render: (p) => `${productMargin(p)}%` },
    { key: "tasks", header: "Template", render: (p) => `${p.template?.length ?? 0} task` },
    {
      key: "actions", header: "", className: "text-right",
      render: (p) => (
        <div className="flex justify-end gap-1" onClick={(e) => e.stopPropagation()}>
          <Button size="icon" variant="ghost" onClick={() => onOpen(p.id)} aria-label="Buka"><Pencil className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" onClick={() => onDelete(p)} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
        </div>
      ),
    },
  ];
  return <FilterableTable products={products} columns={columns} catLabel={catLabel} onOpen={onOpen} />;
}

const fieldCls = "h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function FilterableTable({
  products,
  columns,
  catLabel,
  onOpen,
}: {
  products: Product[];
  columns: Column<Product>[];
  catLabel: (id: string) => string;
  onOpen: (id: string) => void;
}) {
  const categories = useProductCategoryStore((s) => s.categories);
  const [q, setQ] = useState("");
  const [type, setType] = useState("all");
  const [cat, setCat] = useState("all");

  const term = q.trim().toLowerCase();
  const rows = products.filter((p) => {
    if (type !== "all" && p.type !== type) return false;
    if (cat !== "all" && productCategory(p) !== cat) return false;
    if (!term) return true;
    return p.name.toLowerCase().includes(term) || (p.sku ?? "").toLowerCase().includes(term);
  });

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative min-w-48 flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama / SKU…" className="pl-8" />
        </div>
        <select className={cn(fieldCls)} value={type} onChange={(e) => setType(e.target.value)} aria-label="Filter tipe">
          <option value="all">Semua tipe</option>
          <option value="service">Service</option>
          <option value="good">Good</option>
        </select>
        <select className={cn(fieldCls)} value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Filter kategori">
          <option value="all">Semua kategori</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(p) => p.id}
        onRowClick={(p) => onOpen(p.id)}
        empty={<EmptyState title="Belum ada product" description="Ubah filter atau tambah product." />}
        pageSize={12}
        selectable
        csvFilename="products"
        csvColumns={[
          { header: "Name", value: (p) => p.name },
          { header: "SKU", value: (p) => p.sku ?? "" },
          { header: "Category", value: (p) => catLabel(productCategory(p)) },
          { header: "Type", value: (p) => p.type },
          { header: "Price", value: (p) => p.price },
          { header: "Margin", value: (p) => `${productMargin(p)}%` },
        ]}
      />
    </>
  );
}
