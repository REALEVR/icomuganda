import type { Museum } from "../data/museums";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export interface OpenStatus {
  open: boolean;
  text: string;
}

const toMinutes = (time: string) => {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;
  return ((Number(match[1]) % 12) + (/PM/i.test(match[3]) ? 12 : 0)) * 60 + Number(match[2]);
};

const formatTime = (minutes: number) => {
  const hour = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `${hour % 12 || 12}${rest ? `:${String(rest).padStart(2, "0")}` : ""}${hour < 12 ? "am" : "pm"}`;
};

/** Which days (0 = Sunday) a line such as "Tuesday - Sunday" or "Weekdays" covers. */
const daysCovered = (label: string): number[] => {
  if (/weekdays/i.test(label)) return [1, 2, 3, 4, 5];
  const [from, to] = label.split(/\s*[-–]\s*/).map((day) => DAYS.findIndex((d) => d.toLowerCase() === day.trim().toLowerCase()));
  if (from < 0) return [];
  if (to === undefined) return [from];
  if (to < 0) return [];
  const days = [from];
  for (let day = from; day !== to; ) days.push((day = (day + 1) % 7));
  return days;
};

/** A museum's status line: its notice if it has one, otherwise worked out from its hours. */
export function museumStatus(museum: Museum): OpenStatus | null {
  return museum.notice ? { open: false, text: museum.notice } : openStatus(museum.operatingHours);
}

/** Open or closed right now in Uganda, or null when the hours can't be read. */
export function openStatus(hours: Museum["operatingHours"] | undefined, now = new Date()): OpenStatus | null {
  if (!hours?.length) return null;
  if (hours.some((h) => /24\/7/.test(h.hours))) return { open: true, text: "Always open online" };

  const week: ({ from: number; to: number } | undefined)[] = [];
  for (const line of hours) {
    const [from, to] = line.hours.split(/\s*[-–]\s*/).map(toMinutes);
    if (from == null || to == null) continue;
    for (const day of daysCovered(line.day)) week[day] = { from, to };
  }
  if (!week.some(Boolean)) return null;

  // Uganda is UTC+3 all year, wherever the visitor's own clock is set.
  const uganda = new Date(now.getTime() + 3 * 3_600_000);
  const today = uganda.getUTCDay();
  const minutes = uganda.getUTCHours() * 60 + uganda.getUTCMinutes();

  const hoursToday = week[today];
  if (hoursToday && minutes >= hoursToday.from && minutes < hoursToday.to) {
    return { open: true, text: `Open now, until ${formatTime(hoursToday.to)}` };
  }
  if (hoursToday && minutes < hoursToday.from) return { open: false, text: `Opens today at ${formatTime(hoursToday.from)}` };
  for (let ahead = 1; ahead <= 7; ahead++) {
    const next = week[(today + ahead) % 7];
    if (next) return { open: false, text: `Closed. Opens ${ahead === 1 ? "tomorrow" : DAYS[(today + ahead) % 7]} at ${formatTime(next.from)}` };
  }
  return null;
}
