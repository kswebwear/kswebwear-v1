"use client";

import { useSyncExternalStore } from "react";
import { XMAS, sydneyToday } from "@/lib/season";

const subscribe = () => () => {};
const DAY_MS = 86_400_000;

/** Order cutoff line. Static pages can't know today's date, so the count is filled in on the client. */
export default function XmasCountdown() {
  const today = useSyncExternalStore(subscribe, sydneyToday, () => null);
  const base = `Order by ${XMAS.cutoffLabel} for pickup before Christmas`;

  if (!today) return <>{base}</>;
  if (today >= XMAS.christmasDay) return <>Merry Christmas from KS Web &amp; Wear</>;

  const daysLeft = Math.round((Date.parse(XMAS.orderCutoff) - Date.parse(today)) / DAY_MS);

  if (daysLeft < 0) return <>Christmas cutoff has passed. Message us and we&rsquo;ll tell you straight if we can still make it</>;
  if (daysLeft === 0) return <>Last day for Christmas orders. Message us today</>;
  if (daysLeft === 1) return <>{base} · ends tomorrow</>;
  return <>{base} · {daysLeft} days left</>;
}
