import { SITE_CONFIG } from "./constants";

// Christmas theme. The root layout sets html[data-season="xmas"] while activeSeason() returns "xmas",
// and everything festive (src/styles/season.css, src/components/season/) hangs off that.
// Dates are Sydney calendar dates. The site is static, so the layout also ships a one-line
// guard that drops the attribute after `end` without needing a redeploy.
export const XMAS = {
  start: "2026-12-01",
  end: "2026-12-26",
  // Last day to order for pickup before Christmas: 4 business days ahead of Thu 24 Dec.
  orderCutoff: "2026-12-18",
  cutoffLabel: "Fri 18 Dec",
  christmasDay: "2026-12-25",
};

export const sydneyToday = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Australia/Sydney" }).format(new Date());

// New Year theme. Same mechanism as Christmas, with html[data-season="newyear"].
export const NEWYEAR = {
  start: "2026-12-27",
  end: "2027-01-10",
  newYearsDay: "2027-01-01",
  year: "2027",
};

export type Season = "xmas" | "newyear";

export const SEASON_END: Record<Season, string> = { xmas: XMAS.end, newyear: NEWYEAR.end };

/** Which seasonal theme is on today (Sydney), if any. Evaluated at build time. */
export const activeSeason = (): Season | null => {
  const today = sydneyToday();
  if (today >= XMAS.start && today <= XMAS.end) return "xmas";
  if (today >= NEWYEAR.start && today <= NEWYEAR.end) return "newyear";
  return null;
};

export const newYearWaLink = (idea: string) =>
  `${SITE_CONFIG.whatsappLink}?text=${encodeURIComponent(
    `Hi! I'd like a quote for shirts for ${NEWYEAR.year} (${idea}). Can you help?`
  )}`;

export const NEWYEAR_IDEAS = [
  {
    to: "The business",
    title: "New year, new uniforms",
    body: "Your logo on fresh staff tees before everyone is back at work. Message us for 10+ pricing.",
    idea: "staff uniforms",
  },
  {
    to: "The team",
    title: "Kit for the new season",
    body: "Matching shirts with a name and number on every back. Mix sizes in the same order.",
    idea: "team shirts for the new season",
  },
  {
    to: "The big birthday",
    title: "Turning 30, 40 or 50",
    body: "Their face, their year, the whole party in the same shirt. Minimum is 2 shirts.",
    idea: "birthday shirts",
  },
  {
    to: "The summer trip",
    title: "Holiday crew tees",
    body: "One design for the road trip or the family getaway. Easy to spot each other in the photos.",
    idea: "matching tees for a trip",
  },
];

export const xmasWaLink =(idea: string) =>
  `${SITE_CONFIG.whatsappLink}?text=${encodeURIComponent(
    `Hi! I'd like a quote for Christmas shirts (${idea}). Can you help?`
  )}`;

export const XMAS_IDEAS = [
  {
    to: "The family",
    title: "Matching family tees",
    body: "One design for the Christmas morning photo. Mix sizes in the same order.",
    idea: "matching family tees",
  },
  {
    to: "The office",
    title: "Work Christmas party",
    body: "Your logo, or this year's in-joke, on the whole team. Message us for 10+ pricing.",
    idea: "work Christmas party",
  },
  {
    to: "Secret Santa",
    title: "The gift nobody re-gifts",
    body: "Their catchphrase, their dog, their footy tips record. Minimum is 2 shirts, so make one for yourself.",
    idea: "Secret Santa gift",
  },
  {
    to: "The backyard XI",
    title: "Boxing Day cricket",
    body: "Team shirts with a name and number on every back. Bragging rights not included.",
    idea: "Boxing Day cricket team shirts",
  },
];
