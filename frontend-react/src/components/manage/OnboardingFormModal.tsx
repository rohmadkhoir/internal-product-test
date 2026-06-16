import { useEffect, useState } from "react";
import { Plus, X } from "lucide-react";
import { Modal, Input, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useOnboardingStore } from "@/stores/onboardingDataStore";
import { useMembers } from "@/hooks/useOdama";
import type { OnboardingJourney, OnboardingPhase } from "@/types/onboarding";

const field = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const PHASES: { id: OnboardingPhase; label: string }[] = [
  { id: "day1", label: "Day 1" },
  { id: "week1", label: "Week 1" },
  { id: "month1", label: "Month 1" },
  { id: "day90", label: "Day 90" },
];

export function OnboardingFormModal({ open, onClose, journey }: { open: boolean; onClose: () => void; journey?: OnboardingJourney }) {
  const addJourney = useOnboardingStore((s) => s.addJourney);
  const updateJourney = useOnboardingStore((s) => s.updateJourney);
  const { data: members } = useMembers();
  const [form, setForm] = useState({ employeeId: "", role: "", startDate: new Date().toISOString().slice(0, 10) });
  const [extraTasks, setExtraTasks] = useState<{ label: string; phase: OnboardingPhase }[]>([]);
  const [taskLabel, setTaskLabel] = useState("");
  const [taskPhase, setTaskPhase] = useState<OnboardingPhase>("day1");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setForm(journey
      ? { employeeId: journey.employeeId, role: journey.role, startDate: journey.startDate }
      : { employeeId: "", role: "", startDate: new Date().toISOString().slice(0, 10) });
    setExtraTasks([]);
    setTaskLabel("");
    setError(null);
  }, [open, journey]);

  const set = (p: Partial<typeof form>) => setForm((f) => ({ ...f, ...p }));
  const addExtra = () => {
    if (taskLabel.trim().length < 2) return;
    setExtraTasks((t) => [...t, { label: taskLabel.trim(), phase: taskPhase }]);
    setTaskLabel("");
  };

  const submit = () => {
    if (!form.employeeId || form.role.trim().length < 2 || !form.startDate) { setError("Lengkapi karyawan, role, dan tanggal."); return; }
    if (journey) updateJourney(journey.id, { role: form.role.trim(), startDate: form.startDate });
    else addJourney({ ...form, extraTasks });
    setError(null);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={journey ? "Edit onboarding" : "Tambah hire"} description={journey ? "Ubah role / tanggal. Task dikelola di kartu." : "Journey Day1–90 dibuat otomatis + task tambahan opsional."}>
      <div className="space-y-3">
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Karyawan</label>
          <select className={cn(field)} value={form.employeeId} onChange={(e) => set({ employeeId: e.target.value })} disabled={!!journey}>
            <option value="">— pilih —</option>
            {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        <div className="space-y-1.5"><label className="text-sm font-medium">Role / posisi</label><Input value={form.role} onChange={(e) => set({ role: e.target.value })} placeholder="UI/UX Designer…" /></div>
        <div className="space-y-1.5"><label className="text-sm font-medium">Tanggal mulai</label><Input type="date" value={form.startDate} onChange={(e) => set({ startDate: e.target.value })} /></div>

        {!journey && (
          <div className="space-y-2 rounded-md border border-border p-3">
            <p className="text-sm font-medium">Task tambahan <span className="font-normal text-muted-foreground">(opsional, di luar checklist standar)</span></p>
            {extraTasks.length > 0 && (
              <div className="space-y-1">
                {extraTasks.map((t, i) => (
                  <div key={i} className="flex items-center justify-between gap-2 rounded border border-border px-2 py-1 text-xs">
                    <span>{t.label} <span className="text-muted-foreground">· {PHASES.find((p) => p.id === t.phase)?.label}</span></span>
                    <button onClick={() => setExtraTasks((arr) => arr.filter((_, idx) => idx !== i))} aria-label="Hapus task" className="text-muted-foreground hover:text-danger"><X className="h-3.5 w-3.5" /></button>
                  </div>
                ))}
              </div>
            )}
            <div className="flex gap-2">
              <Input value={taskLabel} onChange={(e) => setTaskLabel(e.target.value)} placeholder="Nama task…" onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addExtra(); } }} />
              <select className={cn(field, "w-28")} value={taskPhase} onChange={(e) => setTaskPhase(e.target.value as OnboardingPhase)}>
                {PHASES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
              </select>
              <Button variant="outline" onClick={addExtra}><Plus className="h-4 w-4" /></Button>
            </div>
          </div>
        )}

        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>{journey ? "Simpan" : "Tambah"}</Button>
        </div>
      </div>
    </Modal>
  );
}
