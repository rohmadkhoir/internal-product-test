import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Send, Sparkles, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle, Button, Input } from "@/components/ui";
import { useLeads } from "@/hooks/useLeads";
import { useInvoices } from "@/hooks/useSales";
import { useMembers, useWorkProjects } from "@/hooks/useOdama";
import { useApprovals } from "@/hooks/useApprovals";
import { isIdle } from "@/lib/leads";
import { utilizationOf, CAPACITY_CAP } from "@/lib/capacity";
import { isProjectAtRisk } from "@/lib/lifecycle";
import { toIDR, formatMoney } from "@/lib/currency";
import { todayWIB } from "@/lib/checkin";

interface Message {
  role: "user" | "assistant";
  text: string;
}

const SUGGESTIONS = [
  "Apa yang overdue di AR minggu ini?",
  "Lead mana yang idle?",
  "Siapa yang overload kapasitas?",
  "Draft email follow-up untuk Helios",
];

export function AIPage() {
  const navigate = useNavigate();
  const { data: leads } = useLeads();
  const { data: invoices } = useInvoices();
  const { data: members } = useMembers();
  const { data: projects } = useWorkProjects();
  const { data: approvals } = useApprovals();
  const today = todayWIB();

  // Live roll-ups (the "AI" reads real workspace data, PRD3 §29).
  const idleLeads = leads.filter((l) => isIdle(l, today));
  const overdue = invoices.filter((i) => i.paymentStatus === "overdue");
  const overdueIDR = overdue.reduce((s, i) => s + toIDR(i.total - i.amountPaid, i.currency), 0);
  const overloaded = members.filter((m) => utilizationOf(m.id, projects) > CAPACITY_CAP);
  const atRisk = projects.filter((p) => isProjectAtRisk(p, today));
  const pendingApprovals = approvals.filter((a) => a.status === "pending");

  const insights = [
    idleLeads.length > 0 && { label: `${idleLeads.length} lead idle >7 hari`, to: "/leads" },
    overdue.length > 0 && { label: `${overdue.length} invoice overdue (${formatMoney(overdueIDR, "IDR")})`, to: "/invoices" },
    overloaded.length > 0 && { label: `${overloaded.length} tim overload kapasitas`, to: "/capacity" },
    atRisk.length > 0 && { label: `${atRisk.length} project at-risk`, to: "/workspace/projects" },
    pendingApprovals.length > 0 && { label: `${pendingApprovals.length} approval menunggu`, to: "/approvals" },
  ].filter(Boolean) as { label: string; to: string }[];

  const respond = (q: string): string => {
    const t = q.toLowerCase();
    if (/overdue|ar |piutang|tagih/.test(t)) {
      if (overdue.length === 0) return "Tidak ada invoice overdue saat ini. 👍";
      return `Ada ${overdue.length} invoice overdue, total ${formatMoney(overdueIDR, "IDR")}: ` +
        overdue.map((i) => i.number).join(", ") + ". Saran: kirim reminder otomatis dari halaman Invoices.";
    }
    if (/idle|rotting|lead|follow/.test(t) && !/email|draft|tulis/.test(t)) {
      if (idleLeads.length === 0) return "Semua lead ter-follow-up dalam 7 hari. 🎯";
      return `${idleLeads.length} lead idle >7 hari: ` + idleLeads.map((l) => l.company).join(", ") +
        ". Disarankan reassign atau follow-up segera.";
    }
    if (/overload|kapasit|utilization|beban/.test(t)) {
      if (overloaded.length === 0) return "Tidak ada yang overload >120%. Kapasitas sehat.";
      return `Overload >120%: ` + overloaded.map((m) => m.name).join(", ") + ". Pertimbangkan realokasi atau hire freelance.";
    }
    if (/risk|at-risk|telat|deadline/.test(t)) {
      if (atRisk.length === 0) return "Semua project on-track.";
      return `${atRisk.length} project at-risk (milestone lewat deadline): ` + atRisk.map((p) => p.name).join(", ") + ".";
    }
    if (/approval|cuti|setuj|diskon/.test(t)) {
      return `${pendingApprovals.length} approval menunggu keputusan. Routing DOA otomatis sudah memilah ke level yang tepat.`;
    }
    if (/draft|email|tulis/.test(t)) {
      return "Draft email:\n\nSubjek: Tindak lanjut proyek\n\nHalo,\n\nTerima kasih atas waktunya. Berikut update terbaru dari tim Altab — kami siap melanjutkan ke tahap berikutnya dan menjadwalkan review minggu ini.\n\nSalam,\nTim Altab\n\n(Tinjau & sunting sebelum kirim — AI sebagai alat, manusia sebagai nyawa.)";
    }
    return "Saya bisa bantu cek AR overdue, lead idle, kapasitas overload, project at-risk, approval, atau draft email. Coba salah satu saran di bawah.";
  };

  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: `Halo! Saya asisten Altab. Saat ini ada ${insights.length} hal yang perlu perhatian — lihat panel Insights, atau tanya saya.` },
  ]);
  const [input, setInput] = useState("");

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }, { role: "assistant", text: respond(text) }]);
    setInput("");
  };

  return (
    <>
      <PageHeader title="AI Assistant" description="Insight & drafting dari data workspace (mock)." />
      <div className="grid grid-cols-1 gap-6 desktop:grid-cols-3">
        <Card className="flex h-[calc(100vh-13rem)] flex-col desktop:col-span-2">
          <CardContent className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div className={m.role === "user"
                  ? "max-w-[80%] rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground"
                  : "max-w-[80%] whitespace-pre-line rounded-lg bg-muted px-4 py-2 text-sm"}>
                  {m.text}
                </div>
              </div>
            ))}
          </CardContent>
          <div className="border-t border-border p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => send(s)} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground hover:bg-muted">
                  <Sparkles className="h-3 w-3" /> {s}
                </button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2">
              <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Tanya apa saja…" />
              <Button type="submit" size="icon" aria-label="Send"><Send className="h-4 w-4" /></Button>
            </form>
          </div>
        </Card>

        <Card>
          <CardHeader><CardTitle>Insights</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {insights.length === 0 ? (
              <p className="text-sm text-muted-foreground">Semua sehat. Tidak ada yang perlu perhatian. ✅</p>
            ) : (
              insights.map((ins) => (
                <button key={ins.to + ins.label} onClick={() => navigate(ins.to)} className="flex w-full items-center justify-between gap-2 rounded-md border border-border px-3 py-2 text-left text-sm hover:bg-muted">
                  <span>{ins.label}</span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                </button>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
