import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { SEO } from "../components/SEO";
import { MuseumList } from "../components/MuseumList";
import { PageIntro } from "../components/ui";
import { MUSEUMS_DATA, Museum } from "../data/museums";
import { listApprovedMuseums } from "../lib/museumNetwork";
import { openStatus } from "../lib/openingHours";

const MEMBERS = MUSEUMS_DATA.filter((m) => m.type !== "Organization");
const unique = (values: string[]) => Array.from(new Set(values.filter(Boolean))).sort();

export function Museums() {
  const [networkMuseums, setNetworkMuseums] = useState<Museum[]>([]);
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("");
  const [culture, setCulture] = useState("");
  const [openOnly, setOpenOnly] = useState(false);

  useEffect(() => {
    let cancelled = false;
    listApprovedMuseums()
      .then((records) => !cancelled && setNetworkMuseums(records as unknown as Museum[]))
      .catch((err) => console.warn("Could not load network museums", err));
    return () => {
      cancelled = true;
    };
  }, []);

  // Places you can walk into come before online-only collections.
  const museums = useMemo(
    () => [...MEMBERS, ...networkMuseums].sort((a, b) => Number(a.region === "Virtual") - Number(b.region === "Virtual")),
    [networkMuseums],
  );

  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = museums.filter((m) => {
    const text = [m.name, m.description, m.location, m.region, m.culture, ...(m.tags ?? [])].join(" ").toLowerCase();
    return (
      words.every((word) => text.includes(word)) &&
      (!country || m.country === country) &&
      (!culture || m.culture === culture) &&
      (!openOnly || openStatus(m.operatingHours)?.open)
    );
  });
  const filtered = Boolean(words.length || country || culture || openOnly);
  const clear = () => {
    setSearch("");
    setCountry("");
    setCulture("");
    setOpenOnly(false);
  };

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return (
    <>
      <SEO
        title="Museums: opening hours, admission and directory | ICOM Uganda"
        description="Find member museums in Uganda and across East Africa, with opening hours, admission prices and what each one collects."
        schema={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "East African Museum Network",
          itemListElement: museums.map((m, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "Museum", name: m.name, url: `${origin}/museums/${m.id}`, address: { "@type": "PostalAddress", addressLocality: m.region, addressCountry: m.country } },
          })),
        }}
        breadcrumbs={[{ name: "Home", url: origin }, { name: "Museums", url: `${origin}/museums` }]}
      />
      <PageIntro title="Find a museum">
        <p>Opening hours, admission and what each museum keeps. The directory covers members of the East African Museum Network.</p>
      </PageIntro>

      <div className="sticky top-18 z-30 border-y border-line bg-white lg:top-22">
        <div className="wrap flex flex-wrap items-center gap-3 py-3">
          <label className="relative min-w-0 flex-[1_1_100%] sm:flex-[2_1_16rem]">
            <span className="sr-only">Search museums</span>
            <Search aria-hidden="true" className="absolute top-1/2 left-4 size-5 -translate-y-1/2 text-slate" />
            <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name, place or subject" className="field pl-12" />
          </label>
          <select aria-label="Country" value={country} onChange={(e) => setCountry(e.target.value)} className="field min-w-0 flex-[1_1_7rem] max-sm:hidden">
            <option value="">Every country</option>
            {unique(museums.map((m) => m.country)).map((c) => <option key={c}>{c}</option>)}
          </select>
          <select aria-label="Subject" value={culture} onChange={(e) => setCulture(e.target.value)} className="field min-w-0 flex-[1_1_8rem]">
            <option value="">Every subject</option>
            {unique(museums.map((m) => m.culture)).map((c) => <option key={c}>{c}</option>)}
          </select>
          <button type="button" aria-pressed={openOnly} onClick={() => setOpenOnly(!openOnly)} className="chip min-h-12">Open now</button>
        </div>
      </div>

      <div className="wrap pt-8 pb-24">
        <p role="status" className="mb-5 flex min-h-11 flex-wrap items-center gap-x-5">
          <span>{shown.length === 1 ? "1 museum" : `${shown.length} museums`}</span>
          {filtered && <button type="button" onClick={clear} className="link min-h-11">Clear filters</button>}
        </p>
        {shown.length > 0 ? (
          <>
            <MuseumList museums={shown} />
            <p className="mt-5 text-base text-slate">Times are in Uganda. Hours can change on public holidays, so call ahead before a long trip.</p>
          </>
        ) : (
          <p className="lede border-t border-ink py-12">No museum matches that. Try fewer words, or clear the filters.</p>
        )}
      </div>

      <section className="bg-wall">
        <div className="wrap flex flex-wrap items-center justify-between gap-8 py-16 lg:py-20">
          <h2 className="display display-md max-w-[20ch]">Is your museum missing from this list?</h2>
          <Link to="/join-network" className="btn btn-primary">Register your museum</Link>
        </div>
      </section>
    </>
  );
}
