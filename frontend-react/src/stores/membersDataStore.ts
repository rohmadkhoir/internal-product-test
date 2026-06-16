import { create } from "zustand";
import { persist } from "zustand/middleware";
import { members as seed } from "@/fixtures/odama";
import type { WorkMember } from "@/types/odama";

const uid = () => `m_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

export type NewMember = Omit<WorkMember, "id">;

interface MembersData {
  members: WorkMember[];
  addMember: (m: NewMember) => void;
  updateMember: (id: string, patch: Partial<WorkMember>) => void;
  deleteMember: (id: string) => void;
  resetDemo: () => void;
}

/**
 * Writable member directory (Fase 7 Settings). Founder edits role/name/email;
 * each member can set their own avatar. Login + workspace session read from here
 * so role changes take effect on next sign-in. (Password = backend.)
 */
export const useMembersStore = create<MembersData>()(
  persist(
    (set) => ({
      members: seed,
      addMember: (m) => set((s) => ({ members: [...s.members, { id: uid(), ...m }] })),
      updateMember: (id, patch) =>
        set((s) => ({ members: s.members.map((m) => (m.id === id ? { ...m, ...patch } : m)) })),
      deleteMember: (id) => set((s) => ({ members: s.members.filter((m) => m.id !== id) })),
      resetDemo: () => set({ members: seed }),
    }),
    { name: "altab.members.data", version: 1 },
  ),
);
