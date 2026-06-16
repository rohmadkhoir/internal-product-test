import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Clock, Globe, Video, MapPin, Phone, Check, CalendarDays } from "lucide-react";
import { Avatar, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useAppointmentsStore } from "@/stores/appointmentsDataStore";
import { LOCATION_LABEL } from "@/lib/appointments";
import { formatCurrency } from "@/lib/format";
import { memberById } from "@/fixtures/odama";
import type { LocationType } from "@/types/appointments";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

const LOCATION_ICON: Record<LocationType, typeof Video> = {
  video: Video,
  in_person: MapPin,
  phone: Phone,
};

/** Build slots between 09:00 and 17:00 stepped by the type duration. */
function buildSlots(durationMin: number): string[] {
  const step = Math.max(15, durationMin);
  const out: string[] = [];
  for (let m = 9 * 60; m + durationMin <= 17 * 60; m += step) {
    out.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return out;
}

/**
 * Public booking scheduler (Cal.com-style) — reachable from an appointment type's
 * "booking link". Mock-first: actual reservation + reminders = 🔌 backend. Adapted
 * to the Altab design system (HSL tokens, shared Button/Avatar).
 */
export function BookingPage() {
  const { typeId } = useParams();
  const types = useAppointmentsStore((s) => s.types);
  const type = types.find((t) => t.id === typeId);

  const now = new Date();
  const [month, setMonth] = useState(now.getMonth());
  const [year, setYear] = useState(now.getFullYear());
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [fmt, setFmt] = useState<"12h" | "24h">("24h");
  const [done, setDone] = useState(false);

  const slots = useMemo(() => buildSlots(type?.durationMin ?? 30), [type?.durationMin]);

  if (!type) {
    return (
      <div className="grid min-h-screen place-items-center bg-muted/30 p-6">
        <div className="text-center">
          <p className="text-lg font-semibold">Link booking tidak valid</p>
          <p className="mt-1 text-sm text-muted-foreground">Tipe appointment tidak ditemukan.</p>
        </div>
      </div>
    );
  }

  const staff = memberById(type.staffIds[0] ?? "");
  const LocIcon = LOCATION_ICON[type.locationType];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const isPast = (d: number) => new Date(year, month, d) < new Date(now.getFullYear(), now.getMonth(), now.getDate());
  // Weekends unavailable (mock availability rule).
  const isAvailable = (d: number) => !isPast(d) && ![0, 6].includes(new Date(year, month, d).getDay());

  const prevMonth = () => { if (month === 0) { setMonth(11); setYear(year - 1); } else setMonth(month - 1); setSelectedDate(null); };
  const nextMonth = () => { if (month === 11) { setMonth(0); setYear(year + 1); } else setMonth(month + 1); setSelectedDate(null); };

  const fmtTime = (t: string) => {
    if (fmt === "24h") return t;
    const [h, m] = t.split(":").map(Number);
    const ampm = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 || 12;
    return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
  };

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  if (done) {
    const dateLabel = selectedDate ? `${MONTHS[month]} ${selectedDate}, ${year}` : "";
    return (
      <div className="grid min-h-screen place-items-center bg-muted/30 p-6">
        <div className="w-full max-w-md rounded-2xl border border-border bg-background p-8 text-center shadow-sm">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-success/10 text-success">
            <Check className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-lg font-semibold">Booking dikonfirmasi</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {type.name} · {dateLabel} · {selectedTime && fmtTime(selectedTime)}
          </p>
          <p className="mt-4 rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground">
            Demo — email konfirmasi & reminder dikirim oleh backend.
          </p>
          <Button className="mt-6 w-full" variant="outline" onClick={() => { setDone(false); setSelectedDate(null); setSelectedTime(null); }}>
            Booking lagi
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid min-h-screen place-items-center bg-muted/30 p-4 sm:p-6">
      <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">
          {/* Left — meeting info */}
          <div className="border-b border-border p-6 lg:border-b-0 lg:border-r">
            <div className="flex items-center gap-3">
              {staff && <Avatar name={staff.name} />}
              <div>
                <p className="text-sm font-medium">{staff?.name ?? "Altab"}</p>
                <p className="text-xs text-muted-foreground">Altab</p>
              </div>
            </div>
            <h1 className="mt-5 text-lg font-semibold leading-snug">{type.name}</h1>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2"><Clock className="h-4 w-4" /> {type.durationMin} menit</p>
              <p className="flex items-center gap-2"><LocIcon className="h-4 w-4" /> {LOCATION_LABEL[type.locationType]}</p>
              <p className="flex items-center gap-2"><Globe className="h-4 w-4" /> Asia/Jakarta (WIB)</p>
              <p className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4" /> {type.priceUSD > 0 ? formatCurrency(type.priceUSD) : "Gratis"}
              </p>
            </div>
            <Link to="/appointments" className="mt-6 inline-block text-xs text-primary hover:underline">← Kembali ke Appointments</Link>
          </div>

          {/* Middle — calendar */}
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_200px]">
            <div className="border-b border-border p-6 sm:border-b-0 sm:border-r">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-semibold">{MONTHS[month]} {year}</span>
                <div className="flex gap-1">
                  <button onClick={prevMonth} aria-label="Bulan sebelumnya" className="grid h-7 w-7 place-items-center rounded-md border border-border text-muted-foreground hover:bg-muted"><ChevronLeft className="h-4 w-4" /></button>
                  <button onClick={nextMonth} aria-label="Bulan berikutnya" className="grid h-7 w-7 place-items-center rounded-md border border-border text-muted-foreground hover:bg-muted"><ChevronRight className="h-4 w-4" /></button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center">
                {DAYS.map((d) => <span key={d} className="py-1 text-[10px] font-medium text-muted-foreground">{d}</span>)}
                {cells.map((d, i) => {
                  if (d === null) return <span key={`e${i}`} />;
                  const avail = isAvailable(d);
                  const selected = selectedDate === d;
                  return (
                    <button
                      key={d}
                      onClick={() => { if (avail) { setSelectedDate(d); setSelectedTime(null); } }}
                      disabled={!avail}
                      className={cn(
                        "grid h-9 place-items-center rounded-md text-sm transition-colors",
                        selected && "bg-primary text-primary-foreground",
                        !selected && avail && "text-foreground hover:bg-muted",
                        !avail && "text-muted-foreground/40 cursor-not-allowed",
                      )}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right — time slots */}
            <div className="p-6">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  {selectedDate ? `${MONTHS[month].slice(0, 3)} ${selectedDate}` : "Pilih tanggal"}
                </span>
                <div className="flex rounded-md bg-muted p-0.5">
                  <button onClick={() => setFmt("12h")} className={cn("rounded px-2 py-0.5 text-[11px] font-medium", fmt === "12h" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground")}>12h</button>
                  <button onClick={() => setFmt("24h")} className={cn("rounded px-2 py-0.5 text-[11px] font-medium", fmt === "24h" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground")}>24h</button>
                </div>
              </div>
              {!selectedDate ? (
                <p className="py-8 text-center text-xs text-muted-foreground">Pilih tanggal dulu untuk melihat slot.</p>
              ) : (
                <div className="max-h-[320px] space-y-2 overflow-y-auto pr-1">
                  {slots.map((t) => {
                    const sel = selectedTime === t;
                    return sel ? (
                      <div key={t} className="flex gap-2">
                        <span className="grid flex-1 place-items-center rounded-lg border border-primary bg-primary/5 py-2.5 text-sm font-medium text-primary">{fmtTime(t)}</span>
                        <Button className="shrink-0" onClick={() => setDone(true)}>Confirm</Button>
                      </div>
                    ) : (
                      <button
                        key={t}
                        onClick={() => setSelectedTime(t)}
                        className="w-full rounded-lg border border-border bg-secondary/40 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-secondary"
                      >
                        {fmtTime(t)}
                      </button>
                    );
                  })}
                </div>
              )}
              <p className="mt-4 border-t border-border pt-3 text-right text-[11px] text-muted-foreground">powered by Altab</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
