import { useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { SEO } from "../components/SEO";
import { LogoPlate } from "../components/MuseumList";
import { PageIntro, Photo, Weave } from "../components/ui";
import { MUSEUMS_DATA } from "../data/museums";
import { MUSEUM_DAY_TOURS, VirtualTour } from "../data/virtualTours";

// The tour loads only when asked for, because each one is a large download.
function TourStage({ tour }: { tour: VirtualTour; key?: number }) {
  const [started, setStarted] = useState(false);
  return (
    <article className="on-dark">
      <div className="slab h-[70svh] min-h-[30rem] bg-icom-deep text-white lg:h-[80svh]">
        {started ? (
          <iframe
            src={tour.url}
            title={`${tour.title} virtual tour`}
            allow="accelerometer; autoplay; encrypted-media; fullscreen; gyroscope; picture-in-picture; xr-spatial-tracking"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0 bg-icom-deep"
          />
        ) : (
          <>
            {tour.year === 2026 ? (
              <Weave reach={1400} className="absolute top-1/2 left-1/2 -z-10 h-[46rem] w-[46rem] -translate-x-1/3 -translate-y-1/2 max-lg:opacity-45 lg:h-[60rem] lg:w-[60rem] lg:-translate-x-[15%]" />
            ) : (
              <>
                <Photo name="hall" alt="" className="absolute inset-0 -z-20 rounded-none" sizes="100vw" />
                              </>
            )}
            <div className="flex h-full flex-col items-start justify-end p-4 lg:p-8">
              <div className="glass-dark rounded-[1.75rem] p-6 sm:p-9">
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
            </div>
          </>
        )}
      </div>
      {started && (
        <p className="wrap py-4 text-ink">
          <a href={tour.url} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-1.5 !text-icom">
            Open {tour.title} in a full window <ExternalLink aria-hidden="true" className="size-4" />
          </a>
        </p>
      )}
      <div className="wrap py-10 text-ink lg:py-14">
        <h3 className="display display-sm">Museums in this tour</h3>
        <ul className="pane mt-5 grid gap-x-8 px-5 py-2 sm:px-8 sm:grid-cols-2 lg:grid-cols-3">
          {tour.museums.map((id) => {
            const museum = MUSEUMS_DATA.find((m) => m.id === id);
            return museum && (
              <li key={id} className="border-b border-icom/12 last:border-0">
                <Link to={`/museums/${id}`} className="group flex min-h-20 items-center gap-4 py-3">
                  <LogoPlate museum={museum} className="h-14 w-18 shrink-0" />
                  <span className="font-semibold underline-offset-4 group-hover:underline">{museum.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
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
