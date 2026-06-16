import { useState } from "react";
import { Pencil, Trash2, Plus, Hash, Lock } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MemberEditModal } from "@/components/settings/MemberEditModal";
import { ChannelFormModal } from "@/components/settings/ChannelFormModal";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Button,
  Input,
  Avatar,
  Badge,
  Tabs,
  DataTable,
  ConfirmDialog,
  type TabItem,
  type Column,
} from "@/components/ui";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { useMembersStore } from "@/stores/membersDataStore";
import { useChatStore } from "@/stores/chatDataStore";
import { canView, ROLE_LABEL } from "@/lib/permissions";
import type { WorkMember } from "@/types/odama";
import type { Channel } from "@/types/chat";

export function SettingsPage() {
  const me = useWorkspaceStore((s) => s.member);
  const updateProfile = useWorkspaceStore((s) => s.updateProfile);
  const members = useMembersStore((s) => s.members);
  const deleteMember = useMembersStore((s) => s.deleteMember);
  const channels = useChatStore((s) => s.channels);
  const deleteChannel = useChatStore((s) => s.deleteChannel);
  const isFounder = canView(me.role, "admin");

  const [tab, setTab] = useState("profile");
  const [avatarUrl, setAvatarUrl] = useState(me.avatarUrl ?? "");
  const [saved, setSaved] = useState(false);
  const [editMember, setEditMember] = useState<WorkMember | "new" | null>(null);
  const [delMember, setDelMember] = useState<WorkMember | null>(null);
  const [channelFor, setChannelFor] = useState<Channel | "new" | null>(null);
  const [delChannel, setDelChannel] = useState<Channel | null>(null);

  const tabs: TabItem[] = [
    { value: "profile", label: "Profil saya" },
    ...(isFounder ? [{ value: "members", label: "Members" }, { value: "channels", label: "Chat channels" }] : []),
  ];

  const saveProfile = () => {
    updateProfile({ avatarUrl: avatarUrl.trim() || undefined });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const columns: Column<WorkMember>[] = [
    {
      key: "name", header: "Member", sortable: true, sortValue: (m) => m.name,
      render: (m) => (
        <div className="flex items-center gap-3">
          <Avatar name={m.name} src={m.avatarUrl} size="sm" />
          <div><p className="font-medium">{m.name}</p><p className="text-xs text-muted-foreground">{m.title}</p></div>
        </div>
      ),
    },
    { key: "email", header: "Email", render: (m) => m.email },
    { key: "role", header: "Role", sortable: true, sortValue: (m) => m.role, render: (m) => <Badge variant="primary">{ROLE_LABEL[m.role]}</Badge> },
    {
      key: "actions", header: "", className: "text-right",
      render: (m) => (
        <div className="flex justify-end gap-1.5">
          <Button size="sm" variant="outline" onClick={() => setEditMember(m)}><Pencil className="h-3.5 w-3.5" /> Edit</Button>
          <Button size="icon" variant="ghost" onClick={() => setDelMember(m)} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader title="Settings" description={isFounder ? "Profil & manajemen member." : "Profil kamu."} />
      <Tabs items={tabs} value={tab} onChange={setTab} className="mb-6" />

      {tab === "profile" && (
        <Card className="max-w-xl">
          <CardHeader>
            <CardTitle>Profil saya</CardTitle>
            <CardDescription>Ganti foto profil. Nama/email/role diatur Founder (Settings → Members).</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar name={me.name} src={avatarUrl || me.avatarUrl} size="lg" />
              <div>
                <p className="font-medium">{me.name}</p>
                <p className="text-sm text-muted-foreground">{me.email}</p>
                <Badge variant="primary" className="mt-1">{ROLE_LABEL[me.role]}</Badge>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">URL foto profil</label>
              <Input value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} placeholder="https://…/foto.jpg" />
              <p className="text-xs text-muted-foreground">Tempel URL gambar. Upload file langsung = 🔌 backend.</p>
            </div>
            <div className="flex items-center gap-3">
              <Button onClick={saveProfile}>Simpan foto</Button>
              {avatarUrl && <Button variant="outline" onClick={() => { setAvatarUrl(""); updateProfile({ avatarUrl: undefined }); }}>Hapus foto</Button>}
              {saved && <span className="text-sm text-success">Tersimpan ✓</span>}
            </div>
          </CardContent>
        </Card>
      )}

      {tab === "members" && isFounder && (
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Members</CardTitle>
              <CardDescription>CRUD member — name, email, role, password (Founder).</CardDescription>
            </div>
            <Button onClick={() => setEditMember("new")}><Plus className="h-4 w-4" /> Member baru</Button>
          </CardHeader>
          <CardContent>
            <DataTable columns={columns} rows={members} getRowId={(m) => m.id} pageSize={12} />
          </CardContent>
        </Card>
      )}

      {tab === "channels" && isFounder && (
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Chat channels</CardTitle>
              <CardDescription>Kelola channel chat (buat/edit/hapus) — Founder.</CardDescription>
            </div>
            <Button onClick={() => setChannelFor("new")}><Plus className="h-4 w-4" /> Channel baru</Button>
          </CardHeader>
          <CardContent className="space-y-2">
            {channels.filter((c) => c.type !== "dm").map((c) => (
              <div key={c.id} className="flex items-center gap-3 rounded-md border border-border px-3 py-2">
                <span className="text-muted-foreground">{c.type === "private" ? <Lock className="h-4 w-4" /> : <Hash className="h-4 w-4" />}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{c.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{c.topic ?? "—"} · {c.memberIds.length} member{c.linkedRecordLabel ? ` · 🔗 ${c.linkedRecordLabel}` : ""}</p>
                </div>
                <Badge variant="neutral">{c.type}</Badge>
                <Button size="icon" variant="ghost" onClick={() => setChannelFor(c)} aria-label="Edit"><Pencil className="h-4 w-4" /></Button>
                <Button size="icon" variant="ghost" onClick={() => setDelChannel(c)} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <MemberEditModal open={editMember !== null} onClose={() => setEditMember(null)} member={editMember && editMember !== "new" ? editMember : undefined} />
      <ConfirmDialog open={!!delMember} onClose={() => setDelMember(null)} onConfirm={() => { if (delMember) deleteMember(delMember.id); setDelMember(null); }} title="Hapus member?" message={delMember ? `"${delMember.name}" akan dihapus dari direktori.` : ""} />
      <ChannelFormModal open={channelFor !== null} onClose={() => setChannelFor(null)} channel={channelFor && channelFor !== "new" ? channelFor : undefined} />
      <ConfirmDialog open={!!delChannel} onClose={() => setDelChannel(null)} onConfirm={() => { if (delChannel) deleteChannel(delChannel.id); setDelChannel(null); }} title="Hapus channel?" message={delChannel ? `Channel #${delChannel.name} & semua pesannya akan dihapus.` : ""} />
    </>
  );
}
