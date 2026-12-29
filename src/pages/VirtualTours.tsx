import { useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { SEO } from "../components/SEO";
import { LogoPlate } from "../components/MuseumList";
import { PageIntro, Photo, Weave } from "../components/ui";
import { MUSEUMS_DATA } from "../data/museums";
import { MUSEUM_DAY_TOURS, MUSEUM_TOURS, VirtualTour } from "../data/virtualTours";

// The tour loads only when asked for, because each one is a large download.
function TourStage({ tour }: { tour: VirtualTour; key?: number }) {
  const [started, setStarted] = useState(false);
  return (
    <article>
      <div className="on-dark slab h-[70svh] min-h-[30rem] bg-icom-deep text-white lg:h-[80svh]">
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
              <h2 className="display display-xl max-w-[11ch]">{tour.heading}</h2>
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
          <a href={tour.url} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center gap-1.5 ">
            Open {tour.title} in a full window <ExternalLink aria-hidden="true" className="size-4" />
          </a>
        </p>
      )}
      <div className="wrap grid gap-x-8 gap-y-10 pt-12 lg:grid-cols-12 lg:pt-16">
        <div className="lg:col-span-5">
          <p className="text-slate">International Museum Day {tour.year}</p>
          <h3 className="display display-md mt-2">{tour.theme}</h3>
          <p className="mt-4 max-w-[52ch] text-slate">{tour.about}</p>
          <p className="mt-4 max-w-[52ch] text-slate">The global goals behind it: {tour.goals.join("; ").toLowerCase()}.</p>
          <p className="mt-3 flex flex-wrap gap-x-6">
            <a href={tour.themeLink} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">Read about the theme at ICOM</a>
            <Link to={`/media?year=${tour.year}`} className="link inline-flex min-h-11 items-center">Photographs from {tour.year}</Link>
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="display display-sm">Look out for</h3>
          <ul className="pane mt-5 px-5 py-2 sm:px-8">
            {tour.rooms.map((room) => (
              <li key={room.name} className="border-b border-icom/12 py-4 last:border-0">
                <strong className="block font-semibold">{room.name}</strong>
                <span className="text-slate">{room.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap py-12 lg:pt-14 lg:pb-20">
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
        title="Virtual tours of the Museum Fairs and museums | ICOM Uganda"
        description="Walk through ICOM Uganda's 2025 and 2026 Museum Fairs and the eMoT Museum of Technology in 360° from a phone, computer or VR headset."
        schema={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Virtual tours",
          itemListElement: [...MUSEUM_DAY_TOURS.map((tour) => ({ name: tour.title, url: tour.url })), ...MUSEUM_TOURS.map((tour) => ({ name: tour.name, url: tour.url }))].map((tour, index) => ({ "@type": "ListItem", position: index + 1, ...tour })),
        }}
        breadcrumbs={[{ name: "Home", url: origin }, { name: "Virtual tours", url: `${origin}/virtual-tours` }]}
      />
      <PageIntro title="Come in, look around">
        <p>Two Museum Fairs, each told through its International Museum Day theme, and a museum to explore. Every tour has a spoken guide, and works on a phone, a computer or a VR headset.</p>
      </PageIntro>
      <div className="grid gap-3">
        {MUSEUM_DAY_TOURS.map((tour) => <TourStage key={tour.year} tour={tour} />)}
      </div>
      <section aria-labelledby="museum-tours" className="wrap pt-8">
        <h2 id="museum-tours" className="display display-lg max-w-[14ch]">Step inside a museum</h2>
        <ul className="mt-8 grid gap-6">
          {MUSEUM_TOURS.map((tour) => (
            <li key={tour.name}>
              <a href={tour.url} target="_blank" rel="noopener noreferrer" className="pane group grid items-center gap-6 overflow-hidden p-3 md:grid-cols-2 lg:gap-10">
                <Photo name={tour.photo} alt={tour.alt} className="aspect-[3/2]" />
                <span className="block px-3 pb-5 md:p-4">
                  <strong className="display display-md block underline-offset-4 group-hover:underline">{tour.name}</strong>
                  <span className="mt-3 block max-w-[44ch] text-slate">{tour.description}</span>
                  <span className="link mt-3 inline-flex min-h-11 items-center gap-1.5">Start tour <ExternalLink aria-hidden="true" className="size-4" /></span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <p className="wrap py-14 text-slate">The tours are made by RealEVR African Heritage VR Tours. They are large, so a Wi-Fi connection helps. On a phone they open in their own tab.</p>
    </>
  );
}
