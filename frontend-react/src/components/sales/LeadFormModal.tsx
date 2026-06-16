import { useEffect, useState } from "react";
import { Modal, Input, Button, ConfirmDialog } from "@/components/ui";
import { useLeadsStore } from "@/stores/leadsDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { CHANNEL_LABEL } from "@/lib/leads";
import type { Lead, LeadChannel } from "@/types/leads";

const CHANNELS: LeadChannel[] = ["dribbble", "web", "linkedin", "instagram", "referral"];
const fieldClass =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const empty = {
  company: "", contactName: "", channel: "dribbble" as LeadChannel,
  service: "UI/UX", budgetUSD: 0, theme: "",
};

export function LeadFormModal({
  open,
  onClose,
  lead,
}: {
  open: boolean;
  onClose: () => void;
  lead?: Lead;
}) {
  const addLead = useLeadsStore((s) => s.addLead);
  const updateLead = useLeadsStore((s) => s.updateLead);
  const deleteLead = useLeadsStore((s) => s.deleteLead);
  const me = useWorkspaceStore((s) => s.member);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);
  const [confirmDel, setConfirmDel] = useState(false);

  useEffect(() => {
    setForm(lead
      ? { company: lead.company, contactName: lead.contactName, channel: lead.channel, service: lead.service, budgetUSD: lead.budgetUSD, theme: lead.theme }
      : empty);
    setError(null);
  }, [lead, open]);

  const set = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }));

  const submit = () => {
    if (form.company.trim().length < 2 || form.budgetUSD <= 0) {
      setError("Isi nama perusahaan dan estimasi budget (>0).");
      return;
    }
    if (lead) updateLead(lead.id, form);
    else addLead({ ...form, ownerId: me.id });
    setError(null);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={lead ? "Edit lead" : "Lead baru"}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Perusahaan">
            <Input value={form.company} onChange={(e) => set({ company: e.target.value })} placeholder="Nama perusahaan" />
          </Field>
          <Field label="Kontak">
            <Input value={form.contactName} onChange={(e) => set({ contactName: e.target.value })} placeholder="Nama kontak" />
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Channel">
            <select className={fieldClass} value={form.channel} onChange={(e) => set({ channel: e.target.value as LeadChannel })}>
              {CHANNELS.map((c) => (
                <option key={c} value={c}>{CHANNEL_LABEL[c]}</option>
              ))}
            </select>
          </Field>
          <Field label="Service">
            <Input value={form.service} onChange={(e) => set({ service: e.target.value })} placeholder="UI/UX, Branding…" />
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Budget (USD)">
            <Input type="number" min={0} value={form.budgetUSD || ""} onChange={(e) => set({ budgetUSD: Number(e.target.value) })} />
          </Field>
          <Field label="Theme">
            <Input value={form.theme} onChange={(e) => set({ theme: e.target.value })} placeholder="Healthtech, SaaS…" />
          </Field>
        </div>
        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex items-center justify-between gap-2 pt-2">
          <div>
            {lead && (
              <Button variant="danger" onClick={() => setConfirmDel(true)}>Hapus</Button>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>Batal</Button>
            <Button onClick={submit}>{lead ? "Simpan" : "Simpan lead"}</Button>
          </div>
        </div>
      </div>

      {lead && (
        <ConfirmDialog
          open={confirmDel}
          onClose={() => setConfirmDel(false)}
          onConfirm={() => { deleteLead(lead.id); setConfirmDel(false); onClose(); }}
          title="Hapus lead?"
          message={`"${lead.company}" akan dihapus.`}
        />
      )}
    </Modal>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium">{label}</label>
      {children}
    </div>
  );
}
