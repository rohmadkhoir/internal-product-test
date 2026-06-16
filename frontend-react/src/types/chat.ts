/** Team Chat (record-native) — PRD addendum II §E. MVP: channels + DM + messages. */

export type ChannelType = "public" | "private" | "dm";
export type LinkedRecordType = "deal" | "project" | "none";

export interface Channel {
  id: string;
  name: string;
  type: ChannelType;
  topic?: string;
  memberIds: string[]; // → WorkMember (for DM = the 2 people)
  linkedRecordType?: LinkedRecordType;
  linkedRecordLabel?: string; // e.g. "Northwind — Platform license"
  archived?: boolean;
}

export type MessageKind = "normal" | "system" | "standup";

export interface ChatMessage {
  id: string;
  channelId: string;
  senderId: string; // "bot" for system
  body: string;
  kind: MessageKind;
  createdAt: string; // ISO
  reactions?: Record<string, string[]>; // emoji → memberIds
}
