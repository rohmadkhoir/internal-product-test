import { COMPANY } from "./company";
import { formatMoney } from "./currency";

/** Configurable alarm thresholds (PRD3 §15.5 — "threshold dapat dikonfigurasi"). */
export const ALARM_THRESHOLDS = {
  runwayMonths: 4,
  channelConcentrationPct: 90,
};

export type AlarmSeverity = "danger" | "warning";

export interface Alarm {
  id: string;
  severity: AlarmSeverity;
  title: string;
  detail: string;
  to?: string; // drill-down route
}

export interface AlarmContext {
  overdueArCount: number;
  overdueArIDR: number;
  overloadCount: number;
  overloadNames: string[];
  atRiskCount: number;
}

/** Build the executive alarm list from live roll-up + grounded company data. */
export function buildAlarms(ctx: AlarmContext): Alarm[] {
  const alarms: Alarm[] = [];

  if (COMPANY.runwayMonths < ALARM_THRESHOLDS.runwayMonths) {
    alarms.push({
      id: "runway",
      severity: "danger",
      title: "Runway pendek",
      detail: `Free cash ${formatMoney(COMPANY.freeCashIDR, "IDR")} ≈ ${COMPANY.runwayMonths} bulan (ambang ${ALARM_THRESHOLDS.runwayMonths}).`,
    });
  }

  if (COMPANY.channelConcentrationPct > ALARM_THRESHOLDS.channelConcentrationPct) {
    alarms.push({
      id: "concentration",
      severity: "danger",
      title: "Concentration risk",
      detail: `${COMPANY.channelConcentrationPct}% revenue dari ${COMPANY.dominantChannel} — diversifikasi channel (ambang ${ALARM_THRESHOLDS.channelConcentrationPct}%).`,
    });
  }

  if (ctx.overdueArIDR > 0) {
    alarms.push({
      id: "ar",
      severity: "warning",
      title: `AR overdue (${ctx.overdueArCount})`,
      detail: `${formatMoney(ctx.overdueArIDR, "IDR")} belum tertagih lewat jatuh tempo.`,
      to: "/invoices",
    });
  }

  if (ctx.overloadCount > 0) {
    alarms.push({
      id: "overload",
      severity: "warning",
      title: `PM/tim overload (${ctx.overloadCount})`,
      detail: `${ctx.overloadNames.join(", ")} >120% kapasitas.`,
      to: "/capacity",
    });
  }

  if (ctx.atRiskCount > 0) {
    alarms.push({
      id: "atrisk",
      severity: "warning",
      title: `Project at-risk (${ctx.atRiskCount})`,
      detail: "Ada project dengan task lewat deadline — eskalasi ke Lead PM/COO.",
      to: "/workspace/projects",
    });
  }

  return alarms;
}
