import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NoAccessNotice } from "@/components/NoAccessNotice";
import { ObjectiveFormModal } from "@/components/manage/ObjectiveFormModal";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Avatar,
  Badge,
  Button,
  Input,
  Tabs,
  DataTable,
  ConfirmDialog,
  type TabItem,
  type Column,
} from "@/components/ui";
import { usePerformanceStore } from "@/stores/performanceDataStore";
import { useWorkspaceStore } from "@/stores/workspaceStore";
import { canView, isManagerRole } from "@/lib/permissions";
import { kpiResults } from "@/fixtures/performance";
import { memberById } from "@/fixtures/odama";
import type { KeyResult, KPIResult, OKR } from "@/types/performance";

const TABS: TabItem[] = [
  { value: "okr", label: "OKR" },
  { value: "kpi", label: "KPI" },
];

function krProgress(kr: KeyResult): number {
  if (kr.lowerIsBetter) {
    if (kr.current <= kr.target) return 100;
    return kr.target === 0 ? 0 : Math.round((kr.target / kr.current) * 100);
  }
  return kr.target === 0 ? 100 : Math.min(Math.round((kr.current / kr.target) * 100), 100);
}

export function PerformancePage() {
  const role = useWorkspaceStore((s) => s.member.role);
  const okrs = usePerformanceStore((s) => s.okrs);
  const updateKR = usePerformanceStore((s) => s.updateKR);
  const deleteObjective = usePerformanceStore((s) => s.deleteObjective);
  const [tab, setTab] = useState("okr");
  const [formOpen, setFormOpen] = useState(false);
  const [delFor, setDelFor] = useState<OKR | null>(null);

  if (!canView(role, "people")) return <NoAccessNotice message="Performance hanya untuk manajer & HR." />;

  const canEdit = isManagerRole(role) || role === "hr";

  // Monthly review packet (auto-generated)
  const allKRs = okrs.flatMap((o) => o.keyResults);
  const atRisk = allKRs.filter((k) => krProgress(k) < 60).length;
  const onTrack = allKRs.length - atRisk;

  const kpiColumns: Column<KPIResult>[] = [
    {
      key: "emp",
      header: "Karyawan",
      render: (k) => {
        const m = memberById(k.employeeId);
        return m ? (
          <span className="flex items-center gap-2">
            <Avatar name={m.name} size="sm" /> {m.name}
          </span>
        ) : "—";
      },
    },
    { key: "metric", header: "Metrik", render: (k) => k.metric },
    { key: "value", header: "Nilai", render: (k) => `${k.value} ${k.unit}` },
    { key: "period", header: "Periode", render: (k) => k.period },
  ];

  return (
    <>
      <PageHeader
        title="Performance"
        description="OKR & KPI — rekap otomatis dari data."
        actions={canEdit && tab === "okr" ? <Button onClick={() => setFormOpen(true)}><Plus className="h-4 w-4" /> Tambah OKR</Button> : undefined}
      />

      <Card className="mb-4">
        <CardContent className="flex flex-wrap items-center gap-4 p-4 text-sm">
          <span className="font-medium">Monthly review packet:</span>
          <Badge variant="success">{onTrack} KR on-track</Badge>
          <Badge variant={atRisk > 0 ? "danger" : "neutral"}>{atRisk} KR at-risk</Badge>
          <span className="text-muted-foreground">· {okrs.length} OKR · periode Q2 2026</span>
        </CardContent>
      </Card>

      <Tabs items={TABS} value={tab} onChange={setTab} className="mb-4" />

      {tab === "okr" ? (
        <div className="space-y-4">
          {okrs.map((okr) => {
            const owner = memberById(okr.ownerId);
            const objProgress = okr.keyResults.length
              ? Math.round(okr.keyResults.reduce((s, k) => s + krProgress(k), 0) / okr.keyResults.length)
              : 0;
            return (
              <Card key={okr.id}>
                <CardHeader className="flex-row items-center justify-between">
                  <CardTitle className="text-base">{okr.objective}</CardTitle>
                  <div className="flex items-center gap-2">
                    {owner && <span className="flex items-center gap-1.5 text-xs text-muted-foreground"><Avatar name={owner.name} size="sm" /> {owner.name}</span>}
                    <Badge variant={objProgress >= 60 ? "success" : "warning"}>{objProgress}%</Badge>
                    {canEdit && <Button size="icon" variant="ghost" onClick={() => setDelFor(okr)} aria-label="Hapus OKR"><Trash2 className="h-4 w-4" /></Button>}
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {okr.keyResults.map((kr) => {
                    const p = krProgress(kr);
                    return (
                      <div key={kr.id} className="flex flex-col gap-1.5 tablet:flex-row tablet:items-center">
                        <span className="w-64 shrink-0 text-sm">{kr.name}</span>
                        <div className="flex-1">
                          <div className="h-2 overflow-hidden rounded-full bg-muted">
                            <div className={p >= 60 ? "h-full rounded-full bg-success" : "h-full rounded-full bg-warning"} style={{ width: `${p}%` }} />
                          </div>
                        </div>
                        <div className="flex w-40 shrink-0 items-center gap-2 text-xs text-muted-foreground">
                          {canEdit ? (
                            <Input
                              type="number"
                              className="h-7 w-16"
                              value={kr.current}
                              onChange={(e) => updateKR(okr.id, kr.id, Number(e.target.value))}
                            />
                          ) : (
                            <span className="tabular-nums">{kr.current}</span>
                          )}
                          / {kr.target} {kr.unit}
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <DataTable columns={kpiColumns} rows={kpiResults} getRowId={(k) => k.id} />
      )}

      <ObjectiveFormModal open={formOpen} onClose={() => setFormOpen(false)} />
      <ConfirmDialog
        open={!!delFor}
        onClose={() => setDelFor(null)}
        onConfirm={() => { if (delFor) deleteObjective(delFor.id); setDelFor(null); }}
        title="Hapus OKR?"
        message={delFor ? `"${delFor.objective}" akan dihapus.` : ""}
      />
    </>
  );
}
