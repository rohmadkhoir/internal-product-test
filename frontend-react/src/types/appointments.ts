/** Appointments & Scheduling (PRD addendum §A). MVP: types + bookings + status. */

export type LocationType = "in_person" | "video" | "phone";
export type AppointmentStatus =
  | "scheduled"
  | "confirmed"
  | "completed"
  | "canceled"
  | "no_show";

export interface AppointmentType {
  id: string;
  name: string;
  durationMin: number;
  locationType: LocationType;
  priceUSD: number; // 0 = free
  staffIds: string[]; // → WorkMember
  color?: string;
}

export interface Appointment {
  id: string;
  typeId: string;
  staffId: string;
  contactName: string;
  contactId?: string; // → CRM contact (optional link)
  startAt: string; // ISO datetime
  status: AppointmentStatus;
  notes?: string;
}
