import type { AppointmentType, Appointment } from "@/types/appointments";

export const appointmentTypes: AppointmentType[] = [
  { id: "at_1", name: "Discovery Call", durationMin: 30, locationType: "video", priceUSD: 0, staffIds: ["m_20", "m_17"] },
  { id: "at_2", name: "Brand Strategy Workshop", durationMin: 90, locationType: "in_person", priceUSD: 250, staffIds: ["m_21", "m_1"] },
  { id: "at_3", name: "Project Kickoff", durationMin: 60, locationType: "video", priceUSD: 0, staffIds: ["m_1", "m_2"] },
  { id: "at_4", name: "Konsultasi Paket (berbayar)", durationMin: 45, locationType: "phone", priceUSD: 75, staffIds: ["m_20"] },
];

const at = (h: number, dayOffset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  d.setHours(h, 0, 0, 0);
  return d.toISOString();
};

export const appointments: Appointment[] = [
  { id: "ap_1", typeId: "at_1", staffId: "m_20", contactName: "Maria Gomez (Northwind)", contactId: "ct_1", startAt: at(10, 0), status: "confirmed" },
  { id: "ap_2", typeId: "at_2", staffId: "m_21", contactName: "Owen Park (Brightwave)", contactId: "ct_6", startAt: at(14, 1), status: "scheduled" },
  { id: "ap_3", typeId: "at_3", staffId: "m_1", contactName: "Tom Becker (Helios)", contactId: "ct_2", startAt: at(11, 2), status: "scheduled" },
  { id: "ap_4", typeId: "at_1", staffId: "m_17", contactName: "Lena Fischer (Northwind)", startAt: at(9, -1), status: "completed" },
  { id: "ap_5", typeId: "at_4", staffId: "m_20", contactName: "Priya Nair (Volt)", contactId: "ct_3", startAt: at(15, -2), status: "no_show" },
];
