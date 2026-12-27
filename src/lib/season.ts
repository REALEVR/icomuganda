/** Festive touches show from 1 December to 6 January, then take themselves down. */
export function isFestive(now = new Date()) {
  return now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 6);
}
