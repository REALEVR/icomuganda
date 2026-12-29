import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { SEO } from "../components/SEO";
import { Basket } from "../components/Basket";
import { MUSEUM_DAY_THEMES, currentTheme } from "../data/themes";

export function Themes() {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const current = currentTheme();
  const past = MUSEUM_DAY_THEMES.filter((t) => t.year < current.year);
  return (
    <>
      <SEO
        title={`International Museum Day themes, ${past[past.length - 1].year} to ${current.year} | ICOM Uganda`}
        description={`The theme for International Museum Day ${current.year} is “${current.theme}”. See every theme since ${past[past.length - 1].year}.`}
        breadcrumbs={[{ name: "Home", url: origin }, { name: "Museum Day themes", url: `${origin}/themes` }]}
      />

      <section className="slab slab-first on-dark bg-icom text-white">
        <Basket className="basket-in absolute -top-40 -right-72 -z-10 size-[70rem] text-[#3f78cc] opacity-50" />
        <div className="wrap pt-32 pb-14 lg:pt-44 lg:pb-24">
          <p className="lede">International Museum Day, 18 May {current.year}</p>
          <h1 className="display display-xl mt-5 max-w-[14ch]">{current.theme}</h1>
          <div className="mt-10 grid gap-x-8 gap-y-10 lg:mt-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="lede max-w-[44ch]">{current.about}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="btn btn-light">Take part with your museum</Link>
                <a href="https://icom.museum/en/international-museum-day-2/" target="_blank" rel="noopener noreferrer" className="btn btn-outline-light">
                  Read more from ICOM <ExternalLink aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
            {current.goals && (
              <div className="glass-dark rounded-[1.75rem] p-6 sm:p-8 lg:col-span-5 lg:col-start-8">
                <h2 className="font-semibold">United Nations goals it supports</h2>
                <ul className="mt-3 border-t border-white/30">
                  {current.goals.map((goal) => <li key={goal} className="border-b border-white/30 py-3 last:border-0 last:pb-0">{goal}</li>)}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <h2 className="display display-lg max-w-[14ch]">Themes of past years</h2>
        <p className="lede mt-5 max-w-[52ch] text-slate">Museum Day has been held every May since 1978. ICOM, the International Council of Museums, chooses each year's theme.</p>
        <ol className="pane mt-10 px-5 sm:px-8 lg:mt-14">
          {past.map((item) => (
            <li key={item.year} className="grid gap-x-8 gap-y-3 border-b border-icom/15 py-8 last:border-0 md:grid-cols-[8rem_minmax(0,1fr)] lg:grid-cols-[12rem_minmax(0,6fr)_minmax(0,6fr)] lg:py-10">
              <p className="display display-md text-icom">{item.year}</p>
              <h3 className="display display-md max-w-[22ch]">{item.theme}</h3>
              <div className="md:col-start-2 lg:col-start-3">
                <p className="max-w-[56ch]">{item.about}</p>
                {item.goals && <p className="mt-3 max-w-[56ch] text-base text-slate">UN goals: {item.goals.join("; ")}</p>}
                {item.fair && (
                  <p className="mt-3">
                    <Link to="/virtual-tours" className="link inline-flex min-h-11 items-center">{item.fair}, in 360°</Link>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
