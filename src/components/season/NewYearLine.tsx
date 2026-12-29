"use client";

import { useSyncExternalStore } from "react";
import { NEWYEAR, sydneyToday } from "@/lib/season";

const subscribe = () => () => {};
const DAY_MS = 86_400_000;

/** New Year line. Static pages can't know today's date, so the count is filled in on the client. */
export default function NewYearLine() {
  const today = useSyncExternalStore(subscribe, sydneyToday, () => null);
  const base = `Taking orders for ${NEWYEAR.year}`;

  if (!today) return <>{base}</>;
  if (today >= NEWYEAR.newYearsDay) return <>Happy New Year from KS Web &amp; Wear · {base}</>;

  const daysLeft = Math.round((Date.parse(NEWYEAR.newYearsDay) - Date.parse(today)) / DAY_MS);

  if (daysLeft === 1) return <>{NEWYEAR.year} starts tomorrow · {base}</>;
  return <>{daysLeft} days to {NEWYEAR.year} · {base}</>;
}
