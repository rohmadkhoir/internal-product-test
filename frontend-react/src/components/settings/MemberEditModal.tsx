import { useEffect, useState } from "react";
import { KeyRound } from "lucide-react";
import { Modal, Input, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useMembersStore } from "@/stores/membersDataStore";
import { ROLE_LABEL } from "@/lib/permissions";
import type { WorkMember, WorkRole } from "@/types/odama";

const field = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const ROLES = Object.keys(ROLE_LABEL) as WorkRole[];
const empty = { name: "", email: "", title: "", role: "designer" as WorkRole, password: "" };

export function MemberEditModal({
  open,
  onClose,
  member,
}: {
  open: boolean;
  onClose: () => void;
  member?: WorkMember; // undefined = add mode
}) {
  const addMember = useMembersStore((s) => s.addMember);
  const updateMember = useMembersStore((s) => s.updateMember);
  const [form, setForm] = useState(empty);
  const [resetMsg, setResetMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setForm(member ? { name: member.name, email: member.email, title: member.title, role: member.role, password: "" } : empty);
    setResetMsg(null);
    setError(null);
  }, [member, open]);

  const set = (p: Partial<typeof form>) => setForm((f) => ({ ...f, ...p }));

  const submit = () => {
    if (form.name.trim().length < 2 || !form.email.trim()) { setError("Nama & email wajib."); return; }
    const payload = { name: form.name.trim(), email: form.email.trim(), title: form.title.trim() || ROLE_LABEL[form.role], role: form.role };
    if (member) updateMember(member.id, payload);
    else addMember(payload); // password = backend; not stored client-side
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={member ? `Edit ${member.name}` : "Member baru"}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5"><label className="text-sm font-medium">Username / Nama</label><Input value={form.name} onChange={(e) => set({ name: e.target.value })} /></div>
          <div className="space-y-1.5"><label className="text-sm font-medium">Title / jabatan</label><Input value={form.title} onChange={(e) => set({ title: e.target.value })} placeholder="opsional" /></div>
        </div>
        <div className="space-y-1.5"><label className="text-sm font-medium">Email</label><Input type="email" value={form.email} onChange={(e) => set({ email: e.target.value })} /></div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Role</label>
          <select className={cn(field)} value={form.role} onChange={(e) => set({ role: e.target.value as WorkRole })}>
            {ROLES.map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
          </select>
        </div>

        <div className="rounded-md border border-border bg-muted/40 p-3">
          <p className="mb-1.5 text-sm font-medium">Password</p>
          <Input type="password" value={form.password} onChange={(e) => set({ password: e.target.value })} placeholder={member ? "(kosongkan = tidak diubah)" : "Set password awal"} />
          {member && (
            <div className="mt-2 flex items-center justify-between gap-2">
              <p className="text-xs text-muted-foreground">🔌 Password & auth = backend (belum aktif).</p>
              <Button size="sm" variant="outline" onClick={() => setResetMsg("Link reset password dikirim (mock).")}><KeyRound className="h-3.5 w-3.5" /> Reset</Button>
            </div>
          )}
          {!member && <p className="mt-1 text-xs text-muted-foreground">🔌 Password disimpan & divalidasi backend.</p>}
          {resetMsg && <p className="mt-1 text-xs text-success">{resetMsg}</p>}
        </div>

        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>{member ? "Simpan" : "Tambah member"}</Button>
        </div>
      </div>
    </Modal>
  );
}
