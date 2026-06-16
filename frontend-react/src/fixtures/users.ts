import type { User } from "@/types";

export const users: User[] = [
  { id: "u_1", name: "Avery Quinn", email: "avery@altab.io", role: "admin" },
  { id: "u_2", name: "Jordan Lee", email: "jordan@altab.io", role: "manager" },
  { id: "u_3", name: "Sam Rivera", email: "sam@altab.io", role: "member" },
  { id: "u_4", name: "Priya Patel", email: "priya@altab.io", role: "member" },
  { id: "u_5", name: "Dana Wong", email: "dana@altab.io", role: "manager" },
];

export const userById = (id: string) => users.find((u) => u.id === id);
