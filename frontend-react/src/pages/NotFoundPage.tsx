import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui";

export function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4 text-center">
      <p className="text-5xl font-bold tracking-tight">404</p>
      <p className="text-muted-foreground">This page could not be found.</p>
      <Button onClick={() => navigate("/workspace")}>Back to workspace</Button>
    </div>
  );
}
