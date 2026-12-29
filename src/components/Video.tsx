import { useState } from "react";
import { Play } from "lucide-react";

/** Shows a still until it is asked to play, so YouTube loads only when wanted. */
export function Video({ id, title, by }: { id: string; title: string; by: string; key?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-photo bg-ink">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0 h-full w-full">
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" onError={(e) => e.currentTarget.remove()} className="h-full w-full object-cover" />
            <span className="absolute bottom-4 left-4 flex size-14 items-center justify-center rounded-full glass text-ink transition-transform group-hover:scale-110">
              <Play aria-hidden="true" className="size-6 translate-x-0.5 fill-current" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3"><strong className="block font-semibold">{title}</strong><span className="text-base text-slate">by {by} on YouTube</span></figcaption>
    </figure>
  );
}
