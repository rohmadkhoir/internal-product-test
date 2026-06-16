import { useState } from "react";
import { Plus, Trash2, CheckCircle2, Info } from "lucide-react";
import { Button, Input, Tabs, type TabItem } from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  CATEGORY_LABEL,
  isWeekendWIB,
  isWithinWindow,
  todayWIB,
  CHECKIN_START_HOUR,
  CHECKIN_END_HOUR,
} from "@/lib/checkin";
import { useOdamaStore } from "@/stores/odamaDataStore";
import type {
  CheckInCategory,
  CheckInEntry,
  WorkMember,
  WorkProject,
} from "@/types/odama";

const TABS: TabItem[] = [
  { value: "standup", label: "Daily Standup" },
  { value: "lembur", label: "Lembur" },
  { value: "cuti", label: "Cuti" },
];

const CATEGORIES: CheckInCategory[] = ["TS", "P", "O", "PS"];

const fieldClass =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

const emptyEntry = (): CheckInEntry => ({ category: "P", taskName: "", hours: 0 });

export function CheckInForm({
  member,
  projects,
  alreadyCheckedIn,
}: {
  member: WorkMember;
  projects: WorkProject[];
  alreadyCheckedIn: boolean;
}) {
  const [tab, setTab] = useState("standup");
  const [entries, setEntries] = useState<CheckInEntry[]>([emptyEntry()]);
  const [hasBlocker, setHasBlocker] = useState(false);
  const [blockerNote, setBlockerNote] = useState("");
  const [estimate, setEstimate] = useState("");
  const [leave, setLeave] = useState({ start: "", end: "", reason: "" });
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const addCheckin = useOdamaStore((s) => s.addCheckin);
  const addLeave = useOdamaStore((s) => s.addLeave);

  const memberProjects = projects.filter((p) => p.memberIds.includes(member.id));
  const windowOpen = isWithinWindow();
  const weekend = isWeekendWIB();

  const update = (i: number, patch: Partial<CheckInEntry>) =>
    setEntries((prev) => prev.map((e, idx) => (idx === i ? { ...e, ...patch } : e)));

  const submitWork = (type: "standup" | "lembur") => {
    setError(null);
    const valid = entries.filter((e) => e.taskName.trim() && e.hours > 0);
    if (valid.length === 0) {
      setError("Isi minimal satu task dengan jam > 0.");
      return;
    }
    if (hasBlocker && blockerNote.trim().length < 10) {
      setError("Catatan blocker wajib diisi minimal 10 karakter.");
      return;
    }
    addCheckin({
      id: `ci_${Date.now()}`,
      memberId: member.id,
      date: todayWIB(),
      type,
      entries: valid,
      hasBlocker,
      blockerNote: hasBlocker ? blockerNote.trim() : undefined,
      estimate: member.role === "developer" && estimate.trim() ? estimate.trim() : undefined,
      status: type === "lembur" ? "pending" : undefined, // lembur → butuh approval HR
      createdAt: new Date().toISOString(),
    });
    setSubmitted(
      type === "lembur"
        ? "Lembur terkirim, menunggu approval HR."
        : "Check-in harian tersimpan.",
    );
  };

  const submitLeave = () => {
    setError(null);
    if (!leave.start || !leave.end || leave.reason.trim().length < 5) {
      setError("Lengkapi tanggal dan alasan cuti (≥ 5 karakter).");
      return;
    }
    addLeave({
      id: `lr_${Date.now()}`,
      memberId: member.id,
      startDate: leave.start,
      endDate: leave.end,
      reason: leave.reason.trim(),
      status: "pending",
      createdAt: new Date().toISOString(),
    });
    setSubmitted("Pengajuan cuti terkirim, menunggu approval PM.");
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-center">
        <CheckCircle2 className="h-10 w-10 text-success" />
        <p className="font-medium">{submitted}</p>
        <Button variant="outline" onClick={() => { setSubmitted(null); setError(null); }}>
          Isi lagi
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Tabs items={TABS} value={tab} onChange={setTab} />

      {/* Window banner */}
      {tab === "standup" && !windowOpen && (
        <Banner>
          {weekend
            ? "Hari ini weekend — gunakan tab Lembur untuk mengisi check-in akhir pekan."
            : `Window check-in (${CHECKIN_START_HOUR}.00–${CHECKIN_END_HOUR}.00 WIB) sedang tertutup. Kamu masih bisa backfill hari kerja yang lampau.`}
        </Banner>
      )}
      {alreadyCheckedIn && tab === "standup" && (
        <Banner>Kamu sudah check-in hari ini. Check-in tidak bisa diedit setelah hari berakhir.</Banner>
      )}

      {(tab === "standup" || tab === "lembur") && (
        <>
          <div className="space-y-3">
            {entries.map((entry, i) => (
              <div key={i} className="grid grid-cols-2 gap-2 tablet:grid-cols-12">
                <select
                  aria-label="Kategori"
                  className={cn(fieldClass, "col-span-3")}
                  value={entry.category}
                  onChange={(e) => update(i, { category: e.target.value as CheckInCategory })}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c} — {CATEGORY_LABEL[c]}</option>
                  ))}
                </select>
                <Input
                  className="col-span-4"
                  placeholder="Nama task"
                  value={entry.taskName}
                  onChange={(e) => update(i, { taskName: e.target.value })}
                />
                <select
                  aria-label="Project"
                  className={cn(fieldClass, "col-span-3")}
                  value={entry.projectId ?? ""}
                  onChange={(e) => update(i, { projectId: e.target.value || undefined })}
                >
                  <option value="">— Project —</option>
                  {memberProjects.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
                <Input
                  className="col-span-1"
                  type="number"
                  min={0}
                  max={24}
                  aria-label="Jam"
                  value={entry.hours || ""}
                  onChange={(e) => update(i, { hours: Number(e.target.value) })}
                />
                <button
                  type="button"
                  aria-label="Hapus baris"
                  className="col-span-1 flex items-center justify-center text-muted-foreground hover:text-danger"
                  onClick={() => setEntries((prev) => prev.filter((_, idx) => idx !== i))}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
            <Button variant="ghost" size="sm" onClick={() => setEntries((p) => [...p, emptyEntry()])}>
              <Plus className="h-4 w-4" /> Tambah baris
            </Button>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={hasBlocker} onChange={(e) => setHasBlocker(e.target.checked)} />
            Ada blocker?
          </label>
          {hasBlocker && (
            <textarea
              className="min-h-20 w-full rounded-md border border-input bg-background p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="Jelaskan blocker (min 10 karakter)…"
              value={blockerNote}
              onChange={(e) => setBlockerNote(e.target.value)}
            />
          )}

          {member.role === "developer" && (
            <Input
              placeholder="Estimasi selesai (opsional) — mis. 80% / 2 jam"
              value={estimate}
              onChange={(e) => setEstimate(e.target.value)}
            />
          )}

          {error && <p className="text-sm text-danger">{error}</p>}
          <Button onClick={() => submitWork(tab as "standup" | "lembur")}>
            Submit {tab === "lembur" ? "lembur" : "check-in"}
          </Button>
        </>
      )}

      {tab === "cuti" && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Mulai</label>
              <Input type="date" value={leave.start} onChange={(e) => setLeave({ ...leave, start: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Selesai</label>
              <Input type="date" value={leave.end} onChange={(e) => setLeave({ ...leave, end: e.target.value })} />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Alasan</label>
            <textarea
              className="min-h-20 w-full rounded-md border border-input bg-background p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="Alasan cuti…"
              value={leave.reason}
              onChange={(e) => setLeave({ ...leave, reason: e.target.value })}
            />
          </div>
          {error && <p className="text-sm text-danger">{error}</p>}
          <Button onClick={submitLeave}>Ajukan cuti</Button>
        </div>
      )}
    </div>
  );
}

function Banner({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2 rounded-md bg-muted p-3 text-sm text-muted-foreground">
      <Info className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{children}</span>
    </div>
  );
}
