import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { SEO } from "../components/SEO";
import { PageIntro } from "../components/ui";
import sizes from "../data/photos.json"; // [width, height] of each photo in public/gallery

const PAGE = 36;
const photos = sizes.map(([width, height], i) => ({ width, height, src: `/gallery/${String(i + 1).padStart(3, "0")}` }));

export function MediaGallery() {
  const [count, setCount] = useState(PAGE);
  const [current, setCurrent] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const step = (by: number) => setCurrent((i) => (i + by + photos.length) % photos.length);
  const origin = typeof window !== "undefined" ? window.location.origin : "";

  return (
    <>
      <SEO
        title="Photo gallery: the Museum Fairs | ICOM Uganda"
        description={`${photos.length} photographs from ICOM Uganda's Museum Fair, and film from the 2026 fair.`}
        breadcrumbs={[{ name: "Home", url: origin }, { name: "Photo gallery", url: `${origin}/media` }]}
      />
      <PageIntro title="Photo gallery">
        <p>{photos.length} photographs from the first Museum Fair, and a short film from 2026.</p>
      </PageIntro>

      <div className="wrap pb-16">
        <video src="/museumfair-2026.mp4.36.27%20PM.mp4" poster="/museumfair-2026-poster.jpg" controls playsInline preload="none" aria-label="Short film from Museum Fair 2026" className="mx-auto max-h-[80svh] rounded-photo bg-ink" />
      </div>

      <div className="wrap pb-24 lg:pb-32">
        <ul className="columns-2 gap-3 md:columns-3 lg:columns-4 lg:gap-5">
          {photos.slice(0, count).map((photo, i) => (
            <li key={photo.src} className="mb-3 break-inside-avoid lg:mb-5">
              <button
                type="button"
                onClick={() => {
                  setCurrent(i);
                  viewer.current?.showModal();
                }}
                aria-label={`Open photograph ${i + 1}`}
                className="group block w-full overflow-hidden rounded-photo bg-wall"
              >
                <img src={`${photo.src}.webp`} width={photo.width} height={photo.height} alt="" loading="lazy" className="h-auto w-full transition-opacity group-hover:opacity-85" />
              </button>
            </li>
          ))}
        </ul>
        {count < photos.length && (
          <p className="mt-10 text-center">
            <button type="button" onClick={() => setCount(count + PAGE)} className="btn btn-outline">Show more photographs</button>
          </p>
        )}
      </div>

      <dialog
        ref={viewer}
        aria-label="Photograph viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="menu on-dark m-0 h-dvh w-screen bg-ink text-white"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            <p role="status">{current + 1} of {photos.length}</p>
            <button type="button" onClick={() => viewer.current?.close()} className="inline-flex min-h-12 items-center gap-2 rounded-md px-3 font-semibold hover:bg-white/10">Close <X aria-hidden="true" className="size-5" /></button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center px-2">
            <img key={current} src={`${photos[current].src}-lg.webp`} alt={`Museum Fair photograph ${current + 1}`} className="max-h-full max-w-full object-contain" />
          </div>
          <div className="flex justify-center gap-4 py-4">
            <button type="button" onClick={() => step(-1)} className="btn btn-outline-light"><ArrowLeft aria-hidden="true" className="size-5" /> Previous</button>
            <button type="button" onClick={() => step(1)} className="btn btn-outline-light">Next <ArrowRight aria-hidden="true" className="size-5" /></button>
          </div>
        </div>
      </dialog>
    </>
  );
}
