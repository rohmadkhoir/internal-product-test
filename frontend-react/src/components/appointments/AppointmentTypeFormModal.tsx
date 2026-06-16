import { useEffect, useState } from "react";
import { Modal, Input, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useAppointmentsStore } from "@/stores/appointmentsDataStore";
import { LOCATION_LABEL } from "@/lib/appointments";
import type { AppointmentType, LocationType } from "@/types/appointments";

const field = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const LOCS: LocationType[] = ["in_person", "video", "phone"];
const empty = { name: "", durationMin: 30, locationType: "video" as LocationType, priceUSD: 0 };

export function AppointmentTypeFormModal({
  open,
  onClose,
  type,
}: {
  open: boolean;
  onClose: () => void;
  type?: AppointmentType;
}) {
  const { addType, updateType } = useAppointmentsStore();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setForm(type ? { name: type.name, durationMin: type.durationMin, locationType: type.locationType, priceUSD: type.priceUSD } : empty);
    setError(null);
  }, [type, open]);

  const set = (p: Partial<typeof form>) => setForm((f) => ({ ...f, ...p }));

  const submit = () => {
    if (form.name.trim().length < 2 || form.durationMin <= 0) { setError("Nama & durasi wajib."); return; }
    if (type) updateType(type.id, form);
    else addType({ ...form, staffIds: [] });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={type ? "Edit tipe" : "Tipe appointment baru"}>
      <div className="space-y-3">
        <div className="space-y-1.5"><label className="text-sm font-medium">Nama layanan</label><Input value={form.name} onChange={(e) => set({ name: e.target.value })} placeholder="Discovery Call…" /></div>
        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-1.5"><label className="text-sm font-medium">Durasi (m)</label><Input type="number" min={0} value={form.durationMin || ""} onChange={(e) => set({ durationMin: Number(e.target.value) })} /></div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Lokasi</label>
            <select className={cn(field)} value={form.locationType} onChange={(e) => set({ locationType: e.target.value as LocationType })}>
              {LOCS.map((l) => <option key={l} value={l}>{LOCATION_LABEL[l]}</option>)}
            </select>
          </div>
          <div className="space-y-1.5"><label className="text-sm font-medium">Harga (USD)</label><Input type="number" min={0} value={form.priceUSD || ""} onChange={(e) => set({ priceUSD: Number(e.target.value) })} /></div>
        </div>
        <p className="text-xs text-muted-foreground">Harga &gt; 0 = appointment berbayar (invoice + payment link saat confirm = 🔌 backend).</p>
        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>{type ? "Simpan" : "Tambah"}</Button>
        </div>
      </div>
    </Modal>
  );
}
