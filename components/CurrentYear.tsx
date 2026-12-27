"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** The © year: the build year in the HTML, today's year once the page loads. */
export default function CurrentYear({ buildYear }: { buildYear: number }) {
  return <>{useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => buildYear)}</>;
}
