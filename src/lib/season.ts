import { SITE_CONFIG } from "./constants";

// Christmas theme. The root layout sets html[data-season="xmas"] while xmasActive() is true,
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

export const xmasActive = () => {
  const today = sydneyToday();
  return today >= XMAS.start && today <= XMAS.end;
};

export const xmasWaLink = (idea: string) =>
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
