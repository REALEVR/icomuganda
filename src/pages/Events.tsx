import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { PageIntro, Photo, Weave } from "../components/ui";
import { YEARLY_DATES, nextDate } from "../data/events";
import { currentTheme } from "../data/themes";
import { EMAIL, YOUTUBE } from "../data/site";

export function Events() {
  const upcoming = YEARLY_DATES.map((event) => ({ ...event, ...nextDate(event.month, event.day) })).sort((a, b) => a.daysAway - b.daysAway);
  const theme = currentTheme();
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return (
    <>
      <SEO
        title="What's on: Museum Fair and International Museum Day | ICOM Uganda"
        description="Dates for International Museum Day in Uganda, and a look back at the Museum Fairs of 2025 and 2026."
        breadcrumbs={[{ name: "Home", url: origin }, { name: "What's on", url: `${origin}/events` }]}
      />
      <PageIntro title="What's on" />

      <section aria-labelledby="next" className="wrap pb-20 lg:pb-28">
        <h2 id="next" className="sr-only">Coming up</h2>
        <ul className="border-t border-ink">
          {upcoming.map((event) => (
            <li key={event.id} className="grid gap-x-8 gap-y-3 border-b border-line py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-12">
              <p>
                <time dateTime={event.date.toISOString().slice(0, 10)} className="display display-lg block">
                  {event.date.toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" })}
                </time>
                <span className="mt-2 block text-slate">
                  {event.date.getUTCFullYear()}, {event.daysAway === 0 ? "today" : event.daysAway === 1 ? "tomorrow" : `in ${event.daysAway} days`}
                </span>
              </p>
              <div>
                <h3 className="display display-md">{event.title}</h3>
                <p className="lede mt-3 max-w-[48ch] text-slate">{event.description}</p>
                {event.id === "imd" && theme.year === event.date.getUTCFullYear() && (
                  <p className="pane mt-6 max-w-[48ch] px-6 py-5">
                    <span className="block text-slate">The {theme.year} theme</span>
                    <strong className="display display-sm mt-1 block">{theme.theme}</strong>
                    <Link to="/themes" className="link mt-1 inline-flex min-h-11 items-center">See this and past themes</Link>
                  </p>
                )}
                <a href={event.link} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-flex min-h-11 items-center">{event.linkLabel}</a>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[60ch] text-slate">
          The date of the next Museum Fair hasn't been announced. To hear first, or to take part with your museum, write to{" "}
          <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>.
        </p>
      </section>

      <section className="slab on-dark bg-icom-deep text-white">
        <Weave reach={1400} className="absolute top-1/2 -right-40 -z-10 h-[44rem] w-[44rem] -translate-y-1/2 opacity-30 lg:right-[6%] lg:opacity-100" />
        <div className="wrap py-20 lg:py-32">
          <p className="text-mist">12 to 14 May 2026, Emin Pasha Hotel, Nakasero, Kampala</p>
          <h2 className="display display-xl mt-4 max-w-[8ch]">Woven in Time</h2>
          <p className="lede mt-6 max-w-[38ch]">
            The second Museum Fair asked each museum to bring one thread: an artefact, a story or a new work about memory and identity. The International Museum Day theme that year was “Museums uniting a divided world”, which sees museums as bridges between people.
          </p>
          <Link to="/virtual-tours" className="btn btn-light mt-8">Walk through it in 360°</Link>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-slate">May 2025</p>
            <h2 className="display display-lg mt-3">The first Museum Fair</h2>
            <p className="lede mt-5 text-slate">
              Museums, professionals and artists shared one room for the first time, ahead of International Museum Day. ICOM's theme was “The future of museums in rapidly changing communities”.
            </p>
            <p className="mt-4 text-slate">
              The national celebration followed in Kabale on 18 May, under the theme “Preserving Heritage, Transforming Communities”.
            </p>
            <p className="mt-5 flex flex-wrap gap-x-6"><Link to="/virtual-tours" className="link inline-flex min-h-11 items-center">Walk through it in 360°</Link><Link to="/media" className="link inline-flex min-h-11 items-center">See the photographs</Link></p>
          </div>
          <Photo name="fair-floor" alt="Visitors gather around plinths in a bright gallery at the 2025 Museum Fair" className="aspect-[3/2] lg:col-span-8" sizes="(min-width: 1024px) 66vw, 100vw" />
          <Photo name="officers" alt="Two uniformed officers and a visitor read a display book together" className="aspect-[3/2] lg:col-span-6" />
          <Photo name="terrace" alt="An audience seated in a circle on a terrace for a panel discussion" className="aspect-[3/2] lg:col-span-6" />
        </div>
      </section>

      <section className="wrap pb-20">
        <div className="pane grid gap-x-8 gap-y-10 p-8 md:grid-cols-2 lg:p-14">
          <div>
            <h2 className="display display-md">Talks and live streams</h2>
            <p className="mt-3 max-w-[46ch] text-slate">Recorded events and discussions are on our YouTube channel.</p>
            <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-flex min-h-11 items-center">Open ICOM Uganda on YouTube</a>
          </div>
          <div>
            <h2 className="display display-md">Pearl of Africa Tourism Expo</h2>
            <p className="mt-3 max-w-[46ch] text-slate">The Uganda Tourism Board's yearly fair for the region's travel trade, last held in May 2026.</p>
            <a href="https://poate.co.ug/" target="_blank" rel="noopener noreferrer" className="link mt-3 inline-flex min-h-11 items-center">Visit the expo website</a>
          </div>
        </div>
      </section>
    </>
  );
}
