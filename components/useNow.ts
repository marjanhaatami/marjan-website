import { useSyncExternalStore } from "react";
import { nowValue } from "@/lib/dates";

const subscribe = () => () => {};

/**
 * "Now" as a fractional year. The static HTML is built with the build date
 * (`buildNow`); once the page loads in the browser it switches to today, so
 * the timelines keep growing without a rebuild.
 */
export function useNow(buildNow: number): number {
  return useSyncExternalStore(subscribe, () => nowValue(), () => buildNow);
}
