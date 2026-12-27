import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { SEO } from "../components/SEO";
import { PageIntro, Photo, Weave } from "../components/ui";
import { MUSEUM_DAY_TOURS, VirtualTour } from "../data/virtualTours";

// The tour loads only when asked for, because each one is a large download.
function TourStage({ tour }: { tour: VirtualTour; key?: number }) {
  const [started, setStarted] = useState(false);
  return (
    <article className="on-dark">
      <div className="relative isolate h-[70svh] min-h-[26rem] overflow-hidden bg-loom text-white lg:h-[80svh]">
        {started ? (
          <iframe
            src={tour.url}
            title={`${tour.title} virtual tour`}
            allow="accelerometer; autoplay; encrypted-media; fullscreen; gyroscope; picture-in-picture; xr-spatial-tracking"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0 bg-loom"
          />
        ) : (
          <>
            {tour.year === 2026 ? (
              <Weave reach={1400} className="absolute top-1/2 left-1/2 -z-10 h-[46rem] w-[46rem] -translate-x-1/3 -translate-y-1/2 max-lg:opacity-45 lg:h-[60rem] lg:w-[60rem] lg:-translate-x-[15%]" />
            ) : (
              <>
                <Photo name="hall" alt="" className="absolute inset-0 -z-20 rounded-none" sizes="100vw" />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/60" />
              </>
            )}
            <div className="wrap flex h-full flex-col justify-end pb-12 lg:pb-16">
              <h2 className="display display-xl max-w-[11ch]">{tour.year === 2026 ? "Woven in Time, 2026" : "The first fair, 2025"}</h2>
              <p className="lede mt-4 max-w-[40ch]">{tour.description}</p>
              <p className="mt-7">
                <a
                  href={tour.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    // Phones and tablets follow the link, as a full screen is easier to explore by touch.
                    if (window.matchMedia("(pointer: coarse)").matches) return;
                    e.preventDefault();
                    setStarted(true);
                  }}
                  aria-label={`Start tour: ${tour.title}`}
                  className="btn btn-light"
                >
                  Start tour
                </a>
              </p>
            </div>
          </>
        )}
      </div>
      {started && (
        <p className="wrap bg-white py-4 text-ink">
          <a href={tour.url} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-1.5 !text-icom">
            Open {tour.title} in a full window <ExternalLink aria-hidden="true" className="size-4" />
          </a>
        </p>
      )}
    </article>
  );
}

export function VirtualTours() {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return (
    <>
      <SEO
        title="Virtual tours of the Museum Fairs | ICOM Uganda"
        description="Walk through ICOM Uganda's 2025 and 2026 Museum Fairs in 360° from a phone or computer."
        schema={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Virtual tours",
          itemListElement: MUSEUM_DAY_TOURS.map((tour, index) => ({ "@type": "ListItem", position: index + 1, name: tour.title, url: tour.url })),
        }}
        breadcrumbs={[{ name: "Home", url: origin }, { name: "Virtual tours", url: `${origin}/virtual-tours` }]}
      />
      <PageIntro title="Come in, look around">
        <p>Two Museum Fairs, captured in 360°. Drag to look, tap a marker to move, and take your time.</p>
      </PageIntro>
      <div className="grid gap-3">
        {MUSEUM_DAY_TOURS.map((tour) => <TourStage key={tour.year} tour={tour} />)}
      </div>
      <p className="wrap py-14 text-slate">The tours are large, so a Wi-Fi connection helps. On a phone they open in their own tab.</p>
    </>
  );
}
