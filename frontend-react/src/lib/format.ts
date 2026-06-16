import { format, formatDistanceToNow } from "date-fns";

export function formatCurrency(value: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatDate(date: string | Date, pattern = "MMM d, yyyy"): string {
  return format(typeof date === "string" ? new Date(date) : date, pattern);
}

export function fromNow(date: string | Date): string {
  return formatDistanceToNow(typeof date === "string" ? new Date(date) : date, {
    addSuffix: true,
  });
}

export function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
