import type { DateText } from "./types";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** The current moment as a fractional year, e.g. March 2025 → 2025.1667. */
export function nowValue(d: Date = new Date()): number {
  return d.getFullYear() + d.getMonth() / 12;
}

/** "2023" or "2023-03" as a fractional year. null ("still going") means now. */
export function toNum(v: DateText | null | undefined, now: number): number {
  if (v == null || v === "now") return now;
  const p = String(v).split("-");
  return Number(p[0]) + ((Number(p[1]) || 1) - 1) / 12;
}

export function year(v: DateText | null | undefined): string {
  return v == null ? "now" : String(v).split("-")[0];
}

export function monthYear(v: DateText | null | undefined): string {
  if (v == null) return "now";
  const p = String(v).split("-");
  return p[1] ? MONTHS[Number(p[1]) - 1] + " " + p[0] : p[0];
}

export function pad(n: number): string {
  return n < 10 ? "0" + n : String(n);
}

export function roman(n: number): string {
  const map: [number, string][] = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  let out = "";
  for (const [v, s] of map) while (n >= v) { out += s; n -= v; }
  return out;
}

export type Tick = { left: number; label: string; end?: boolean };

/** Year ticks for a timeline running from `from` to `to`, ending in "Now". */
export function ticks(from: number, to: number, pos: (y: number) => number, endLabel = "Now"): Tick[] {
  const out: Tick[] = [];
  const first = Math.ceil(from), last = Math.floor(to);
  if (first !== from && pos(first) > 10) out.push({ left: 0, label: String(Math.floor(from)) });
  for (let y = first; y <= last; y++) {
    const left = pos(y);
    if (left > 92) continue; // leave room for the end label
    out.push({ left, label: String(y) });
  }
  out.push({ left: 100, label: endLabel, end: true });
  return out;
}
