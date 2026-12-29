import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { SEO } from "../components/SEO";
import { PageIntro, Photo, Weave } from "../components/ui";
import { MUSEUM_DAY_TOURS, MUSEUM_TOURS, VirtualTour } from "../data/virtualTours";

// The tour loads only when asked for, because each one is a large download.
function TourStage({ tour }: { tour: VirtualTour; key?: number }) {
  const [started, setStarted] = useState(false);
  return (
    <article>
      <div className="on-dark relative isolate h-[70svh] min-h-[26rem] overflow-hidden bg-loom text-white lg:h-[80svh]">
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
      <div className="wrap grid gap-x-8 gap-y-10 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <p className="text-slate">International Museum Day {tour.year}</p>
          <h3 className="display display-md mt-2">{tour.theme}</h3>
          <p className="mt-4 max-w-[52ch] text-slate">{tour.about}</p>
          <p className="mt-4 max-w-[52ch] text-slate">The global goals behind it: {tour.goals.join("; ").toLowerCase()}.</p>
          <a href={tour.themeLink} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-flex min-h-11 items-center">Read about the theme at ICOM</a>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="display display-sm">Look out for</h3>
          <ul className="mt-4 border-t border-ink">
            {tour.rooms.map((room) => (
              <li key={room.name} className="border-b border-line py-4">
                <strong className="block font-semibold">{room.name}</strong>
                <span className="text-slate">{room.note}</span>
              </li>
            ))}
          </ul>
        </div>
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
        description="Walk through ICOM Uganda's 2025 and 2026 Museum Fairs, the eMoT Museum of Technology and Ssemagulu Royal Museum in 360° from a phone, computer or VR headset."
        schema={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Virtual tours",
          itemListElement: [...MUSEUM_DAY_TOURS.map((tour) => ({ name: tour.title, url: tour.url })), ...MUSEUM_TOURS.map((tour) => ({ name: tour.name, url: tour.url }))].map((tour, index) => ({ "@type": "ListItem", position: index + 1, ...tour })),
        }}
        breadcrumbs={[{ name: "Home", url: origin }, { name: "Virtual tours", url: `${origin}/virtual-tours` }]}
      />
      <PageIntro title="Come in, look around">
        <p>Two Museum Fairs, each told through its International Museum Day theme, and two museums to explore. Every tour has a spoken guide, and works on a phone, a computer or a VR headset.</p>
      </PageIntro>
      <div className="grid gap-3">
        {MUSEUM_DAY_TOURS.map((tour) => <TourStage key={tour.year} tour={tour} />)}
      </div>
      <section aria-labelledby="museum-tours" className="bg-wall">
        <div className="wrap py-20 lg:py-28">
          <h2 id="museum-tours" className="display display-lg max-w-[14ch]">Step inside a museum</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {MUSEUM_TOURS.map((tour) => (
              <li key={tour.name}>
                <a href={tour.url} target="_blank" rel="noopener noreferrer" className="group block">
                  <Photo name={tour.photo} alt={tour.alt} className="aspect-[3/2]" />
                  <h3 className="display display-md mt-5 underline-offset-4 group-hover:underline">{tour.name}</h3>
                  <p className="mt-2 max-w-[44ch] text-slate">{tour.description}</p>
                  <span className="link mt-2 inline-flex min-h-11 items-center gap-1.5">Start tour <ExternalLink aria-hidden="true" className="size-4" /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <p className="wrap py-14 text-slate">The tours are made by RealEVR African Heritage VR Tours. They are large, so a Wi-Fi connection helps. On a phone they open in their own tab.</p>
    </>
  );
}
