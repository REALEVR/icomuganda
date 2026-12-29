import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";
import { photoSources } from "../data/photos";
import type { OpenStatus } from "../lib/openingHours";

interface PhotoProps {
  name: string;
  alt: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
  focus?: string;
  key?: string | number;
}

export function Photo({ name, alt, className, sizes = "(min-width: 1024px) 50vw, 100vw", eager, focus }: PhotoProps) {
  const { large, small } = photoSources(name);
  return (
    <img
      src={large}
      srcSet={`${small} 800w, ${large} 1800w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={cn("photo", className)}
      style={focus ? { objectPosition: focus } : undefined}
    />
  );
}

/** Opening line of every inner page. */
export function PageIntro({ title, children, back }: { title: ReactNode; children?: ReactNode; back?: { to: string; label: string } }) {
  return (
    <header className="wrap pt-32 pb-12 md:pt-44 md:pb-16">
      {back && <Link to={back.to} className="link mb-6 inline-flex min-h-11 items-center">← {back.label}</Link>}
      <h1 className="display display-xl max-w-[14ch]">{title}</h1>
      {children && <div className="lede mt-6 max-w-2xl text-slate md:mt-8">{children}</div>}
    </header>
  );
}

export function StatusText({ status, className }: { status: OpenStatus | null; className?: string }) {
  if (!status) return null;
  return (
    <span className={cn("inline-flex items-center gap-2 font-medium", status.open ? "text-[#0b6b3a]" : "text-slate", className)}>
      <span aria-hidden="true" className={cn("size-2.5 shrink-0 rounded-full border-2", status.open ? "border-[#0b8a49] bg-[#0b8a49]" : "border-slate")} />
      {status.text}
    </span>
  );
}

const STRANDS = ["var(--color-icom-light)", "var(--color-mist)", "var(--color-sky)", "#4a7fd6"];
const GAP = 9;

/**
 * The knot from the Museum Fair 2026 artwork: four bundles of thread that pass
 * over and under each other. Decorative, so hidden from screen readers.
 */
export function Weave({ className, reach = 700 }: { className?: string; reach?: number }) {
  const near = 0;
  const far = 50;
  const width = GAP * (STRANDS.length - 1);
  // Pinwheel: each bundle runs off in one direction from the knot.
  const bundles: { vertical: boolean; at: number; from: number; to: number }[] = [
    { vertical: true, at: near, from: -reach, to: far + width + 5 },
    { vertical: true, at: far, from: near - 5, to: reach },
    { vertical: false, at: near, from: near - 5, to: reach },
    { vertical: false, at: far, from: -reach, to: far + width + 5 },
  ];
  const line = (vertical: boolean, at: number, from: number, to: number, i: number, over?: boolean) => {
    const offset = at + i * GAP;
    const ends = vertical ? { x1: offset, x2: offset, y1: from, y2: to } : { y1: offset, y2: offset, x1: from, x2: to };
    return (
      <line
        key={`${vertical}-${at}-${i}-${over ? "o" : "u"}`}
        {...ends}
        pathLength={over ? undefined : 1}
        stroke={STRANDS[i]}
        strokeWidth={5.4}
        className={over ? "strand-over" : "strand"}
        style={over ? undefined : { animationDelay: `${i * 0.08}s` }}
      />
    );
  };
  const patch = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect className="strand-over" x={x - 5} y={y - 5} width={width + 10} height={width + 10} fill="var(--weave-ground, var(--color-icom-deep))" />
      {STRANDS.map((_, i) => line(true, x, y - 5, y + width + 5, i, true))}
    </g>
  );
  const cover = (x: number, y: number) => (
    <rect key={`c-${x}-${y}`} className="strand-over" x={x - 5} y={y - 5} width={width + 10} height={width + 10} fill="var(--weave-ground, var(--color-icom-deep))" />
  );
  return (
    <svg viewBox="-300 -300 600 600" aria-hidden="true" className={cn("pointer-events-none overflow-visible", className)}>
      <g transform="rotate(-45) translate(-38 -38)">
        {bundles.map((b) => STRANDS.map((_, i) => line(b.vertical, b.at, b.from, b.to, i)))}
        {patch(near, near)}
        {patch(far, far)}
        {[[near, far], [far, near]].map(([x, y]) => (
          <g key={`${x}/${y}`}>
            {cover(x, y)}
            {STRANDS.map((_, i) => line(false, y, x - 5, x + width + 5, i, true))}
          </g>
        ))}
      </g>
    </svg>
  );
}
