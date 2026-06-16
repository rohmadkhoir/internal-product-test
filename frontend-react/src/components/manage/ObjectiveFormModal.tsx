import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Modal, Input, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { usePerformanceStore } from "@/stores/performanceDataStore";
import { useMembers } from "@/hooks/useOdama";

const field = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

type KRRow = { name: string; target: number; current: number; unit: string };
const emptyKR = (): KRRow => ({ name: "", target: 0, current: 0, unit: "%" });

export function ObjectiveFormModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const addObjective = usePerformanceStore((s) => s.addObjective);
  const { data: members } = useMembers();
  const [ownerId, setOwnerId] = useState("");
  const [cycle, setCycle] = useState("Q3 2026");
  const [objective, setObjective] = useState("");
  const [krs, setKrs] = useState<KRRow[]>([emptyKR()]);
  const [error, setError] = useState<string | null>(null);

  const setKR = (i: number, p: Partial<KRRow>) => setKrs((rows) => rows.map((r, idx) => (idx === i ? { ...r, ...p } : r)));

  const submit = () => {
    const validKrs = krs.filter((k) => k.name.trim() && k.target > 0);
    if (!ownerId || objective.trim().length < 3 || validKrs.length === 0) {
      setError("Lengkapi owner, objective, dan minimal 1 key result (target > 0).");
      return;
    }
    addObjective({ ownerId, cycle, objective: objective.trim(), keyResults: validKrs });
    setOwnerId(""); setObjective(""); setKrs([emptyKR()]); setError(null);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="OKR baru">
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Owner</label>
            <select className={cn(field)} value={ownerId} onChange={(e) => setOwnerId(e.target.value)}>
              <option value="">— pilih —</option>
              {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
          </div>
          <div className="space-y-1.5"><label className="text-sm font-medium">Cycle</label><Input value={cycle} onChange={(e) => setCycle(e.target.value)} /></div>
        </div>
        <div className="space-y-1.5"><label className="text-sm font-medium">Objective</label><Input value={objective} onChange={(e) => setObjective(e.target.value)} placeholder="Tingkatkan kualitas delivery…" /></div>

        <div className="space-y-2">
          <p className="text-sm font-medium">Key Results</p>
          {krs.map((kr, i) => (
            <div key={i} className="flex items-center gap-2">
              <Input value={kr.name} onChange={(e) => setKR(i, { name: e.target.value })} placeholder="Key result…" className="flex-1" />
              <input type="number" value={kr.target || ""} onChange={(e) => setKR(i, { target: Number(e.target.value) })} placeholder="target" className={cn(field, "w-20")} aria-label="Target" />
              <Input value={kr.unit} onChange={(e) => setKR(i, { unit: e.target.value })} className="w-16" aria-label="Unit" />
              <Button size="icon" variant="ghost" onClick={() => setKrs((r) => r.filter((_, idx) => idx !== i))} aria-label="Hapus KR"><Trash2 className="h-4 w-4" /></Button>
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={() => setKrs((r) => [...r, emptyKR()])}><Plus className="h-4 w-4" /> Key result</Button>
        </div>

        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>Tambah</Button>
        </div>
      </div>
    </Modal>
  );
}
