import { useState } from "react";
import { FAIR_OBJECTS } from "../data/objects";
import { photoSources } from "../data/photos";
import { cn } from "../lib/utils";
import { Basket } from "./Basket";
import { Photo } from "./ui";

/** Choose an object from the fair and look at it up close. */
export function FairObjects() {
  const [current, setCurrent] = useState(FAIR_OBJECTS[0]);

  return (
    <section
      className="slab on-dark bg-icom text-white lg:grid lg:min-h-[44rem] lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)]"
    >
      <Basket points={16} className="absolute -bottom-64 -left-64 -z-10 size-[56rem] text-[#3f78cc] opacity-40" />
      <div className="flex flex-col justify-between gap-10 px-5 pt-12 pb-10 sm:px-8 lg:py-16 lg:pr-10 lg:pl-[max(3rem,calc((100vw-1440px)/2+3rem))]">
        <div>
          <h2 className="display display-lg">The things Uganda kept</h2>
          <p className="lede mt-6 max-w-[34ch] lg:mt-8">
            Typewriters, gourds, coins and cameras, all shown at our Museum Fairs. Pick one to look closer.
          </p>
        </div>
        <div className="hidden lg:block"><ObjectPicker current={current.id} onPick={setCurrent} /></div>
      </div>

      <figure className="relative h-[78vw] max-h-[34rem] sm:h-[60vw] lg:h-auto lg:max-h-none">
        <Photo
          key={current.id}
          name={current.photo}
          alt={current.alt}
          focus={current.focus}
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-in absolute inset-0 rounded-none"
        />
        <figcaption aria-live="polite" className="glass absolute bottom-5 left-5 z-20 max-w-[min(19rem,calc(100%-7rem))] rounded-[1.25rem] px-5 py-4 text-ink sm:left-8 lg:bottom-16 lg:-left-6">
          <strong className="display display-sm block">{current.name}</strong>
          <span className="mt-1 block text-base leading-snug">{current.note}</span>
        </figcaption>
      </figure>
      <div className="px-5 py-6 sm:px-8 lg:hidden"><ObjectPicker current={current.id} onPick={setCurrent} /></div>
    </section>
  );
}

function ObjectPicker({ current, onPick }: { current: string; onPick: (object: (typeof FAIR_OBJECTS)[number]) => void }) {
  return (
    <div role="group" aria-label="Choose an object to look at" className="no-scrollbar -m-1 flex gap-2.5 overflow-x-auto p-1">
      {FAIR_OBJECTS.map((object) => (
        <button
          key={object.id}
          type="button"
          onClick={() => onPick(object)}
          aria-pressed={object.id === current}
          aria-label={object.name}
          className={cn(
            "size-14 shrink-0 overflow-hidden rounded-md border-2 transition sm:size-16",
            object.id === current ? "border-white" : "border-transparent opacity-75 hover:opacity-100",
          )}
        >
          <img src={photoSources(object.photo).small} alt="" loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: object.focus }} />
        </button>
      ))}
    </div>
  );
}
