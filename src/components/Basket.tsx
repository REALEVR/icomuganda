import { cn } from "../lib/utils";

/** Rings per block: how wide each star point is, from the centre outwards (0 to 1). */
const COILS = [0, 0, 1, 1, 0, 0.86, 0.7, 0.54, 0.38, 0.22, 0, 1, 0, 0.2, 0.36, 0.52, 0.68, 0.84, 0, 1, 1, 0, 0.8, 0.62, 0.44, 0.26, 0];
const PITCH = 11;

/**
 * A coiled basket seen from above, like the ones woven across Uganda from raffia
 * and banana fibre: a spiral of rings, with stars that widen and narrow coil by coil.
 * Drawn in the current text colour. Decorative, so hidden from screen readers.
 */
export function Basket({ className, points = 12 }: { className?: string; points?: number }) {
  const size = COILS.length * PITCH + 8;
  return (
    <svg viewBox={`${-size} ${-size} ${size * 2} ${size * 2}`} aria-hidden="true" className={cn("pointer-events-none", className)} fill="none">
      {COILS.map((width, i) => {
        const r = (i + 0.7) * PITCH;
        // Later blocks sit between the points of the ones before, as weavers do.
        const turn = i > 12 ? 0.5 : 0;
        return (
          <g key={i} className="coil" style={{ animationDelay: `${i * 0.03}s` }}>
            <circle r={r} stroke="currentColor" strokeOpacity={0.28} strokeWidth={PITCH - 2.5} />
            {width > 0 && (
              <circle
                r={r}
                pathLength={points}
                stroke="currentColor"
                strokeWidth={PITCH - 2.5}
                strokeDasharray={width === 1 ? undefined : `${width} ${1 - width}`}
                strokeDashoffset={width / 2 + turn}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Two baskets on pale blue, fixed behind every page so the glass has something to show. */
export function Backdrop() {
  return (
    <div aria-hidden="true" className="backdrop">
      <Basket className="absolute -top-[14vmax] -right-[16vmax] size-[62vmax] text-[#c3d5f1]" />
      <Basket points={16} className="absolute -bottom-[22vmax] -left-[20vmax] size-[58vmax] text-[#ccdcf4]" />
    </div>
  );
}
