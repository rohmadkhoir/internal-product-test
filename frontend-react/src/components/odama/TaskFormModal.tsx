import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Modal, Input, Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { todayWIB } from "@/lib/checkin";
import { useOdamaStore } from "@/stores/odamaDataStore";
import { useWorkProjects } from "@/hooks/useOdama";
import { members } from "@/fixtures/odama";
import type { WorkPriority, WorkTask } from "@/types/odama";

interface FormValues {
  title: string;
  brief: string;
  technicalSpec: string;
  projectId: string;
  startDate: string;
  deadline: string;
  priority: WorkPriority;
}

const schema = z.object({
  title: z.string().min(1, "Judul wajib"),
  projectId: z.string().min(1, "Pilih project"),
  deadline: z.string().min(1, "Deadline wajib"),
  assigneeIds: z.array(z.string()).min(1, "Pilih minimal satu assignee"),
});

const fieldClass =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function TaskFormModal({
  open,
  onClose,
  presetProjectId,
  task,
}: {
  open: boolean;
  onClose: () => void;
  presetProjectId?: string;
  task?: WorkTask;
}) {
  const addTask = useOdamaStore((s) => s.addTask);
  const updateTask = useOdamaStore((s) => s.updateTask);
  const { data: projects } = useWorkProjects();
  const { register, handleSubmit, watch, reset, formState: { errors } } =
    useForm<FormValues>({
      defaultValues: {
        priority: "medium",
        projectId: presetProjectId ?? "",
        startDate: todayWIB(),
      },
    });
  const [assignees, setAssignees] = useState<string[]>([]);
  const [formError, setFormError] = useState<string | null>(null);

  // Prefill when editing (or reset for create) each time the modal opens.
  useEffect(() => {
    if (!open) return;
    if (task) {
      reset({
        title: task.title,
        brief: task.brief,
        technicalSpec: task.technicalSpec ?? "",
        projectId: task.projectId,
        startDate: task.startDate,
        deadline: task.deadline,
        priority: task.priority,
      });
      setAssignees(task.assigneeIds);
    } else {
      reset({ title: "", brief: "", technicalSpec: "", projectId: presetProjectId ?? "", startDate: todayWIB(), deadline: "", priority: "medium" });
      setAssignees([]);
    }
    setFormError(null);
  }, [open, task, presetProjectId, reset]);

  const projectId = watch("projectId");
  const project = projects.find((p) => p.id === projectId);
  const projectMembers = members.filter((m) =>
    project?.memberIds.includes(m.id),
  );

  const toggle = (id: string) =>
    setAssignees((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));

  const onValid = (v: FormValues) => {
    const parsed = schema.safeParse({ ...v, assigneeIds: assignees });
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Periksa kembali isian.");
      return;
    }
    const payload = {
      title: v.title,
      brief: v.brief,
      technicalSpec: v.technicalSpec.trim() || undefined,
      assigneeIds: assignees,
      projectId: v.projectId,
      startDate: v.startDate,
      deadline: v.deadline,
      priority: v.priority,
    };
    if (task) updateTask(task.id, payload);
    else addTask(payload);
    reset();
    setAssignees([]);
    setFormError(null);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={task ? "Edit task" : "Task baru"}>
      <form onSubmit={handleSubmit(onValid)} className="space-y-3">
        <Field label="Judul" error={errors.title?.message}>
          <Input {...register("title", { required: true })} placeholder="Nama task" />
        </Field>

        <Field label="Brief">
          <textarea
            {...register("brief")}
            className="min-h-20 w-full rounded-md border border-input bg-background p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            placeholder="Konteks task…"
          />
        </Field>

        <Field label="Technical spec (opsional, dev/PM)">
          <Input {...register("technicalSpec")} placeholder="Spesifikasi teknis…" />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Project" error={errors.projectId?.message}>
            <select
              {...register("projectId", { required: true })}
              disabled={!!presetProjectId}
              className={cn(fieldClass, "disabled:opacity-60")}
            >
              <option value="">— Pilih —</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </Field>
          <Field label="Prioritas">
            <select {...register("priority")} className={fieldClass}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Mulai">
            <Input type="date" {...register("startDate")} />
          </Field>
          <Field label="Deadline" error={errors.deadline?.message}>
            <Input type="date" {...register("deadline", { required: true })} />
          </Field>
        </div>

        <Field label="Assignee">
          {project ? (
            <div className="flex flex-wrap gap-1.5">
              {projectMembers.map((m) => (
                <button
                  type="button"
                  key={m.id}
                  onClick={() => toggle(m.id)}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-xs transition-colors",
                    assignees.includes(m.id)
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:bg-muted",
                  )}
                >
                  {m.name}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">Pilih project dulu.</p>
          )}
        </Field>

        {formError && <p className="text-sm text-danger">{formError}</p>}

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>Batal</Button>
          <Button type="submit">Simpan task</Button>
        </div>
      </form>
    </Modal>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium">{label}</label>
      {children}
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
}
