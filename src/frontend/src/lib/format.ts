import type { Timestamp } from "../types";

export function formatKickoffTime(ts: Timestamp): string {
  const date = new Date(Number(ts));
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function formatDate(ts: Timestamp): string {
  const date = new Date(Number(ts));
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatProbability(pct: bigint): string {
  return `${Number(pct)}%`;
}

export function isSameDay(ts: Timestamp, date: Date): boolean {
  const d = new Date(Number(ts));
  return (
    d.getFullYear() === date.getFullYear() &&
    d.getMonth() === date.getMonth() &&
    d.getDate() === date.getDate()
  );
}

export function isThisWeek(ts: Timestamp): boolean {
  const now = new Date();
  const d = new Date(Number(ts));
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 7);
  return d >= startOfWeek && d < endOfWeek;
}

export function isPast(ts: Timestamp): boolean {
  const d = new Date(Number(ts));
  return d < new Date();
}

export function isUpcoming(ts: Timestamp): boolean {
  const d = new Date(Number(ts));
  const now = new Date();
  return d > now;
}
