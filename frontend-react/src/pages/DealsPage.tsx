import { useState } from "react";
import { Search } from "lucide-react";
import { DealCard } from "@/components/pipeline/DealCard";
import { DealEditModal } from "@/components/pipeline/DealEditModal";
import { ForecastWidget } from "@/components/pipeline/ForecastWidget";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Avatar,
  Input,
  DataTable,
  EmptyState,
  LoadingState,
  ErrorState,
  type Column,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { useDeals, usePipelines } from "@/hooks/useCrm";
import { useDealsStore } from "@/stores/dealsDataStore";
import { formatCurrency, formatDate } from "@/lib/format";
import { isRotting } from "@/lib/pipeline";
import { companyById, userById } from "@/fixtures";
import type { Deal, Stage } from "@/types";
import type { PipelineView } from "@/pages/PipelinePage";

export function DealsPage({ view = "board" }: { view?: PipelineView }) {
  const { data: deals, loading, error } = useDeals();
  const { data: pipelines } = usePipelines();
  const setDealStage = useDealsStore((s) => s.setDealStage);
  const [editDeal, setEditDeal] = useState<Deal | null>(null);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;

  const stages = pipelines[0]?.stages ?? [];
  const move = (dealId: string, stage: Stage) => setDealStage(dealId, stage.id, stage.probability);

  return (
    <>
      <p className="mb-3 text-sm text-muted-foreground">
        Deal lahir saat Lead di-<span className="font-medium">Qualified</span>. Klik kartu untuk
        edit/hapus, geser antar stage; deal idle ditandai 🔥. <span className="font-medium">Closed
        Won</span> = jadi client → memicu Project + draft DP invoice.
      </p>

      {view === "board" ? (
        <div className="grid grid-cols-1 gap-6 desktop:grid-cols-4">
          <div className="desktop:col-span-3">
            <Board deals={deals} stages={stages} onMove={move} onOpen={setEditDeal} />
          </div>
          <div className="desktop:col-span-1">
            <ForecastWidget deals={deals} />
          </div>
        </div>
      ) : (
        <ListView deals={deals} stages={stages} onOpen={setEditDeal} />
      )}

      <DealEditModal open={!!editDeal} onClose={() => setEditDeal(null)} deal={editDeal ?? undefined} />
    </>
  );
}

function Board({
  deals,
  stages,
  onMove,
  onOpen,
}: {
  deals: Deal[];
  stages: Stage[];
  onMove: (dealId: string, stage: Stage) => void;
  onOpen: (d: Deal) => void;
}) {
  const [dragId, setDragId] = useState<string | null>(null);

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {stages.map((stage) => {
        const stageDeals = deals.filter((d) => d.stageId === stage.id);
        const total = stageDeals.reduce((s, d) => s + d.amount, 0);
        return (
          <div
            key={stage.id}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => {
              if (dragId) onMove(dragId, stage);
              setDragId(null);
            }}
            className="w-72 shrink-0"
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="text-sm font-medium">{stage.name}</span>
              <span className="text-xs text-muted-foreground">{formatCurrency(total)}</span>
            </div>
            <div className="min-h-24 space-y-2 rounded-lg bg-muted/40 p-2">
              {stageDeals.length === 0 && (
                <p className="px-2 py-6 text-center text-xs text-muted-foreground">Drop here</p>
              )}
              {stageDeals.map((deal) => (
                <div
                  key={deal.id}
                  draggable
                  onDragStart={() => setDragId(deal.id)}
                  onDragEnd={() => setDragId(null)}
                >
                  <div className="cursor-pointer" onClick={() => onOpen(deal)}>
                    <DealCard deal={deal} />
                  </div>
                  {/* Keyboard-accessible alternative to drag (WCAG 2.1.1) */}
                  <select
                    aria-label={`Pindahkan ${deal.name} ke stage lain`}
                    value={deal.stageId}
                    onChange={(e) => {
                      const next = stages.find((s) => s.id === e.target.value);
                      if (next) onMove(deal.id, next);
                    }}
                    className="mt-1 h-7 w-full rounded-md border border-input bg-background px-2 text-xs text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {stages.map((s) => (
                      <option key={s.id} value={s.id}>↦ {s.name}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const fieldCls = "h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function ListView({ deals, stages, onOpen }: { deals: Deal[]; stages: Stage[]; onOpen: (d: Deal) => void }) {
  const stageName = (id: string) => stages.find((s) => s.id === id)?.name ?? id;
  const [q, setQ] = useState("");
  const [stageId, setStageId] = useState("all");

  const term = q.trim().toLowerCase();
  const rows = deals.filter((d) => {
    if (stageId !== "all" && d.stageId !== stageId) return false;
    if (!term) return true;
    return d.name.toLowerCase().includes(term) || (companyById(d.companyId)?.name ?? "").toLowerCase().includes(term);
  });

  const columns: Column<Deal>[] = [
    {
      key: "name",
      header: "Deal",
      sortable: true,
      sortValue: (d) => d.name,
      render: (d) => (
        <div className="flex items-center gap-2">
          {isRotting(d) && <span title="Idle">🔥</span>}
          <div>
            <p className="font-medium">{d.name}</p>
            <p className="text-xs text-muted-foreground">{companyById(d.companyId)?.name}</p>
          </div>
        </div>
      ),
    },
    { key: "stage", header: "Stage", sortable: true, sortValue: (d) => stageName(d.stageId), render: (d) => stageName(d.stageId) },
    { key: "amount", header: "Amount", sortable: true, sortValue: (d) => d.amount, render: (d) => formatCurrency(d.amount) },
    { key: "probability", header: "Prob.", sortable: true, sortValue: (d) => d.probability, render: (d) => `${d.probability}%` },
    { key: "close", header: "Close date", sortable: true, sortValue: (d) => d.closeDate, render: (d) => formatDate(d.closeDate) },
    {
      key: "owner",
      header: "Owner",
      sortable: true,
      sortValue: (d) => userById(d.ownerId)?.name ?? "",
      render: (d) => {
        const owner = userById(d.ownerId);
        return owner ? (
          <span className="flex items-center gap-2">
            <Avatar name={owner.name} size="sm" /> {owner.name}
          </span>
        ) : null;
      },
    },
    {
      key: "lifecycle",
      header: "Lifecycle",
      render: (d) => <StatusBadge status={d.lifecycleStage} />,
    },
  ];

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative min-w-48 flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari deal / company…" className="pl-8" />
        </div>
        <select className={cn(fieldCls)} value={stageId} onChange={(e) => setStageId(e.target.value)} aria-label="Filter stage">
          <option value="all">Semua stage</option>
          {stages.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        getRowId={(d) => d.id}
        onRowClick={onOpen}
        empty={<EmptyState title="Tidak ada deal" description="Ubah filter atau pencarian." />}
        pageSize={12}
        selectable
        csvFilename="deals"
        csvColumns={[
          { header: "Deal", value: (d) => d.name },
          { header: "Company", value: (d) => companyById(d.companyId)?.name ?? "" },
          { header: "Stage", value: (d) => stageName(d.stageId) },
          { header: "Amount", value: (d) => d.amount },
          { header: "Probability", value: (d) => `${d.probability}%` },
          { header: "Close date", value: (d) => formatDate(d.closeDate) },
          { header: "Owner", value: (d) => userById(d.ownerId)?.name ?? "" },
          { header: "Lifecycle", value: (d) => d.lifecycleStage },
        ]}
      />
    </>
  );
}
