import { useEffect, useState } from "react";
import { Modal, Input, Button, ConfirmDialog } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useDealsStore } from "@/stores/dealsDataStore";
import { usePipelines } from "@/hooks/useCrm";
import type { Deal } from "@/types";

const field = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function DealEditModal({
  open,
  onClose,
  deal,
}: {
  open: boolean;
  onClose: () => void;
  deal?: Deal;
}) {
  const updateDeal = useDealsStore((s) => s.updateDeal);
  const setDealStage = useDealsStore((s) => s.setDealStage);
  const deleteDeal = useDealsStore((s) => s.deleteDeal);
  const { data: pipelines } = usePipelines();
  const stages = pipelines[0]?.stages ?? [];

  const [form, setForm] = useState({ name: "", amount: 0, probability: 0, closeDate: "", stageId: "" });
  const [confirmDel, setConfirmDel] = useState(false);

  useEffect(() => {
    if (deal) setForm({ name: deal.name, amount: deal.amount, probability: deal.probability, closeDate: deal.closeDate, stageId: deal.stageId });
  }, [deal, open]);

  if (!deal) return null;
  const set = (p: Partial<typeof form>) => setForm((f) => ({ ...f, ...p }));

  const submit = () => {
    if (form.name.trim().length < 2) return;
    // Stage change goes through setDealStage so Closed-Won automation still fires.
    if (form.stageId !== deal.stageId) {
      const st = stages.find((s) => s.id === form.stageId);
      setDealStage(deal.id, form.stageId, st?.probability ?? form.probability);
    }
    updateDeal(deal.id, {
      name: form.name,
      amount: form.amount,
      probability: form.probability,
      closeDate: form.closeDate,
    });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Edit deal">
      <div className="space-y-3">
        <Field label="Nama deal"><Input value={form.name} onChange={(e) => set({ name: e.target.value })} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Amount (USD)"><Input type="number" min={0} value={form.amount || ""} onChange={(e) => set({ amount: Number(e.target.value) })} /></Field>
          <Field label="Probability %"><Input type="number" min={0} max={100} value={form.probability} onChange={(e) => set({ probability: Number(e.target.value) })} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Stage">
            <select className={cn(field)} value={form.stageId} onChange={(e) => set({ stageId: e.target.value })}>
              {stages.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </Field>
          <Field label="Close date"><Input type="date" value={form.closeDate} onChange={(e) => set({ closeDate: e.target.value })} /></Field>
        </div>
        <div className="flex items-center justify-between gap-2 pt-2">
          <Button variant="danger" onClick={() => setConfirmDel(true)}>Hapus</Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>Batal</Button>
            <Button onClick={submit}>Simpan</Button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDel}
        onClose={() => setConfirmDel(false)}
        onConfirm={() => { deleteDeal(deal.id); setConfirmDel(false); onClose(); }}
        title="Hapus deal?"
        message={`"${deal.name}" akan dihapus.`}
      />
    </Modal>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><label className="text-sm font-medium">{label}</label>{children}</div>;
}
