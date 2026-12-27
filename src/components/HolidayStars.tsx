import { isFestive } from "../lib/season";

const STARS = [
  { left: "6%", size: 22, seconds: 19, delay: 0 },
  { left: "17%", size: 14, seconds: 25, delay: -9 },
  { left: "29%", size: 26, seconds: 22, delay: -15 },
  { left: "41%", size: 16, seconds: 28, delay: -4 },
  { left: "55%", size: 20, seconds: 24, delay: -19 },
  { left: "68%", size: 14, seconds: 20, delay: -12 },
  { left: "80%", size: 24, seconds: 27, delay: -2 },
  { left: "92%", size: 16, seconds: 23, delay: -17 },
];

/** Woven palm-leaf stars that drift down the opening view over Christmas. */
export function HolidayStars() {
  if (!isFestive()) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {STARS.map((star) => (
        <svg
          key={star.left}
          viewBox="0 0 40 40"
          width={star.size}
          height={star.size}
          className="holiday-star absolute top-0 opacity-90"
          style={{ left: star.left, animationDuration: `${star.seconds}s`, animationDelay: `${star.delay}s` }}
        >
          <path d="M20 0l4 11 10-5-5 10 11 4-11 4 5 10-10-5-4 11-4-11-10 5 5-10-11-4 11-4-5-10 10 5z" fill="#f7e4c3" />
          <path d="M20 9v22M9 20h22M13 13l14 14M27 13L13 27" stroke="#8a6a2f" strokeWidth="1.2" />
        </svg>
      ))}
    </div>
  );
}
