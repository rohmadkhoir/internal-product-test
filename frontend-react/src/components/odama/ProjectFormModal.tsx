import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AlertTriangle } from "lucide-react";
import { Modal, Input, Button, Avatar } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useOdamaStore } from "@/stores/odamaDataStore";
import { useWorkProjects } from "@/hooks/useOdama";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { members } from "@/fixtures/odama";
import {
  PROJECT_TYPE_LABEL,
  PROJECT_WEIGHT,
  utilizationOf,
  wouldExceed,
} from "@/lib/capacity";
import type { WorkProject, WorkProjectType } from "@/types/odama";

interface FormValues {
  name: string;
  description: string;
  type: WorkProjectType;
}

const schema = z.object({
  name: z.string().min(1, "Nama project wajib"),
  memberIds: z.array(z.string()).min(1, "Pilih minimal satu member"),
});

const fieldClass =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function ProjectFormModal({
  open,
  onClose,
  project,
}: {
  open: boolean;
  onClose: () => void;
  project?: WorkProject;
}) {
  const addProject = useOdamaStore((s) => s.addProject);
  const updateProject = useOdamaStore((s) => s.updateProject);
  const { data: projects } = useWorkProjects();
  const owner = useWorkspaceStore((s) => s.member);
  const { register, handleSubmit, reset, watch, formState: { errors } } =
    useForm<FormValues>({ defaultValues: { type: "mid" } });
  const [memberIds, setMemberIds] = useState<string[]>([owner.id]);
  const [formError, setFormError] = useState<string | null>(null);
  const type = watch("type");

  useEffect(() => {
    if (!open) return;
    if (project) {
      reset({ name: project.name, description: project.description, type: project.type });
      setMemberIds(project.memberIds);
    } else {
      reset({ name: "", description: "", type: "mid" });
      setMemberIds([owner.id]);
    }
    setFormError(null);
  }, [open, project, owner.id, reset]);

  const toggle = (id: string) =>
    setMemberIds((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));

  const onValid = (v: FormValues) => {
    const parsed = schema.safeParse({ ...v, memberIds });
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Periksa kembali isian.");
      return;
    }
    if (project) {
      updateProject(project.id, { name: v.name, description: v.description, type: v.type, memberIds });
    } else {
      addProject({ name: v.name, description: v.description, type: v.type, ownerId: owner.id, memberIds });
    }
    reset();
    setMemberIds([owner.id]);
    setFormError(null);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={project ? "Edit project" : "Project baru"}>
      <form onSubmit={handleSubmit(onValid)} className="space-y-3">
        <div className="space-y-1.5">
          <label className="text-sm font-medium">Nama</label>
          <Input {...register("name", { required: true })} placeholder="Nama project" />
          {errors.name && <p className="text-xs text-danger">{errors.name.message}</p>}
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium">Deskripsi</label>
          <textarea
            {...register("description")}
            className="min-h-20 w-full rounded-md border border-input bg-background p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder="Deskripsi singkat…"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium">Tipe project (bobot kapasitas)</label>
          <select {...register("type")} className={fieldClass}>
            {(Object.keys(PROJECT_WEIGHT) as WorkProjectType[]).map((t) => (
              <option key={t} value={t}>
                {PROJECT_TYPE_LABEL[t]} — {PROJECT_WEIGHT[t]}%
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium">Anggota tim</label>
          <div className="max-h-48 space-y-1 overflow-y-auto rounded-md border border-border p-2">
            {members.filter((m) => m.role !== "client").map((m) => {
              const exceeds = wouldExceed(m.id, type, projects);
              const current = utilizationOf(m.id, projects);
              return (
                <button
                  type="button"
                  key={m.id}
                  onClick={() => toggle(m.id)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors",
                    memberIds.includes(m.id) ? "bg-primary/10 text-primary" : "hover:bg-muted",
                  )}
                >
                  <Avatar name={m.name} size="sm" />
                  <span className="flex-1">{m.name}</span>
                  {exceeds && (
                    <span
                      className="flex items-center gap-1 text-xs font-medium text-danger"
                      title={`Sudah ${current}% — menambah project ini melewati cap 120%`}
                    >
                      <AlertTriangle className="h-3 w-3" /> overload
                    </span>
                  )}
                  <span className="text-xs text-muted-foreground tabular-nums">{current}%</span>
                  <input type="checkbox" readOnly checked={memberIds.includes(m.id)} />
                </button>
              );
            })}
          </div>
        </div>

        {formError && <p className="text-sm text-danger">{formError}</p>}

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>Batal</Button>
          <Button type="submit">Simpan project</Button>
        </div>
      </form>
    </Modal>
  );
}
