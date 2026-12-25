const FLAKE_COUNT = 18;

const flakes = Array.from({ length: FLAKE_COUNT }, (_, i) => {
  const left = (i / FLAKE_COUNT) * 100 + (i % 3) * 2;
  const duration = 12 + (i % 7) * 2.5;
  const delay = (i % 9) * -1.8;
  const size = 10 + (i % 4) * 4;
  const drift = (i % 2 === 0 ? 1 : -1) * (8 + (i % 5) * 4);
  return { id: i, left, duration, delay, size, drift };
});

export function HolidaySnow() {
  return (
    <div className="holiday-snow" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="holiday-snow__flake"
          style={{
            left: `${flake.left}%`,
            fontSize: `${flake.size}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            ["--drift" as string]: `${flake.drift}px`,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
