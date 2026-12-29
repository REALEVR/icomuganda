/** Dates that come round every year, so the page never goes stale. */
export const YEARLY_DATES = [
  {
    id: "imd",
    title: "International Museum Day",
    month: 5,
    day: 18,
    description: "Museums everywhere open up on the same day, led by ICOM. The Museum Fair is held in the days before it.",
    link: "https://icom.museum/en/international-museum-day-2/",
    linkLabel: "About International Museum Day",
  },
  {
    id: "martyrs-day",
    title: "Uganda Martyrs Day",
    month: 6,
    day: 3,
    description: "A national holiday and pilgrimage to the Namugongo shrines in Wakiso.",
    link: "https://ugandatourismboard.com/",
    linkLabel: "Uganda Tourism Board",
  },
];

/** The next time a yearly date falls, counted in Uganda's time zone. */
export function nextDate(month: number, day: number, now = new Date()) {
  const uganda = new Date(now.getTime() + 3 * 3_600_000);
  const today = Date.UTC(uganda.getUTCFullYear(), uganda.getUTCMonth(), uganda.getUTCDate());
  let date = Date.UTC(uganda.getUTCFullYear(), month - 1, day);
  if (date < today) date = Date.UTC(uganda.getUTCFullYear() + 1, month - 1, day);
  return { date: new Date(date), daysAway: Math.round((date - today) / 86_400_000) };
}
