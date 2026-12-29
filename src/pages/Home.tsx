import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { Basket } from "../components/Basket";
import { FairObjects } from "../components/FairObjects";
import { HeroMember } from "../components/HeroMember";
import { MuseumList } from "../components/MuseumList";
import { Photo } from "../components/ui";
import { Video } from "../components/Video";
import { EAST_AFRICAN_COUNTRIES, MUSEUMS_DATA } from "../data/museums";
import { currentTheme } from "../data/themes";
import { SHOP_ITEMS } from "../data/shop";
import { EMAIL } from "../data/site";
import { VIDEOS } from "../data/videos";

const PLACES = MUSEUMS_DATA.filter((m) => m.type !== "Organization" && m.region !== "Virtual");

export function Home() {
  const theme = currentTheme();
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return (
    <>
      <SEO
        title="ICOM Uganda | Museums, virtual tours and membership"
        description="ICOM Uganda is the national network of museums and museum professionals. Find a museum and its opening hours, walk the Museum Fairs in 360°, or join ICOM."
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", name: "ICOM Uganda", url: origin, logo: `${origin}/icom-logo.png`, email: EMAIL, parentOrganization: { "@type": "Organization", name: "International Council of Museums", url: "https://icom.museum" } },
            { "@type": "WebSite", name: "ICOM Uganda", url: origin },
          ],
        }}
      />

      <HeroMember />

      {/* Museums */}
      <section className="wrap py-20 lg:py-32">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
          <h2 className="display display-lg max-w-[12ch]">Museums across Uganda</h2>
          <Link to="/museums" className="link inline-flex min-h-11 items-center">See the full directory</Link>
        </div>
        <MuseumList museums={PLACES} />
        <p className="mt-5 text-base text-slate">Times are in Uganda. Hours can change on public holidays, so call ahead before a long trip.</p>
      </section>

      {/* Museum Day theme */}
      <section className="wrap pb-20 lg:pb-32">
        <div className="pane grid gap-x-8 gap-y-6 p-7 sm:p-10 lg:grid-cols-12 lg:p-16">
          <p className="lede text-slate lg:col-span-4">International Museum Day,<br />18 May {theme.year}</p>
          <div className="lg:col-span-8">
            <h2 className="display display-lg max-w-[18ch] text-icom">{theme.theme}</h2>
            <p className="mt-6"><Link to="/themes" className="link inline-flex min-h-11 items-center">Explore this and past themes</Link></p>
          </div>
        </div>
      </section>

      {/* Virtual tours */}
      <section className="slab on-dark bg-icom-deep text-white">
        <Basket className="absolute top-1/2 right-0 -z-10 size-[46rem] translate-x-1/3 -translate-y-1/2 text-[#3a6fc0] opacity-60 lg:right-[4%] lg:size-[58rem] lg:translate-x-0 lg:opacity-100" />
        <div className="wrap py-24 lg:py-44">
          <h2 className="display display-xl max-w-[8ch]">Walk the fair from home</h2>
          <p className="lede mt-7 max-w-[32ch]">
            Both Museum Fairs were captured in 360°, each told through its International Museum Day theme. Move through the rooms, stop at a plinth, look closer.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/virtual-tours" className="btn btn-light">Choose a tour</Link>
          </div>
        </div>
      </section>

      {/* People */}
      <section className="wrap py-20 lg:py-32">
        <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
          <figure className="lg:col-span-8">
            <Photo name="vr-headset" alt="A visitor laughs while lifting off a virtual reality headset, with two people smiling beside him" className="aspect-[3/2]" sizes="(min-width: 1024px) 66vw, 100vw" />
          </figure>
          <div className="self-end lg:col-span-4">
            <h2 className="display display-lg">Museums are people, too</h2>
            <p className="lede mt-5 text-slate">
              Once a year the network leaves its own buildings and shares one room. Each one brings an object with a story, and visitors get close enough to hold a coin or try a headset.
            </p>
            <p className="mt-6"><Link to="/media" className="link inline-flex min-h-11 items-center">Browse the photographs</Link></p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:col-span-12 lg:grid-cols-3">
            <Photo name="gourd-talk" alt="Two visitors talk with a curator over a gourd and a carved tray" className="aspect-[4/5]" sizes="(min-width: 1024px) 33vw, 50vw" />
            <Photo name="stamps" alt="A wall panel covered in colourful Ugandan postage stamps" className="hidden aspect-[4/5] lg:block" sizes="33vw" focus="60% 40%" />
            <Photo name="ateker-visit" alt="Three visitors examine a carved wooden mortar at the Ateker Museum display" className="aspect-[4/5]" sizes="(min-width: 1024px) 33vw, 50vw" focus="55% 50%" />
          </div>
        </div>
      </section>

      <FairObjects />

      {/* Network */}
      <section className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:gap-8 lg:py-32">
        <div className="lg:col-span-6">
          <h2 className="display display-lg max-w-[12ch]">Put your museum on the map</h2>
          <p className="lede mt-6 max-w-[40ch] text-slate">
            The East African Museum Network is one shared directory for museums in {EAST_AFRICAN_COUNTRIES.length} countries, and each listing links to the museum's own website.
          </p>
          <Link to="/join-network" className="btn btn-primary mt-8">Register your museum</Link>
        </div>
        <ol className="pane px-6 sm:px-8 lg:col-span-5 lg:col-start-8">
          {[
            ["Tell us about it", "Country, region, collection and website. One form."],
            ["We check it", "ICOM Uganda reviews every application by hand."],
            ["It goes live", "Your museum appears in the directory for visitors to find."],
          ].map(([title, copy], i) => (
            <li key={title} className="grid grid-cols-[3.5rem_1fr] border-t border-icom/15 py-6 first:border-0">
              <span aria-hidden="true" className="display display-md text-icom">{i + 1}</span>
              <div><h3 className="display display-sm">{title}</h3><p className="mt-1.5 text-slate">{copy}</p></div>
            </li>
          ))}
        </ol>
      </section>

      {/* Membership */}
      <section className="slab on-dark bg-icom text-white lg:grid lg:grid-cols-2">
        <Basket className="absolute -right-72 -bottom-96 -z-10 size-[66rem] text-[#3f78cc] opacity-45" />
        <Photo name="handshake" alt="A smiling visitor in a red dress greets someone across a table of museum publications" className="aspect-[4/3] rounded-none lg:aspect-auto lg:h-full lg:min-h-[44rem]" focus="70% 50%" />
        <div className="self-center px-5 py-16 sm:px-8 lg:px-20 lg:py-24">
          <h2 className="display display-lg max-w-[11ch]">Work in a museum? Join us</h2>
          <p className="lede mt-6 max-w-[42ch]">
            Membership connects you to more than 50,000 museum professionals in over 130 countries.
          </p>
          <ul className="mt-8 max-w-[44ch] divide-y divide-white/25 border-y border-white/25">
            <li className="py-4">Free or reduced entry to museums around the world with the ICOM card</li>
            <li className="py-4">Training, publications and a vote in an international committee</li>
            <li className="py-4">Open to professionals, students, institutions and people who care about museums</li>
          </ul>
          <Link to="/membership" className="btn btn-light mt-9">Apply for membership</Link>
        </div>
      </section>

      {/* Shop */}
      <section className="py-20 lg:py-28">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className="display display-lg">Wear the weave</h2>
            <Link to="/shop" className="link inline-flex min-h-11 items-center">Visit the shop</Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 lg:gap-x-8">
            {SHOP_ITEMS.slice(0, 3).map((item, i) => (
              <li key={item.name} className={i === 2 ? "hidden md:block" : ""}>
                <Link to="/shop" className="group block">
                  <Photo name={item.photo} alt="" className="aspect-square" sizes="(min-width: 768px) 33vw, 50vw" />
                  <span className="mt-4 block font-semibold underline-offset-4 group-hover:underline">{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Watch */}
      <section className="wrap pb-20 lg:pb-28">
        <h2 className="display display-lg mb-10">Watch</h2>
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-3">
          {VIDEOS.map((video) => <Video key={video.id} {...video} />)}
        </div>
      </section>

      {/* Donate */}
      <section className="slab on-dark bg-icom-deep text-white">
        <Photo name="visitor" alt="A visitor stands alone in a gallery, reading a wall of stamps" className="absolute inset-0 -z-20 rounded-none" sizes="100vw" focus="50% 60%" />
        <div className="px-3 py-24 sm:px-8 lg:py-36">
         <div className="glass-dark mx-auto max-w-[56rem] rounded-[2rem] px-6 py-12 text-center sm:px-12 lg:py-16">
          <h2 className="display display-lg mx-auto max-w-[16ch]">Help the next visitor find something worth keeping</h2>
          <p className="lede mx-auto mt-6 max-w-[44ch]">Gifts support digitisation, regional museums and learning programmes.</p>
          <Link to="/donate" className="btn btn-light mt-9">Make a donation</Link>
         </div>
        </div>
      </section>
    </>
  );
}
