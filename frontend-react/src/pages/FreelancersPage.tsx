import { useState } from "react";
import { CircleCheck, CircleX, Plus, Pencil, Trash2, Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { FreelancerFormModal } from "@/components/manage/FreelancerFormModal";
import { Avatar, Badge, Button, Input, DataTable, EmptyState, ConfirmDialog, type Column } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useFreelancerStore } from "@/stores/freelancerDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView, canEdit } from "@/lib/permissions";
import { formatCurrency } from "@/lib/format";
import type { Freelancer } from "@/types/freelancers";

const field = "h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function FreelancersPage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const freelancers = useFreelancerStore((s) => s.freelancers);
  const deleteFreelancer = useFreelancerStore((s) => s.deleteFreelancer);
  const [query, setQuery] = useState("");
  const [avail, setAvail] = useState("all");
  const [formFor, setFormFor] = useState<Freelancer | "new" | null>(null);
  const [delFor, setDelFor] = useState<Freelancer | null>(null);

  if (!canView(role, "freelancers")) return <NoAccessNotice message="Direktori freelancer hanya untuk manajer & HR." />;
  const editable = canEdit(role, "freelancers");

  const q = query.toLowerCase();
  const results = freelancers.filter((f) => {
    if (avail === "available" && !f.available) return false;
    if (avail === "busy" && f.available) return false;
    if (!q) return true;
    return f.name.toLowerCase().includes(q) || f.skills.some((s) => s.toLowerCase().includes(q));
  });

  const columns: Column<Freelancer>[] = [
    {
      key: "name", header: "Freelancer", sortable: true, sortValue: (f) => f.name,
      render: (f) => <span className="flex items-center gap-2"><Avatar name={f.name} size="sm" /> <span className="font-medium">{f.name}</span></span>,
    },
    { key: "skills", header: "Skills", render: (f) => <div className="flex flex-wrap gap-1">{f.skills.slice(0, 4).map((s) => <Badge key={s} variant="primary" className="text-[10px]">{s}</Badge>)}</div> },
    { key: "rate", header: "Rate/jam", sortable: true, sortValue: (f) => f.rateUSD, render: (f) => formatCurrency(f.rateUSD) },
    { key: "projects", header: "Project", sortable: true, sortValue: (f) => f.projectsDone, render: (f) => `${f.projectsDone}` },
    { key: "nda", header: "NDA", render: (f) => f.ndaSigned ? <span className="flex items-center gap-1 text-success"><CircleCheck className="h-3.5 w-3.5" /> Signed</span> : <span className="flex items-center gap-1 text-danger"><CircleX className="h-3.5 w-3.5" /> Pending</span> },
    { key: "avail", header: "Status", sortable: true, sortValue: (f) => (f.available ? 0 : 1), render: (f) => f.available ? <Badge variant="success">Available</Badge> : <Badge variant="neutral">Busy</Badge> },
    ...(editable ? [{
      key: "actions", header: "", className: "text-right",
      render: (f: Freelancer) => (
        <div className="flex justify-end gap-1" onClick={(e) => e.stopPropagation()}>
          <Button size="icon" variant="ghost" onClick={() => setFormFor(f)} aria-label="Edit"><Pencil className="h-4 w-4" /></Button>
          <Button size="icon" variant="ghost" onClick={() => setDelFor(f)} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
        </div>
      ),
    }] : []),
  ];

  return (
    <>
      <PageHeader
        title="Freelancers"
        description="Direktori freelancer untuk freelance hiring (PRD3 §7.5)."
        actions={editable ? <Button onClick={() => setFormFor("new")}><Plus className="h-4 w-4" /> Freelancer baru</Button> : undefined}
      />

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative min-w-48 flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Cari nama / skill…" value={query} onChange={(e) => setQuery(e.target.value)} className="pl-8" />
        </div>
        <select className={cn(field)} value={avail} onChange={(e) => setAvail(e.target.value)} aria-label="Filter ketersediaan">
          <option value="all">Semua status</option>
          <option value="available">Available</option>
          <option value="busy">Busy</option>
        </select>
      </div>

      <DataTable
        columns={columns}
        rows={results}
        getRowId={(f) => f.id}
        empty={<EmptyState title="Tidak ada freelancer" description="Ubah filter atau tambah freelancer." />}
        pageSize={12}
        selectable
        csvFilename="freelancers"
        csvColumns={[
          { header: "Nama", value: (f) => f.name },
          { header: "Skills", value: (f) => f.skills.join("; ") },
          { header: "Rate/jam (USD)", value: (f) => f.rateUSD },
          { header: "Project", value: (f) => f.projectsDone },
          { header: "NDA", value: (f) => (f.ndaSigned ? "signed" : "pending") },
          { header: "Status", value: (f) => (f.available ? "available" : "busy") },
        ]}
      />

      <FreelancerFormModal open={formFor !== null} onClose={() => setFormFor(null)} freelancer={formFor && formFor !== "new" ? formFor : undefined} />
      <ConfirmDialog
        open={!!delFor}
        onClose={() => setDelFor(null)}
        onConfirm={() => { if (delFor) deleteFreelancer(delFor.id); setDelFor(null); }}
        title="Hapus freelancer?"
        message={delFor ? `"${delFor.name}" akan dihapus.` : ""}
      />
    </>
  );
}
