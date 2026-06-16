import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Boxes } from "lucide-react";
import { Card, Input, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { useMembersStore } from "@/stores/membersDataStore";
import { ROLE_LABEL } from "@/lib/permissions";

/**
 * Login form (PRD 2 §8.1). Pilih nama + isi password. Password BELUM divalidasi
 * di frontend — proteksi sesungguhnya dikerjakan di backend nanti. signIn()
 * menandai sesi sebagai authenticated dan mem-persist-nya.
 */
export function LoginPage() {
  const signIn = useWorkspaceStore((s) => s.signIn);
  const members = useMembersStore((s) => s.members);
  const navigate = useNavigate();
  const [memberId, setMemberId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberId) {
      setError("Pilih akun terlebih dahulu.");
      return;
    }
    // Password sengaja tidak divalidasi di frontend (backend nanti).
    signIn(memberId);
    const role = members.find((m) => m.id === memberId)?.role;
    navigate(role === "client" ? "/portal" : "/workspace");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-sm p-6">
        <div className="mb-6 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Boxes className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="font-semibold tracking-tight">
              Altab <span className="text-muted-foreground">by Odama</span>
            </p>
            <p className="text-xs text-muted-foreground">Masuk ke workspace</p>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="account" className="text-sm font-medium">
              Akun
            </label>
            <select
              id="account"
              value={memberId}
              onChange={(e) => {
                setMemberId(e.target.value);
                setError(null);
              }}
              className={cn(
                "h-9 w-full rounded-md border border-input bg-background px-3 text-sm",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                !memberId && "text-muted-foreground",
              )}
            >
              <option value="" disabled>
                Pilih nama…
              </option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} — {ROLE_LABEL[m.role]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Password belum diproteksi (akan divalidasi di backend).
            </p>
          </div>

          {error && <p className="text-sm text-danger">{error}</p>}

          <Button type="submit" className="w-full">
            Masuk
          </Button>
        </form>
      </Card>
    </div>
  );
}
