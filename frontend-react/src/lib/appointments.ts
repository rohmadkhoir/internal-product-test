import type { AppointmentStatus, LocationType } from "@/types/appointments";

export const APPT_STATUSES: AppointmentStatus[] = [
  "scheduled",
  "confirmed",
  "completed",
  "canceled",
  "no_show",
];

export const APPT_STATUS_LABEL: Record<AppointmentStatus, string> = {
  scheduled: "Scheduled",
  confirmed: "Confirmed",
  completed: "Completed",
  canceled: "Canceled",
  no_show: "No-show",
};

export const LOCATION_LABEL: Record<LocationType, string> = {
  in_person: "In-person",
  video: "Video call",
  phone: "Telepon",
};
