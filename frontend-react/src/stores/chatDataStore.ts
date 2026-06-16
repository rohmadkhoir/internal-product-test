import { create } from "zustand";
import { persist } from "zustand/middleware";
import { channels as seedChannels, chatMessages as seedMessages } from "@/fixtures/chat";
import type { Channel, ChatMessage } from "@/types/chat";

const uid = (p: string) => `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

export type NewChannel = Omit<Channel, "id">;

interface ChatData {
  channels: Channel[];
  messages: ChatMessage[];
  addChannel: (c: NewChannel) => void;
  updateChannel: (id: string, patch: Partial<Channel>) => void;
  deleteChannel: (id: string) => void;
  sendMessage: (channelId: string, senderId: string, body: string) => void;
  toggleReaction: (messageId: string, emoji: string, memberId: string) => void;
  resetDemo: () => void;
}

export const useChatStore = create<ChatData>()(
  persist(
    (set) => ({
      channels: seedChannels,
      messages: seedMessages,
      addChannel: (c) => set((s) => ({ channels: [...s.channels, { id: uid("ch"), ...c }] })),
      updateChannel: (id, patch) => set((s) => ({ channels: s.channels.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
      deleteChannel: (id) => set((s) => ({ channels: s.channels.filter((x) => x.id !== id), messages: s.messages.filter((m) => m.channelId !== id) })),
      sendMessage: (channelId, senderId, body) =>
        set((s) => ({ messages: [...s.messages, { id: uid("msg"), channelId, senderId, body, kind: "normal", createdAt: new Date().toISOString() }] })),
      toggleReaction: (messageId, emoji, memberId) =>
        set((s) => ({
          messages: s.messages.map((m) => {
            if (m.id !== messageId) return m;
            const reactions = { ...(m.reactions ?? {}) };
            const arr = reactions[emoji] ?? [];
            reactions[emoji] = arr.includes(memberId) ? arr.filter((x) => x !== memberId) : [...arr, memberId];
            if (reactions[emoji].length === 0) delete reactions[emoji];
            return { ...m, reactions };
          }),
        })),
      resetDemo: () => set({ channels: seedChannels, messages: seedMessages }),
    }),
    { name: "altab.chat.data", version: 1 },
  ),
);
