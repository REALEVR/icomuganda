import { useState } from "react";
import { ExternalLink, Globe, PlayCircle } from "lucide-react";
import { SEO } from "../components/SEO";
import { MUSEUM_DAY_TOURS, VirtualTour } from "../data/virtualTours";

// The tour loads only when asked for, because each one is a large download.
function MuseumDayTour({ tour }: { tour: VirtualTour; key?: number }) {
  const [started, setStarted] = useState(false);

  return (
    <article className="flex flex-col bg-white rounded-3xl overflow-hidden border border-stone shadow-lg">
      <div className="relative aspect-[4/3] bg-earth-dark">
        {started ? (
          <iframe
            src={tour.url}
            title={`${tour.title} virtual tour`}
            className="absolute inset-0 w-full h-full border-0"
            allow="accelerometer; autoplay; encrypted-media; fullscreen; gyroscope; picture-in-picture; xr-spatial-tracking"
            allowFullScreen
          />
        ) : (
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
            aria-label={`Start the ${tour.title} virtual tour`}
            className="group absolute inset-0 w-full h-full"
          >
            <img src={tour.poster} alt="" className="w-full h-full object-cover" />
            <span className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              <span className="flex items-center gap-2 rounded-full bg-earth-dark px-6 py-3 font-semibold text-white shadow-lg">
                <PlayCircle className="w-6 h-6" /> Start tour
              </span>
            </span>
          </a>
        )}
      </div>
      <div className="flex flex-col items-start gap-3 p-6 md:p-8">
        <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-earth-accent">
          <Globe className="w-3.5 h-3.5" /> Museum Day {tour.year} · 360° tour
        </p>
        <h2 className="font-serif text-3xl font-medium text-earth-dark">{tour.title}</h2>
        <p className="text-earth-dark/70">{tour.description}</p>
        <a
          href={tour.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-2 py-2 text-sm font-semibold text-earth-dark underline underline-offset-4 hover:text-earth-accent transition-colors"
        >
          Open full screen <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </article>
  );
}

export function VirtualTours() {
  const toursSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Virtual Tours | ICOM Uganda",
    "description": "Step into environments reconstructed in high-fidelity 360-degree vision. Experience the atmosphere, artifacts, and stories from the comfort of your home.",
    "url": typeof window !== 'undefined' ? window.location.href : '',
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": MUSEUM_DAY_TOURS.map((tour, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "VisualArtwork",
          "name": tour.title,
          "url": tour.url
        }
      }))
    }
  };

  return (
    <div className="bg-stone min-h-screen">
      <SEO 
        title="Virtual Tours | ICOM Uganda" 
        description="Step into environments reconstructed in high-fidelity 360-degree vision. Experience the atmosphere, artifacts, and stories from the comfort of your home." 
        schema={toursSchema}
        breadcrumbs={[
          { name: "Home", url: typeof window !== 'undefined' ? window.location.origin : '' },
          { name: "Virtual Tours", url: typeof window !== 'undefined' ? `${window.location.origin}/virtual-tours` : '' }
        ]}
      />
      <div className="container mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="uppercase tracking-[0.2em] text-sm font-semibold mb-4 text-earth-accent">Immersive Heritage</p>
          <h1 className="font-serif text-5xl md:text-7xl font-semibold text-earth-dark mb-6">Virtual Tours</h1>
          <p className="text-lg text-earth-dark/70">
            Step into environments reconstructed in high-fidelity 360-degree vision. Experience the atmosphere, artifacts, and stories from the comfort of your home.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {MUSEUM_DAY_TOURS.map((tour) => <MuseumDayTour key={tour.year} tour={tour} />)}
        </div>
      </div>
    </div>
  );
}
