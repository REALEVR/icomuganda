import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Heart, Pause, Play, Share2, Shuffle, X } from "lucide-react";
import { SEO } from "../components/SEO";
import { PageIntro } from "../components/ui";
import { GALLERY, GALLERY_YEARS, TOPICS, photoFile, type Topic } from "../data/gallery";
import { MUSEUM_DAY_TOURS } from "../data/virtualTours";
import { cn } from "../lib/utils";

const PAGE = 32;
const SLIDE_MS = 4000;
const STORE = "icomuganda-gallery-hearts";

function readHearts(): number[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || "[]");
    return Array.isArray(saved) ? saved.filter((id) => typeof id === "number") : [];
  } catch {
    return [];
  }
}

export function MediaGallery() {
  // Year, subject and open photograph live in the address, so any view can be shared.
  const [params, setParams] = useSearchParams();
  const year = GALLERY_YEARS.find((y) => String(y) === params.get("year"));
  const show = params.get("show");
  const topic = show && Object.keys(TOPICS).includes(show) ? (show as Topic) : undefined;
  const heartsOnly = show === "hearts";

  const [hearts, setHearts] = useState<number[]>(() => (typeof window === "undefined" ? [] : readHearts()));
  const [count, setCount] = useState(PAGE);
  const [playing, setPlaying] = useState(false);
  const [note, setNote] = useState("");
  const viewer = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const photos = GALLERY.filter((p) => (!year || p.year === year) && (!topic || p.topic === topic) && (!heartsOnly || hearts.includes(p.id)));
  const open = GALLERY.find((p) => String(p.id) === params.get("photo"));
  // A photograph stays open while its heart is taken away, even in the hearts view.
  const deck = open && !photos.includes(open) ? [open, ...photos] : photos;
  const index = open ? deck.indexOf(open) : -1;
  const loved = !!open && hearts.includes(open.id);
  const tour = MUSEUM_DAY_TOURS.find((t) => t.year === year);
  const origin = typeof window !== "undefined" ? window.location.origin : "";

  const change = (next: Record<string, string | undefined>) =>
    setParams((old) => {
      const p = new URLSearchParams(old);
      for (const [key, value] of Object.entries(next)) value ? p.set(key, value) : p.delete(key);
      return p;
    }, { replace: true, preventScrollReset: true });
  const filter = (next: Record<string, string | undefined>) => {
    setCount(PAGE);
    change(next);
  };
  const step = (by: number) => {
    if (!deck.length) return;
    setNote("");
    change({ photo: String(deck[(index + by + deck.length) % deck.length].id) });
  };
  const close = () => {
    setPlaying(false);
    setNote("");
    change({ photo: undefined });
  };
  const surprise = () => {
    const others = photos.filter((p) => p !== open);
    if (others.length) change({ photo: String(others[Math.floor(Math.random() * others.length)].id) });
  };
  const toggleHeart = () => {
    if (!open) return;
    const next = loved ? hearts.filter((id) => id !== open.id) : [...hearts, open.id];
    setHearts(next);
    try {
      localStorage.setItem(STORE, JSON.stringify(next));
    } catch {
      // Private browsing: the hearts last until the page is closed.
    }
  };
  const share = async () => {
    if (!open) return;
    const url = `${origin}/media?photo=${open.id}`;
    try {
      if (navigator.share) await navigator.share({ title: `${open.caption}, Museum Fair ${open.year}`, url });
      else {
        await navigator.clipboard.writeText(url);
        setNote("Link copied");
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") setNote(url);
    }
  };

  useEffect(() => {
    const box = viewer.current;
    if (open && !box?.open) box?.showModal();
    if (!open && box?.open) box.close();
  }, [open]);

  // Fetch the neighbours early, so the next photograph is there when asked for.
  useEffect(() => {
    if (index < 0) return;
    for (const by of [1, -1]) new Image().src = photoFile(deck[(index + by + deck.length) % deck.length].id, true);
  }, [open?.id]);

  useEffect(() => {
    if (!playing || !open) return;
    const timer = setTimeout(() => step(1), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [playing, open?.id]);

  return (
    <>
      <SEO
        title="Photo gallery: guests and events by year | ICOM Uganda"
        description={`${GALLERY.length} photographs of the guests, talks and displays at ICOM Uganda's Museum Fairs, year by year.`}
        breadcrumbs={[{ name: "Home", url: origin }, { name: "Photo gallery", url: `${origin}/media` }]}
      />
      <PageIntro title="Photo gallery">
        <p>The guests, the talks and the displays at our Museum Fairs. Pick a year, open a photograph, and keep the ones you love.</p>
      </PageIntro>

      <section aria-label="Photographs" className="wrap pb-20 lg:pb-28">
        <div className="glass z-20 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[1.75rem] p-3 lg:sticky lg:top-28">
          <div role="group" aria-label="Year" className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={!year} onClick={() => filter({ year: undefined })} className="chip">All years</button>
            {GALLERY_YEARS.map((y) => (
              <button key={y} type="button" aria-pressed={year === y} onClick={() => filter({ year: String(y) })} className="chip">{y}</button>
            ))}
          </div>
          <div role="group" aria-label="Subject" className="flex flex-wrap gap-2">
            {(Object.keys(TOPICS) as Topic[]).map((t) => (
              <button key={t} type="button" aria-pressed={topic === t} onClick={() => filter({ show: topic === t ? undefined : t })} className="chip">{TOPICS[t]}</button>
            ))}
            <button type="button" aria-pressed={heartsOnly} onClick={() => filter({ show: heartsOnly ? undefined : "hearts" })} className="chip inline-flex items-center gap-2">
              <Heart aria-hidden="true" className={cn("size-4", hearts.length > 0 && "fill-current")} /> Your favourites ({hearts.length})
            </button>
          </div>
          <button type="button" onClick={surprise} disabled={!photos.length} className="btn btn-primary lg:ml-auto"><Shuffle aria-hidden="true" className="size-5" /> Surprise me</button>
        </div>

        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p role="status">{photos.length === 1 ? "1 photograph" : `${photos.length} photographs`}</p>
          {tour && <Link to="/virtual-tours" className="link inline-flex min-h-11 items-center">Walk through the {year} fair in 360°</Link>}
        </div>

        {photos.length ? (
          <ul className="mt-3 flex flex-wrap gap-2 [--row:7rem] after:grow-[9999] md:gap-3 md:[--row:12rem] lg:[--row:15rem]">
            {photos.slice(0, count).map((photo) => {
              const ratio = photo.width / photo.height;
              return (
                <li key={photo.id} style={{ flex: `${ratio} 1 calc(${ratio} * var(--row))`, maxWidth: `calc(${ratio} * var(--row) * 1.7)` }}>
                  <button
                    type="button"
                    onClick={() => change({ photo: String(photo.id) })}
                    aria-label={`${photo.caption}, ${photo.year}. Open photograph ${photo.id}${hearts.includes(photo.id) ? ", one of your favourites" : ""}`}
                    className="group relative block w-full overflow-hidden rounded-photo bg-white/60"
                    style={{ aspectRatio: ratio }}
                  >
                    <img src={photoFile(photo.id)} width={photo.width} height={photo.height} alt="" loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                    <span aria-hidden="true" className="glass-dark absolute inset-x-2 bottom-2 hidden rounded-2xl px-4 py-2 text-left text-[.9375rem] leading-snug opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 lg:block">{photo.caption}</span>
                    {hearts.includes(photo.id) && <span aria-hidden="true" className="glass-dark absolute top-2 right-2 grid size-8 place-items-center rounded-full"><Heart className="size-4 fill-current" /></span>}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="pane mt-3 p-8 md:p-12">
            <p className="lede">{hearts.length ? "None of your favourites are from this year." : "No favourites yet."}</p>
            <p className="mt-3 text-slate">Open any photograph and press the heart. Your favourites are kept on this device only.</p>
            <button type="button" onClick={() => filter({ show: undefined, year: undefined })} className="btn btn-primary mt-6">See every photograph</button>
          </div>
        )}
        {count < photos.length && (
          <p className="mt-10 text-center">
            <button type="button" onClick={() => setCount(count + PAGE)} className="btn btn-outline">Show more photographs</button>
          </p>
        )}
      </section>

      {(!year || year === 2026) && !heartsOnly && (
        <section aria-labelledby="film" className="wrap pb-24 lg:pb-32">
          <h2 id="film" className="display display-md mb-8 text-center">The 2026 invitation</h2>
          <video src="/museumfair-2026.mp4.36.27%20PM.mp4" poster="/museumfair-2026-poster.jpg" controls playsInline preload="none" aria-label="Animated invitation to Museum Fair 2026" className="mx-auto max-h-[70svh] rounded-photo bg-ink" />
        </section>
      )}

      <dialog
        ref={viewer}
        aria-label="Photograph viewer"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="menu on-dark m-0 h-dvh w-screen overflow-hidden bg-icom-deep text-white"
      >
        {open && (
          <div className="relative isolate h-full">
            {/* The photograph's own colours light the glass around it. */}
            <img key={`glow-${open.id}`} src={photoFile(open.id)} alt="" className="absolute inset-0 -z-10 size-full scale-125 object-cover opacity-45 blur-3xl" />
            <div
              className="absolute inset-0 flex items-center justify-center p-3 pt-20 pb-48 md:px-28 md:pb-32"
              onTouchStart={(e) => (touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null)}
              onTouchEnd={(e) => {
                const start = touch.current;
                touch.current = null;
                if (!start) return;
                const x = e.changedTouches[0].clientX - start.x;
                if (Math.abs(x) > 50 && Math.abs(x) > 1.5 * Math.abs(e.changedTouches[0].clientY - start.y)) step(x < 0 ? 1 : -1);
              }}
            >
              <img key={open.id} src={photoFile(open.id, true)} alt={`${open.caption}, Museum Fair ${open.year}`} className="object-in max-h-full max-w-full rounded-2xl object-contain shadow-2xl" />
            </div>

            <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-3">
              <p className="glass-dark rounded-full px-5 py-3 tabular-nums">{index + 1} of {deck.length}</p>
              <button type="button" onClick={close} className="glass-dark inline-flex min-h-12 items-center gap-2 rounded-full px-5 font-semibold">Close <X aria-hidden="true" className="size-5" /></button>
            </div>

            <button type="button" onClick={() => step(-1)} aria-label="Previous photograph" className="glass-dark absolute top-1/2 left-4 hidden size-16 -translate-y-1/2 place-items-center rounded-full md:grid"><ArrowLeft aria-hidden="true" className="size-6" /></button>
            <button type="button" onClick={() => step(1)} aria-label="Next photograph" className="glass-dark absolute top-1/2 right-4 hidden size-16 -translate-y-1/2 place-items-center rounded-full md:grid"><ArrowRight aria-hidden="true" className="size-6" /></button>

            <div className="glass-dark absolute inset-x-3 bottom-3 mx-auto flex max-w-4xl flex-col gap-3 rounded-[1.75rem] p-4 md:bottom-5 md:flex-row md:items-center md:justify-between md:pl-7">
              <div role="status">
                <p className="font-semibold">{open.caption}</p>
                <p className="text-mist break-all">{note || `Museum Fair ${open.year}`}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={() => step(-1)} aria-label="Previous photograph" className="viewer-key md:hidden"><ArrowLeft aria-hidden="true" className="size-5" /></button>
                <button type="button" onClick={() => step(1)} aria-label="Next photograph" className="viewer-key md:hidden"><ArrowRight aria-hidden="true" className="size-5" /></button>
                <button type="button" onClick={toggleHeart} aria-pressed={loved} aria-label="Favourite" className="viewer-key"><Heart aria-hidden="true" className={cn("size-5", loved && "fill-current")} /></button>
                <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause slideshow" : "Play slideshow"} className="viewer-key">{playing ? <Pause aria-hidden="true" className="size-5" /> : <Play aria-hidden="true" className="size-5" />}</button>
                <button type="button" onClick={share} aria-label="Share this photograph" className="viewer-key"><Share2 aria-hidden="true" className="size-5" /></button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
