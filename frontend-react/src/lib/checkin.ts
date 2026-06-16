import { differenceInCalendarDays, format } from "date-fns";
import type { CheckIn, CheckInCategory } from "@/types/odama";

/**
 * Check-in time rules (PRD 2 §8.2 / §10 / §11).
 * Window 08:00–11:00 WIB (the Open-Questions answer is authoritative over the
 * §8.2 "08–12" typo). Reset at midnight WIB. Weekends are non-working but allow
 * an "overtime" (lembur) check-in. Backfill allowed up to 3 months back.
 */
export const CHECKIN_START_HOUR = 8;
export const CHECKIN_END_HOUR = 11;
export const BACKFILL_DAYS = 92; // ~3 months
export const FULL_DAY_HOURS = 8;

export const CATEGORY_LABEL: Record<CheckInCategory, string> = {
  TS: "Tech / Studio",
  P: "Project",
  O: "Odama (internal)",
  PS: "Personal / Support",
};

/** Date/time parts in Asia/Jakarta regardless of the host timezone. */
function wibParts(d = new Date()) {
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    weekday: "short",
  });
  const parts = Object.fromEntries(
    fmt.formatToParts(d).map((p) => [p.type, p.value]),
  );
  return {
    isoDate: `${parts.year}-${parts.month}-${parts.day}`,
    hour: Number(parts.hour),
    weekday: parts.weekday as string, // "Sat", "Sun", ...
  };
}

/** Today's date in WIB as YYYY-MM-DD. */
export const todayWIB = () => wibParts().isoDate;

/** Offset a number of days from today (WIB) as YYYY-MM-DD. */
export function wibDateOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return format(d, "yyyy-MM-dd");
}

export function isWeekendWIB(): boolean {
  const { weekday } = wibParts();
  return weekday === "Sat" || weekday === "Sun";
}

/** Is the standard (weekday) check-in form currently open? */
export function isWithinWindow(): boolean {
  if (isWeekendWIB()) return false;
  const { hour } = wibParts();
  return hour >= CHECKIN_START_HOUR && hour < CHECKIN_END_HOUR;
}

/** A past weekday within the 3-month backfill range. */
export function isBackfillable(date: string): boolean {
  const target = new Date(`${date}T00:00:00`);
  const diff = differenceInCalendarDays(new Date(todayWIB()), target);
  return diff > 0 && diff <= BACKFILL_DAYS;
}

export const checkinHours = (c: CheckIn) =>
  c.entries.reduce((sum, e) => sum + e.hours, 0);

export type FloatingStatus = "red" | "yellow" | "green";

/**
 * Floating-button signal (PRD 2 §7):
 *  red    = belum mengisi check-in hari ini
 *  green  = jam terpenuhi (≥ 8 jam)
 *  yellow = sudah mengisi tapi masih punya waktu luang (< 8 jam)
 */
export function floatingStatus(todayCheckin?: CheckIn): FloatingStatus {
  if (!todayCheckin) return "red";
  return checkinHours(todayCheckin) >= FULL_DAY_HOURS ? "green" : "yellow";
}
