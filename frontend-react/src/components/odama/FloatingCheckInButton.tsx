import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { floatingStatus, type FloatingStatus } from "@/lib/checkin";
import type { CheckIn } from "@/types/odama";

const STYLES: Record<FloatingStatus, { bg: string; label: string }> = {
  red: { bg: "bg-danger text-danger-foreground", label: "Belum check-in" },
  yellow: { bg: "bg-warning text-warning-foreground", label: "Masih ada waktu luang" },
  green: { bg: "bg-success text-success-foreground", label: "Jam terpenuhi" },
};

/** Quick-action floating button (PRD 2 §7) with time-annotation colour. */
export function FloatingCheckInButton({
  todayCheckin,
}: {
  todayCheckin?: CheckIn;
}) {
  const navigate = useNavigate();
  const status = floatingStatus(todayCheckin);
  const style = STYLES[status];

  return (
    <button
      onClick={() => navigate("/workspace/checkin")}
      title={style.label}
      className={cn(
        "fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium shadow-lg transition-transform hover:scale-105",
        style.bg,
      )}
    >
      <CheckCircle2 className="h-5 w-5" />
      <span className="hidden tablet:inline">{style.label}</span>
    </button>
  );
}
