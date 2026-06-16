import { create } from "zustand";
import { persist } from "zustand/middleware";
import { appointmentTypes as seedTypes, appointments as seedAppts } from "@/fixtures/appointments";
import type { AppointmentType, Appointment, AppointmentStatus } from "@/types/appointments";

const uid = (p: string) => `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

export type NewType = Omit<AppointmentType, "id">;
export type NewAppointment = Omit<Appointment, "id" | "status">;

interface ApptData {
  types: AppointmentType[];
  appointments: Appointment[];
  addType: (t: NewType) => void;
  updateType: (id: string, patch: Partial<AppointmentType>) => void;
  deleteType: (id: string) => void;
  addAppointment: (a: NewAppointment) => void;
  updateAppointment: (id: string, patch: Partial<Appointment>) => void;
  setStatus: (id: string, status: AppointmentStatus) => void;
  deleteAppointment: (id: string) => void;
  resetDemo: () => void;
}

export const useAppointmentsStore = create<ApptData>()(
  persist(
    (set) => ({
      types: seedTypes,
      appointments: seedAppts,
      addType: (t) => set((s) => ({ types: [{ id: uid("at"), ...t }, ...s.types] })),
      updateType: (id, patch) => set((s) => ({ types: s.types.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
      deleteType: (id) => set((s) => ({ types: s.types.filter((x) => x.id !== id) })),
      addAppointment: (a) => set((s) => ({ appointments: [{ id: uid("ap"), status: "scheduled", ...a }, ...s.appointments] })),
      updateAppointment: (id, patch) => set((s) => ({ appointments: s.appointments.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
      setStatus: (id, status) => set((s) => ({ appointments: s.appointments.map((x) => (x.id === id ? { ...x, status } : x)) })),
      deleteAppointment: (id) => set((s) => ({ appointments: s.appointments.filter((x) => x.id !== id) })),
      resetDemo: () => set({ types: seedTypes, appointments: seedAppts }),
    }),
    { name: "altab.appointments.data", version: 1 },
  ),
);
