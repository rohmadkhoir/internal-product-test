import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Clock, MapPin, Pencil, Trash2, User, Link2, Check, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { AppointmentFormModal } from "@/components/appointments/AppointmentFormModal";
import { AppointmentTypeFormModal } from "@/components/appointments/AppointmentTypeFormModal";
import {
  Card,
  Button,
  buttonVariants,
  Badge,
  Avatar,
  Tabs,
  ConfirmDialog,
  type TabItem,
} from "@/components/ui";
import { useAppointmentsStore } from "@/stores/appointmentsDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView } from "@/lib/permissions";
import { APPT_STATUSES, APPT_STATUS_LABEL, LOCATION_LABEL } from "@/lib/appointments";
import { formatCurrency, formatDate } from "@/lib/format";
import { memberById } from "@/fixtures/odama";
import type { Appointment, AppointmentType, AppointmentStatus } from "@/types/appointments";

const VIEWS: TabItem[] = [
  { value: "bookings", label: "Bookings" },
  { value: "types", label: "Appointment Types" },
];

export function AppointmentsPage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const { types, appointments, setStatus, deleteType } = useAppointmentsStore();
  const [view, setView] = useState("bookings");
  const [bookingFor, setBookingFor] = useState<Appointment | "new" | null>(null);
  const [typeFor, setTypeFor] = useState<AppointmentType | "new" | null>(null);
  const [delType, setDelType] = useState<AppointmentType | null>(null);

  if (!canView(role, "appointments")) return <NoAccessNotice message="Appointments untuk Sales, Lead PM & Founder." />;

  const typeName = (id: string) => types.find((t) => t.id === id)?.name ?? "—";

  return (
    <>
      <PageHeader
        title="Appointments"
        description="Booking jadi record CRM. Public booking page + reminder = 🔌 backend."
        actions={
          view === "bookings"
            ? <Button onClick={() => setBookingFor("new")}><Plus className="h-4 w-4" /> Booking</Button>
            : <Button onClick={() => setTypeFor("new")}><Plus className="h-4 w-4" /> Tipe baru</Button>
        }
      />

      <Tabs items={VIEWS} value={view} onChange={setView} className="mb-4" />

      {view === "bookings" ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {APPT_STATUSES.map((status) => {
            const col = appointments.filter((a) => a.status === status).sort((a, b) => a.startAt.localeCompare(b.startAt));
            return (
              <div key={status} className="w-64 shrink-0">
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="text-sm font-medium">{APPT_STATUS_LABEL[status]}</span>
                  <span className="text-xs text-muted-foreground">{col.length}</span>
                </div>
                <div className="min-h-24 space-y-2 rounded-lg bg-muted/40 p-2">
                  {col.length === 0 && <p className="px-2 py-6 text-center text-xs text-muted-foreground">—</p>}
                  {col.map((a) => (
                    <div key={a.id}>
                      <BookingCard appt={a} typeName={typeName(a.typeId)} onOpen={() => setBookingFor(a)} />
                      <select
                        aria-label={`Ubah status ${a.contactName}`}
                        value={a.status}
                        onChange={(e) => setStatus(a.id, e.target.value as AppointmentStatus)}
                        className="mt-1 h-7 w-full rounded-md border border-input bg-background px-2 text-xs text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {APPT_STATUSES.map((s) => <option key={s} value={s}>↦ {APPT_STATUS_LABEL[s]}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
          {types.map((t) => (
            <Card key={t.id} className="space-y-2 p-4">
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium">{t.name}</p>
                {t.priceUSD > 0 ? <Badge variant="primary">{formatCurrency(t.priceUSD)}</Badge> : <Badge variant="neutral">Free</Badge>}
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {t.durationMin}m</span>
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {LOCATION_LABEL[t.locationType]}</span>
                <span className="flex items-center gap-1"><User className="h-3 w-3" /> {t.staffIds.length} staff</span>
              </div>
              <div className="flex items-center justify-between gap-1 border-t border-border pt-2">
                <div className="flex gap-1">
                  <CopyLinkButton typeId={t.id} />
                  <Link
                    to={`/book/${t.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonVariants({ variant: "ghost", size: "sm" })}
                  >
                    <ExternalLink className="h-3.5 w-3.5" /> Buka
                  </Link>
                </div>
                <div className="flex gap-1">
                  <Button size="icon" variant="ghost" onClick={() => setTypeFor(t)} aria-label="Edit"><Pencil className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" onClick={() => setDelType(t)} aria-label="Hapus"><Trash2 className="h-4 w-4" /></Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <AppointmentFormModal open={bookingFor !== null} onClose={() => setBookingFor(null)} appointment={bookingFor && bookingFor !== "new" ? bookingFor : undefined} />
      <AppointmentTypeFormModal open={typeFor !== null} onClose={() => setTypeFor(null)} type={typeFor && typeFor !== "new" ? typeFor : undefined} />
      <ConfirmDialog open={!!delType} onClose={() => setDelType(null)} onConfirm={() => { if (delType) deleteType(delType.id); setDelType(null); }} title="Hapus tipe?" message={delType ? `"${delType.name}" akan dihapus.` : ""} />
    </>
  );
}

function CopyLinkButton({ typeId }: { typeId: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const url = `${window.location.origin}/book/${typeId}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Clipboard API unavailable (insecure context) — fall back to prompt.
      window.prompt("Salin link booking:", url);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <Button size="sm" variant="ghost" onClick={copy} aria-label="Salin link booking">
      {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Link2 className="h-3.5 w-3.5" />}
      {copied ? "Tersalin" : "Copy link"}
    </Button>
  );
}

function BookingCard({ appt, typeName, onOpen }: { appt: Appointment; typeName: string; onOpen: () => void }) {
  const staff = memberById(appt.staffId);
  const d = new Date(appt.startAt);
  return (
    <Card className="cursor-pointer space-y-1.5 p-3 transition-shadow hover:shadow-md" onClick={onOpen}>
      <p className="text-sm font-medium leading-snug">{appt.contactName}</p>
      <p className="text-xs text-muted-foreground">{typeName}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{formatDate(appt.startAt, "MMM d")} · {d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}</span>
        {staff && <Avatar name={staff.name} size="sm" />}
      </div>
    </Card>
  );
}
