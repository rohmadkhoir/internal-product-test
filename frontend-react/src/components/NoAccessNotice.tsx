import { Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui";

/** Shown when a role opens a page (e.g. via direct URL) it can't access. */
export function NoAccessNotice({ message }: { message?: string }) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-2 p-10 text-center text-sm text-muted-foreground">
        <Lock className="h-6 w-6" />
        {message ?? "Kamu tidak punya akses ke halaman ini."}
      </CardContent>
    </Card>
  );
}
