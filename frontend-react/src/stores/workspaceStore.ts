import { create } from "zustand";
import { useMembersStore } from "@/stores/membersDataStore";
import type { WorkMember } from "@/types/odama";

const MEMBER_KEY = "altab.memberId";
const AUTH_KEY = "altab.authed";

const allMembers = () => useMembersStore.getState().members;

function loadMember(): WorkMember {
  const id = typeof localStorage !== "undefined" ? localStorage.getItem(MEMBER_KEY) : null;
  const list = allMembers();
  return list.find((m) => m.id === id) ?? list[0];
}

const loadAuthed = () =>
  typeof localStorage !== "undefined" && localStorage.getItem(AUTH_KEY) === "1";

interface WorkspaceState {
  member: WorkMember;
  authed: boolean;
  hideDone: boolean;
  signIn: (memberId: string) => void;
  signOut: () => void;
  /** Update the signed-in member (self profile, e.g. avatar) — persists to directory. */
  updateProfile: (patch: Partial<WorkMember>) => void;
  toggleHideDone: () => void;
}

/**
 * Single sign-on for the whole Altab platform. One current user (a WorkMember),
 * sourced from the writable member directory so Settings edits take effect.
 */
export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  member: loadMember(),
  authed: loadAuthed(),
  hideDone: true, // Done hidden by default (PRD 2 §8.3)
  signIn: (memberId) => {
    const member = allMembers().find((m) => m.id === memberId);
    if (!member) return;
    localStorage.setItem(MEMBER_KEY, memberId);
    localStorage.setItem(AUTH_KEY, "1");
    set({ member, authed: true });
  },
  signOut: () => {
    localStorage.removeItem(AUTH_KEY);
    set({ authed: false });
  },
  updateProfile: (patch) => {
    const id = get().member.id;
    useMembersStore.getState().updateMember(id, patch);
    set({ member: { ...get().member, ...patch } });
  },
  toggleHideDone: () => set((s) => ({ hideDone: !s.hideDone })),
}));
