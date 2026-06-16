import { useEffect, useState } from "react";
import { Modal, Input, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { formatMoney } from "@/lib/currency";
import { useApprovalsStore } from "@/stores/approvalsDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { TYPE_LABEL, approverTier, TIER_LABEL, DOA_THRESHOLD_IDR } from "@/lib/doa";
import type { ApprovalRequest, ApprovalType } from "@/types/approvals";

const TYPES: ApprovalType[] = ["discount", "reimburse", "freelance", "self_dev"];
const fieldClass =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function RequestFormModal({
  open,
  onClose,
  request,
}: {
  open: boolean;
  onClose: () => void;
  request?: ApprovalRequest;
}) {
  const addRequest = useApprovalsStore((s) => s.addRequest);
  const updateRequest = useApprovalsStore((s) => s.updateRequest);
  const me = useWorkspaceStore((s) => s.member);
  const [type, setType] = useState<ApprovalType>("reimburse");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setType(request?.type ?? "reimburse");
    setTitle(request?.title ?? "");
    setAmount(request?.amountIDR ?? 0);
    setError(null);
  }, [request, open]);

  const tier = approverTier(type, amount);

  const submit = () => {
    if (title.trim().length < 3 || amount <= 0) {
      setError("Isi judul dan nominal (>0).");
      return;
    }
    if (request) updateRequest(request.id, { type, title: title.trim(), amountIDR: amount });
    else addRequest({ type, requesterId: me.id, title: title.trim(), amountIDR: amount });
    setTitle("");
    setAmount(0);
    setError(null);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={request ? "Edit pengajuan" : "Ajukan approval"} description="DOA otomatis menentukan approver.">
      <div className="space-y-3">
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Tipe</label>
          <select className={fieldClass} value={type} onChange={(e) => setType(e.target.value as ApprovalType)}>
            {TYPES.map((t) => (
              <option key={t} value={t}>{TYPE_LABEL[t]}</option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Judul</label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Keterangan singkat…" />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Nominal (IDR)</label>
          <Input type="number" min={0} value={amount || ""} onChange={(e) => setAmount(Number(e.target.value))} />
        </div>

        {amount > 0 && (
          <div className={cn(
            "rounded-md border p-2 text-xs",
            tier === "clevel" ? "border-warning/40 bg-warning/5 text-warning" : "border-border bg-muted text-muted-foreground",
          )}>
            Routing DOA: <strong>{TIER_LABEL[tier]}</strong>
            {" "}(ambang {TYPE_LABEL[type]} {formatMoney(DOA_THRESHOLD_IDR[type], "IDR")})
          </div>
        )}
        {error && <p className="text-sm text-danger">{error}</p>}

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Batal</Button>
          <Button onClick={submit}>Ajukan</Button>
        </div>
      </div>
    </Modal>
  );
}
