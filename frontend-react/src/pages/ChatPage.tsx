import { useMemo, useRef, useState, useEffect } from "react";
import { Hash, Lock, Send, Link2, Bot, Smile } from "lucide-react";
import { Card, Avatar, Badge, Button, Input } from "@/components/ui";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { cn } from "@/lib/cn";
import { useChatStore } from "@/stores/chatDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import { memberById } from "@/fixtures/odama";
import type { Channel } from "@/types/chat";

const QUICK_EMOJI = ["👍", "🎉", "🔥", "✅"];

export function ChatPage() {
  const me = useWorkspaceStore((s) => s.member);
  const { channels, messages, sendMessage, toggleReaction } = useChatStore();
  const [activeId, setActiveId] = useState(channels[0]?.id ?? "");
  const [draft, setDraft] = useState("");
  const feedRef = useRef<HTMLDivElement>(null);

  const visible = channels.filter((c) => !c.archived && c.memberIds.includes(me.id));
  const active = channels.find((c) => c.id === activeId) ?? visible[0];
  const feed = useMemo(
    () => messages.filter((m) => m.channelId === active?.id).sort((a, b) => a.createdAt.localeCompare(b.createdAt)),
    [messages, active?.id],
  );

  useEffect(() => {
    feedRef.current?.scrollTo({ top: feedRef.current.scrollHeight });
  }, [feed.length, active?.id]);

  if (!canView(me.role, "chat")) return <NoAccessNotice />;

  const channelList = visible.filter((c) => c.type !== "dm");
  const dmList = visible.filter((c) => c.type === "dm");

  const dmName = (c: Channel) => {
    const other = c.memberIds.find((id) => id !== me.id);
    return memberById(other ?? "")?.name ?? c.name;
  };

  const send = () => {
    if (!draft.trim() || !active) return;
    sendMessage(active.id, me.id, draft.trim());
    setDraft("");
  };

  return (
    <div className="flex h-[calc(100vh-7rem)] gap-4">
      {/* Sidebar */}
      <Card className="hidden w-60 shrink-0 overflow-y-auto p-2 tablet:block">
        <p className="px-2 py-1 text-xs font-semibold uppercase text-muted-foreground">Channels</p>
        {channelList.map((c) => (
          <ChannelRow key={c.id} active={c.id === active?.id} onClick={() => setActiveId(c.id)}
            icon={c.type === "private" ? <Lock className="h-3.5 w-3.5" /> : <Hash className="h-3.5 w-3.5" />} label={c.name} linked={!!c.linkedRecordType && c.linkedRecordType !== "none"} />
        ))}
        <p className="mt-3 px-2 py-1 text-xs font-semibold uppercase text-muted-foreground">Direct Messages</p>
        {dmList.map((c) => (
          <ChannelRow key={c.id} active={c.id === active?.id} onClick={() => setActiveId(c.id)}
            icon={<Avatar name={dmName(c)} size="sm" className="!h-4 !w-4 text-[8px]" />} label={dmName(c)} />
        ))}
      </Card>

      {/* Feed */}
      <Card className="flex min-w-0 flex-1 flex-col">
        {active && (
          <>
            <div className="flex items-center justify-between gap-2 border-b border-border p-3">
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 font-semibold">
                  {active.type === "private" ? <Lock className="h-4 w-4" /> : active.type === "dm" ? null : <Hash className="h-4 w-4" />}
                  {active.type === "dm" ? dmName(active) : active.name}
                </p>
                {active.topic && <p className="truncate text-xs text-muted-foreground">{active.topic}</p>}
              </div>
              {active.linkedRecordLabel && (
                <Badge variant="primary" className="shrink-0"><Link2 className="h-3 w-3" /> {active.linkedRecordLabel}</Badge>
              )}
            </div>

            <div ref={feedRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {feed.length === 0 && <p className="text-center text-sm text-muted-foreground">Belum ada pesan. Sapa duluan 👋</p>}
              {feed.map((m) => {
                const isBot = m.senderId === "bot";
                const sender = isBot ? null : memberById(m.senderId);
                return (
                  <div key={m.id} className="flex gap-2.5">
                    {isBot ? <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-primary/10 text-primary"><Bot className="h-4 w-4" /></span> : <Avatar name={sender?.name ?? "?"} size="sm" />}
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 text-sm">
                        <span className="font-medium">{isBot ? "Altab Bot" : sender?.name}</span>
                        {m.kind === "standup" && <Badge variant="neutral" className="text-[10px]">standup → check-in</Badge>}
                        {m.kind === "system" && <Badge variant="primary" className="text-[10px]">event</Badge>}
                        <span className="text-xs text-muted-foreground">{new Date(m.createdAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}</span>
                      </p>
                      <p className={cn("text-sm", m.kind === "system" && "text-muted-foreground")}>{m.body}</p>
                      <div className="mt-1 flex items-center gap-1">
                        {Object.entries(m.reactions ?? {}).map(([emoji, ids]) => (
                          <button key={emoji} onClick={() => toggleReaction(m.id, emoji, me.id)} className={cn("rounded-full border px-1.5 py-0.5 text-xs", ids.includes(me.id) ? "border-primary bg-primary/10" : "border-border")}>
                            {emoji} {ids.length}
                          </button>
                        ))}
                        <div className="group relative">
                          <button className="rounded p-0.5 text-muted-foreground opacity-0 hover:bg-muted group-hover:opacity-100" aria-label="React"><Smile className="h-3.5 w-3.5" /></button>
                          <div className="absolute z-10 hidden gap-0.5 rounded-md border border-border bg-popover p-1 shadow-md group-hover:flex">
                            {QUICK_EMOJI.map((e) => <button key={e} onClick={() => toggleReaction(m.id, e, me.id)} className="rounded px-1 hover:bg-muted">{e}</button>)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-2 border-t border-border p-3">
              <Input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                placeholder={`Message ${active.type === "dm" ? dmName(active) : "#" + active.name}`}
              />
              <Button onClick={send} disabled={!draft.trim()}><Send className="h-4 w-4" /></Button>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}

function ChannelRow({ active, onClick, icon, label, linked }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string; linked?: boolean }) {
  return (
    <button onClick={onClick} className={cn("flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm", active ? "bg-muted font-medium" : "text-muted-foreground hover:bg-muted/60")}>
      <span className="shrink-0">{icon}</span>
      <span className="truncate">{label}</span>
      {linked && <Link2 className="ml-auto h-3 w-3 shrink-0 text-primary" />}
    </button>
  );
}
