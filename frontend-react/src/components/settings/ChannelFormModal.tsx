import { useEffect, useState } from "react";
import { Modal, Input, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useChatStore } from "@/stores/chatDataStore";
import { useMembersStore } from "@/stores/membersDataStore";
import type { Channel, ChannelType } from "@/types/chat";

const field = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const empty = { name: "", type: "public" as ChannelType, topic: "" };

export function ChannelFormModal({
  open,
  onClose,
  channel,
}: {
  open: boolean;
  onClose: () => void;
  channel?: Channel;
}) {
  const { addChannel, updateChannel } = useChatStore();
  const members = useMembersStore((s) => s.members);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setForm(channel ? { name: channel.name, type: channel.type === "dm" ? "public" : channel.type, topic: channel.topic ?? "" } : empty);
    setError(null);
  }, [channel, open]);

  const set = (p: Partial<typeof form>) => setForm((f) => ({ ...f, ...p }));

  const submit = () => {
    const name = form.name.trim().replace(/\s+/g, "-").toLowerCase();
    if (name.length < 2) { setError("Nama channel wajib."); return; }
    if (channel) {
      updateChannel(channel.id, { name, type: form.type, topic: form.topic.trim() || undefined });
    } else {
      const memberIds = members.filter((m) => m.role !== "client").map((m) => m.id);
      addChannel({ name, type: form.type, topic: form.topic.trim() || undefined, memberIds, linkedRecordType: "none" });
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={channel ? "Edit channel" : "Channel baru"}>
      <div className="space-y-3">
        <div className="space-y-1.5"><label className="text-sm font-medium">Nama channel</label><Input value={form.name} onChange={(e) => set({ name: e.target.value })} placeholder="mis. proyek-helios" /></div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Tipe</label>
          <select className={cn(field)} value={form.type} onChange={(e) => set({ type: e.target.value as ChannelType })}>
            <option value="public">Public (#)</option>
            <option value="private">Private (🔒)</option>
          </select>
        </div>
        <div className="space-y-1.5"><label className="text-sm font-medium">Topic</label><Input value={form.topic} onChange={(e) => set({ topic: e.target.value })} /></div>
        {error && <p className="text-sm text-danger">{error}</p>}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>{channel ? "Simpan" : "Buat channel"}</Button>
        </div>
      </div>
    </Modal>
  );
}
