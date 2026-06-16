/** Web analytics (traffic). Source of truth in prod = Google Analytics (backend);
 *  here it is a manual/mock monthly entry surface that feeds the Owner Dashboard. */

export interface TrafficEntry {
  id: string;
  month: string; // "YYYY-MM"
  visits: number;
  uniqueUsers: number;
}
