import { useEffect, useState } from "react";
import { Modal, Input, Button, ConfirmDialog } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useAppointmentsStore } from "@/stores/appointmentsDataStore";
import { useMembersStore } from "@/stores/membersDataStore";
import type { Appointment } from "@/types/appointments";

const field = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const localNow = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

export function AppointmentFormModal({
  open,
  onClose,
  appointment,
}: {
  open: boolean;
  onClose: () => void;
  appointment?: Appointment;
}) {
  const { types, addAppointment, updateAppointment, deleteAppointment } = useAppointmentsStore();
  const members = useMembersStore((s) => s.members);
  const [form, setForm] = useState({ typeId: "", staffId: "", contactName: "", startAt: localNow(), notes: "" });
  const [error, setError] = useState<string | null>(null);
  const [confirmDel, setConfirmDel] = useState(false);

  useEffect(() => {
    setForm(appointment
      ? { typeId: appointment.typeId, staffId: appointment.staffId, contactName: appointment.contactName, startAt: appointment.startAt.slice(0, 16), notes: appointment.notes ?? "" }
      : { typeId: types[0]?.id ?? "", staffId: members[0]?.id ?? "", contactName: "", startAt: localNow(), notes: "" });
    setError(null);
  }, [appointment, open, types, members]);

  const set = (p: Partial<typeof form>) => setForm((f) => ({ ...f, ...p }));

  const submit = () => {
    if (!form.typeId || !form.staffId || form.contactName.trim().length < 2) { setError("Lengkapi tipe, staff, dan nama contact."); return; }
    const payload = { typeId: form.typeId, staffId: form.staffId, contactName: form.contactName.trim(), startAt: new Date(form.startAt).toISOString(), notes: form.notes.trim() || undefined };
    if (appointment) updateAppointment(appointment.id, payload);
    else addAppointment(payload);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={appointment ? "Edit booking" : "Booking baru"}>
      <div className="space-y-3">
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Tipe appointment</label>
          <select className={cn(field)} value={form.typeId} onChange={(e) => set({ typeId: e.target.value })}>
            {types.map((t) => <option key={t.id} value={t.id}>{t.name} ({t.durationMin}m)</option>)}
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Staff</label>
          <select className={cn(field)} value={form.staffId} onChange={(e) => set({ staffId: e.target.value })}>
            {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        <div className="space-y-1.5"><label className="text-sm font-medium">Contact</label><Input value={form.contactName} onChange={(e) => set({ contactName: e.target.value })} placeholder="Nama / perusahaan" /></div>
        <div className="space-y-1.5"><label className="text-sm font-medium">Waktu</label><Input type="datetime-local" value={form.startAt} onChange={(e) => set({ startAt: e.target.value })} /></div>
        <div className="space-y-1.5"><label className="text-sm font-medium">Catatan</label><Input value={form.notes} onChange={(e) => set({ notes: e.target.value })} /></div>
        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex items-center justify-between gap-2 pt-2">
          <div>{appointment && <Button variant="danger" onClick={() => setConfirmDel(true)}>Hapus</Button>}</div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose}>Batal</Button>
            <Button onClick={submit}>{appointment ? "Simpan" : "Book"}</Button>
          </div>
        </div>
      </div>
      {appointment && (
        <ConfirmDialog open={confirmDel} onClose={() => setConfirmDel(false)} onConfirm={() => { deleteAppointment(appointment.id); setConfirmDel(false); onClose(); }} title="Hapus booking?" message={`Booking ${appointment.contactName} akan dihapus.`} />
      )}
    </Modal>
  );
}
