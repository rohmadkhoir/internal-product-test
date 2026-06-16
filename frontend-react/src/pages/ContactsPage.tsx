import { useState } from "react";
import { Plus, Building2, User, Mail, Phone, MapPin, Pencil, Trash2, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/PageHeader";
import { ContactFormModal } from "@/components/crm/ContactFormModal";
import { CompanyFormModal } from "@/components/crm/CompanyFormModal";
import {
  Button,
  Avatar,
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
import { useContacts, useCompanies } from "@/hooks/useCrm";
import { useCrmStore } from "@/stores/crmDataStore";
import {
  toEntities,
  CATEGORY_ORDER,
  CATEGORY_LABEL,
  type CrmEntity,
} from "@/lib/crm";
import type { ContactCategory } from "@/types";

const VIEWS: TabItem[] = [
  { value: "kanban", label: "Kanban" },
  { value: "list", label: "List" },
];

export function ContactsPage() {
  const { data: contacts } = useContacts();
  const { data: companies } = useCompanies();
  const updateCompany = useCrmStore((s) => s.updateCompany);
  const updateContact = useCrmStore((s) => s.updateContact);
  const deleteCompany = useCrmStore((s) => s.deleteCompany);
  const deleteContact = useCrmStore((s) => s.deleteContact);
  const navigate = useNavigate();

  const [view, setView] = useState("kanban");
  const [newMenu, setNewMenu] = useState(false);
  const [companyForm, setCompanyForm] = useState(false);
  const [personForm, setPersonForm] = useState(false);
  const [presetCategory, setPresetCategory] = useState<ContactCategory>("customer");
  const [delFor, setDelFor] = useState<CrmEntity | null>(null);

  const entities = toEntities(companies, contacts);

  const setCategory = (e: CrmEntity, cat: ContactCategory) => {
    if (e.kind === "company") updateCompany(e.id, { category: cat });
    else updateContact(e.id, { category: cat });
  };

  const confirmDelete = () => {
    if (!delFor) return;
    if (delFor.kind === "company") deleteCompany(delFor.id);
    else deleteContact(delFor.id);
    setDelFor(null);
  };

  const openNew = (kind: "company" | "person", cat: ContactCategory = "customer") => {
    setPresetCategory(cat);
    setNewMenu(false);
    if (kind === "company") setCompanyForm(true);
    else setPersonForm(true);
  };

  return (
    <>
      <PageHeader
        title="Contacts"
        description={`${companies.length} perusahaan · ${contacts.length} orang`}
        actions={
          <div className="relative">
            <Button onClick={() => setNewMenu((o) => !o)}>
              <Plus className="h-4 w-4" /> New
            </Button>
            {newMenu && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setNewMenu(false)} />
                <div className="absolute right-0 z-50 mt-2 w-44 rounded-lg border border-border bg-popover p-1 shadow-lg">
                  <button onClick={() => openNew("company")} className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-muted">
                    <Building2 className="h-4 w-4 text-muted-foreground" /> Company
                  </button>
                  <button onClick={() => openNew("person")} className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-muted">
                    <User className="h-4 w-4 text-muted-foreground" /> Person
                  </button>
                </div>
              </>
            )}
          </div>
        }
      />

      <Tabs items={VIEWS} value={view} onChange={setView} className="mb-4" />

      {view === "kanban" ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {CATEGORY_ORDER.map((cat) => {
            const col = entities.filter((e) => e.category === cat);
            return (
              <div key={cat} className="w-72 shrink-0">
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-sm font-medium">{CATEGORY_LABEL[cat]}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{col.length}</span>
                    <button
                      onClick={() => openNew("person", cat)}
                      className="rounded p-0.5 text-muted-foreground hover:bg-muted"
                      aria-label={`Tambah ke ${CATEGORY_LABEL[cat]}`}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="min-h-24 space-y-2 rounded-lg bg-muted/40 p-2">
                  {col.length === 0 && (
                    <p className="px-2 py-6 text-center text-xs text-muted-foreground">—</p>
                  )}
                  {col.map((e) => (
                    <div key={e.id}>
                      <ContactCard entity={e} onOpen={() => navigate(`/contacts/${e.id}`)} />
                      <select
                        aria-label={`Pindahkan ${e.name} ke kategori lain`}
                        value={e.category}
                        onChange={(ev) => setCategory(e, ev.target.value as ContactCategory)}
                        className="mt-1 h-7 w-full rounded-md border border-input bg-background px-2 text-xs text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {CATEGORY_ORDER.map((c) => (
                          <option key={c} value={c}>↦ {CATEGORY_LABEL[c]}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <ListView entities={entities} onOpen={(id) => navigate(`/contacts/${id}`)} onDelete={setDelFor} />
      )}

      <CompanyFormModal open={companyForm} onClose={() => setCompanyForm(false)} presetCategory={presetCategory} />
      <ContactFormModal open={personForm} onClose={() => setPersonForm(false)} presetCategory={presetCategory} />
      <ConfirmDialog
        open={!!delFor}
        onClose={() => setDelFor(null)}
        onConfirm={confirmDelete}
        title={delFor?.kind === "company" ? "Hapus company?" : "Hapus contact?"}
        message={delFor ? `"${delFor.name}" akan dihapus.` : ""}
      />
    </>
  );
}

function ContactCard({ entity, onOpen }: { entity: CrmEntity; onOpen: () => void }) {
  return (
    <Card className="cursor-pointer space-y-1.5 p-3 transition-shadow hover:shadow-md" onClick={onOpen}>
      <div className="flex items-start gap-2">
        {entity.kind === "company" ? (
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
            <Building2 className="h-4 w-4" />
          </span>
        ) : (
          <Avatar name={entity.name} size="sm" />
        )}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium leading-snug">{entity.name}</p>
          {entity.subtitle && <p className="truncate text-xs text-muted-foreground">{entity.subtitle}</p>}
        </div>
        <Badge variant={entity.kind === "company" ? "primary" : "neutral"} className="text-[10px]">
          {entity.kind === "company" ? "Company" : "Person"}
        </Badge>
      </div>
      <div className="space-y-0.5 text-xs text-muted-foreground">
        {entity.email && <p className="flex items-center gap-1.5 truncate"><Mail className="h-3 w-3" /> {entity.email}</p>}
        {entity.phone && <p className="flex items-center gap-1.5"><Phone className="h-3 w-3" /> {entity.phone}</p>}
        {entity.city && <p className="flex items-center gap-1.5"><MapPin className="h-3 w-3" /> {entity.city}</p>}
      </div>
    </Card>
  );
}

function ListView({
  entities,
  onOpen,
  onDelete,
}: {
  entities: CrmEntity[];
  onOpen: (id: string) => void;
  onDelete: (e: CrmEntity) => void;
}) {
  const columns: Column<CrmEntity>[] = [
    {
      key: "name", header: "Name", sortable: true, sortValue: (e) => e.name,
      render: (e) => (
        <div className="flex items-center gap-3">
          {e.kind === "company" ? (
            <span className="grid h-8 w-8 place-items-center rounded-md bg-primary/10 text-primary"><Building2 className="h-4 w-4" /></span>
          ) : (
            <Avatar name={e.name} size="sm" />
          )}
          <div>
            <p className="font-medium">{e.name}</p>
            <p className="text-xs text-muted-foreground">{e.subtitle}</p>
          </div>
        </div>
      ),
    },
    { key: "kind", header: "Type", render: (e) => <Badge variant={e.kind === "company" ? "primary" : "neutral"}>{e.kind === "company" ? "Company" : "Person"}</Badge> },
    { key: "category", header: "Category", sortable: true, sortValue: (e) => e.category, render: (e) => CATEGORY_LABEL[e.category] },
    { key: "email", header: "Email", render: (e) => e.email ?? "—" },
    {
      key: "actions", header: "", className: "text-right",
      render: (e) => (
        <div className="flex justify-end gap-1" onClick={(ev) => ev.stopPropagation()}>
          <Button size="icon" variant="ghost" onClick={() => onOpen(e.id)} aria-label="Buka"><Pencil className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" onClick={() => onDelete(e)} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
        </div>
      ),
    },
  ];
  return <FilterableTable entities={entities} columns={columns} onOpen={onOpen} />;
}

const fieldCls = "h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function FilterableTable({ entities, columns, onOpen }: { entities: CrmEntity[]; columns: Column<CrmEntity>[]; onOpen: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("all");
  const [cat, setCat] = useState("all");

  const term = q.trim().toLowerCase();
  const rows = entities.filter((e) => {
    if (kind !== "all" && e.kind !== kind) return false;
    if (cat !== "all" && e.category !== cat) return false;
    if (!term) return true;
    return e.name.toLowerCase().includes(term) || (e.email ?? "").toLowerCase().includes(term) || (e.subtitle ?? "").toLowerCase().includes(term);
  });

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative min-w-48 flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama / email…" className="pl-8" />
        </div>
        <select className={cn(fieldCls)} value={kind} onChange={(e) => setKind(e.target.value)} aria-label="Filter tipe">
          <option value="all">Semua tipe</option>
          <option value="company">Company</option>
          <option value="person">Person</option>
        </select>
        <select className={cn(fieldCls)} value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Filter kategori">
          <option value="all">Semua kategori</option>
          {CATEGORY_ORDER.map((c) => <option key={c} value={c}>{CATEGORY_LABEL[c]}</option>)}
        </select>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(e) => e.id}
        onRowClick={(e) => onOpen(e.id)}
        empty={<EmptyState title="Belum ada contact" description="Ubah filter atau tambah contact." />}
        pageSize={12}
        selectable
        csvFilename="contacts"
        csvColumns={[
          { header: "Name", value: (e) => e.name },
          { header: "Type", value: (e) => e.kind },
          { header: "Category", value: (e) => CATEGORY_LABEL[e.category] },
          { header: "Email", value: (e) => e.email ?? "" },
          { header: "Detail", value: (e) => e.subtitle ?? "" },
        ]}
      />
    </>
  );
}
