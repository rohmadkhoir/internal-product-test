import { useEffect, useState } from "react";
import { Modal, Input, Button } from "@/components/ui";
import { useFreelancerStore } from "@/stores/freelancerDataStore";
import type { Freelancer } from "@/types/freelancers";

const empty = { name: "", skills: "", rateUSD: 0, projectsDone: 0, available: true, ndaSigned: false };

export function FreelancerFormModal({
  open,
  onClose,
  freelancer,
}: {
  open: boolean;
  onClose: () => void;
  freelancer?: Freelancer;
}) {
  const addFreelancer = useFreelancerStore((s) => s.addFreelancer);
  const updateFreelancer = useFreelancerStore((s) => s.updateFreelancer);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setForm(freelancer
      ? { name: freelancer.name, skills: freelancer.skills.join(", "), rateUSD: freelancer.rateUSD, projectsDone: freelancer.projectsDone, available: freelancer.available, ndaSigned: freelancer.ndaSigned }
      : empty);
    setError(null);
  }, [freelancer, open]);

  const set = (p: Partial<typeof form>) => setForm((f) => ({ ...f, ...p }));

  const submit = () => {
    if (form.name.trim().length < 2 || form.rateUSD <= 0) { setError("Nama & rate wajib."); return; }
    const skills = form.skills.split(",").map((s) => s.trim()).filter(Boolean);
    const payload = { name: form.name.trim(), skills, rateUSD: form.rateUSD, projectsDone: form.projectsDone, available: form.available, ndaSigned: form.ndaSigned };
    if (freelancer) updateFreelancer(freelancer.id, payload);
    else addFreelancer(payload);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={freelancer ? "Edit freelancer" : "Freelancer baru"}>
      <div className="space-y-3">
        <Field label="Nama"><Input value={form.name} onChange={(e) => set({ name: e.target.value })} /></Field>
        <Field label="Skills (pisah koma)"><Input value={form.skills} onChange={(e) => set({ skills: e.target.value })} placeholder="Motion, 3D, Branding" /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Rate (USD/jam)"><Input type="number" min={0} value={form.rateUSD || ""} onChange={(e) => set({ rateUSD: Number(e.target.value) })} /></Field>
          <Field label="Project selesai"><Input type="number" min={0} value={form.projectsDone || ""} onChange={(e) => set({ projectsDone: Number(e.target.value) })} /></Field>
        </div>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.available} onChange={(e) => set({ available: e.target.checked })} /> Available</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.ndaSigned} onChange={(e) => set({ ndaSigned: e.target.checked })} /> NDA signed</label>
        </div>
        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>{freelancer ? "Simpan" : "Tambah"}</Button>
        </div>
      </div>
    </Modal>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><label className="text-sm font-medium">{label}</label>{children}</div>;
}
