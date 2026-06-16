import type { Channel, ChatMessage } from "@/types/chat";

const ALL_STAFF = ["m_15", "m_16", "m_17", "m_1", "m_2", "m_3", "m_18", "m_19", "m_20", "m_21"];

export const channels: Channel[] = [
  { id: "ch_general", name: "general", type: "public", topic: "Pengumuman & obrolan umum", memberIds: ALL_STAFF, linkedRecordType: "none" },
  { id: "ch_standup", name: "daily-standup", type: "public", topic: "Standup harian (= check-in HR)", memberIds: ALL_STAFF, linkedRecordType: "none" },
  { id: "ch_design", name: "design", type: "public", topic: "Tim desain", memberIds: ["m_1", "m_3", "m_21", "m_2"], linkedRecordType: "none" },
  { id: "ch_northwind", name: "deal-northwind", type: "private", topic: "Channel deal Northwind", memberIds: ["m_15", "m_17", "m_20"], linkedRecordType: "deal", linkedRecordLabel: "Northwind — Platform license" },
  { id: "ch_dm_1", name: "Rohmad, Aqila", type: "dm", memberIds: ["m_15", "m_20"] },
];

const ago = (mins: number) => new Date(Date.now() - mins * 60_000).toISOString();

export const chatMessages: ChatMessage[] = [
  { id: "msg_1", channelId: "ch_general", senderId: "m_15", body: "Selamat pagi tim! Fokus minggu ini: closing Northwind & deliver Brewhouse.", kind: "normal", createdAt: ago(180) },
  { id: "msg_2", channelId: "ch_general", senderId: "m_18", body: "Reminder: isi check-in sebelum jam 11 ya 🙏", kind: "normal", createdAt: ago(150), reactions: { "👍": ["m_3", "m_20"] } },
  { id: "msg_3", channelId: "ch_standup", senderId: "m_3", body: "To-do: mockup Brewhouse · Blocker: tunggu brief · Needs: feedback CD · Avail: 8j", kind: "standup", createdAt: ago(120) },
  { id: "msg_4", channelId: "ch_northwind", senderId: "bot", body: "🤖 deal.won — Northwind — Platform license ($53,000) pindah ke Closed Won.", kind: "system", createdAt: ago(90) },
  { id: "msg_5", channelId: "ch_northwind", senderId: "m_20", body: "Mantap! Aku siapkan quote-nya sekarang.", kind: "normal", createdAt: ago(80) },
  { id: "msg_6", channelId: "ch_design", senderId: "m_21", body: "QC antrean H+1, prioritaskan visual Velvet dulu.", kind: "normal", createdAt: ago(45) },
  { id: "msg_7", channelId: "ch_dm_1", senderId: "m_20", body: "Bos, butuh approve diskon 10% buat Helios — boleh?", kind: "normal", createdAt: ago(30) },
];
