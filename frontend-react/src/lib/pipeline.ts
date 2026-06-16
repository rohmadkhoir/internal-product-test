import { differenceInCalendarDays } from "date-fns";
import type { Deal } from "@/types";

export const WON_STAGE = "s_won";
export const LOST_STAGE = "s_lost";
export const ROTTING_DAYS = 14;

/** Terminal stages are excluded from open-pipeline math. */
export const isClosed = (stageId: string) =>
  stageId === WON_STAGE || stageId === LOST_STAGE;

export const isOpen = (deal: Deal) => !isClosed(deal.stageId);

/** Aging / rotting signal (PRD §8.2) — open deal idle past the threshold. */
export function isRotting(deal: Deal): boolean {
  if (!isOpen(deal)) return false;
  return differenceInCalendarDays(new Date(), new Date(deal.lastActivityAt)) >
    ROTTING_DAYS;
}

export const openPipeline = (deals: Deal[]) =>
  deals.filter(isOpen).reduce((sum, d) => sum + d.amount, 0);

/** Probability-weighted forecast across open deals. */
export const weightedForecast = (deals: Deal[]) =>
  deals
    .filter(isOpen)
    .reduce((sum, d) => sum + (d.amount * d.probability) / 100, 0);

export const wonTotal = (deals: Deal[]) =>
  deals.filter((d) => d.stageId === WON_STAGE).reduce((s, d) => s + d.amount, 0);
