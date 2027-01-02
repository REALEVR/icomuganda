import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { doc, getDoc } from "firebase/firestore";
import { SEO } from "../components/SEO";
import { LogoPlate, MuseumList } from "../components/MuseumList";
import { ContactRow } from "../components/ContactRow";
import { PageIntro, Photo, StatusText } from "../components/ui";
import { MUSEUMS_DATA, Museum } from "../data/museums";
import { MUSEUM_DAY_TOURS } from "../data/virtualTours";
import { db } from "../lib/firebase";
import { museumStatus } from "../lib/openingHours";

export function MuseumDetail() {
  const { id } = useParams<{ id: string }>();
  const [museum, setMuseum] = useState<Museum | null | undefined>(undefined);

  useEffect(() => {
    if (!id) return;
    setMuseum(undefined);

    const seedMatch = MUSEUMS_DATA.find((m) => String(m.id) === id);
    if (seedMatch) {
      setMuseum(seedMatch);
      return;
    }

    // Not a founding-member museum — look it up in the live Network directory.
    let cancelled = false;
    // The database waits forever on a dropped connection, so give up after a while.
    const tooSlow = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("Timed out")), 12_000));
    Promise.race([getDoc(doc(db, "museums", id)), tooSlow])
      .then((snap) => {
        if (cancelled) return;
        if (snap.exists()) {
          setMuseum({ id: snap.id, ...(snap.data() as any) } as Museum);
        } else {
          setMuseum(null);
        }
      })
      .catch((err) => {
        console.error("Failed to load museum", err);
        if (!cancelled) setMuseum(null);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (museum === undefined) return <div className="min-h-screen" role="status"><span className="sr-only">Loading</span></div>;

  if (!museum) {
    return (
      <div className="min-h-[70vh]">
        <PageIntro title="We can't find that museum" back={{ to: "/museums", label: "All museums" }}>
          <p>It may have left the directory, the address may have a typing mistake, or your connection may have dropped.</p>
        </PageIntro>
      </div>
    );
  }

  const online = museum.region === "Virtual";
  const place = [museum.location || museum.region, museum.location?.includes(museum.country) ? "" : museum.country].filter(Boolean).join(", ");
  const photos = museum.photos ?? [];
  // Network members send a cover picture; the founding members' "img" is their logo.
  const cover = !museum.foundingMember && museum.img && museum.img !== museum.logo ? museum.img : null;
  const fairs = MUSEUM_DAY_TOURS.filter((tour) => tour.museums.some((id) => id === museum.id));
  const hasHours = museum.operatingHours?.length > 0;
  const others = MUSEUMS_DATA.filter((m) => m.id !== museum.id && m.type !== "Organization" && (m.region === "Virtual") === online)
    .sort((a, b) => Number(b.region === museum.region) - Number(a.region === museum.region))
    .slice(0, 3);
  const origin = typeof window !== "undefined" ? window.location.origin : "";

  return (
    <>
      <SEO
        title={`${museum.name}: opening hours and admission | ICOM Uganda`}
        description={museum.description}
        schema={{
          "@context": "https://schema.org",
          "@type": "Museum",
          name: museum.name,
          description: museum.description,
          ...(museum.img && { image: new URL(museum.img, origin || "https://www.icomuganda.com").href }),
          address: { "@type": "PostalAddress", ...(museum.region && { addressLocality: museum.region }), addressCountry: museum.country || "UG" },
          ...(museum.website && { url: museum.website }),
        }}
        breadcrumbs={[
          { name: "Home", url: origin },
          { name: "Museums", url: `${origin}/museums` },
          { name: museum.name, url: `${origin}/museums/${museum.id}` },
        ]}
      />
      <PageIntro title={museum.name} back={{ to: "/museums", label: "All museums" }}>
        <p>{museum.description}</p>
      </PageIntro>

      <div className="wrap grid grid-cols-1 gap-12 pb-20 lg:grid-cols-12 lg:gap-8 lg:pb-28">
        <div className="lg:col-span-7">
          {photos.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2">
              {photos.map((photo, i) => (
                <Photo key={photo.name} name={photo.name} alt={photo.alt} eager={i === 0} className={i === 0 ? "max-h-[44rem] sm:col-span-2" : "aspect-[4/3]"} sizes={i === 0 ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 29vw, 50vw"} />
              ))}
            </div>
          ) : cover ? (
            <img src={cover} alt={museum.name} className="photo max-h-[44rem]" />
          ) : (
            <LogoPlate museum={museum} className="aspect-[3/2] w-full p-[14%]" />
          )}
          <p className="lede mt-10 max-w-[56ch]">{museum.detailedDescription}</p>
        </div>

        <aside aria-label="Plan your visit" className="max-lg:order-first self-start pane p-6 sm:p-8 lg:sticky lg:top-30 lg:col-span-4 lg:col-start-9">
          {(photos.length > 0 || cover) && <LogoPlate museum={museum} className="mb-8 h-24 w-40 p-3" />}
          <StatusText status={museumStatus(museum)} className="lede" />
          <dl className="mt-6 border-t border-icom/20">
            {!online && !hasHours && (
              <div className="border-b border-icom/15 last:border-0 py-5">
                <dt className="font-semibold">Hours</dt>
                <dd className="mt-1">{museum.notice ? "No reopening date yet. Check with the museum before you travel." : "Not published yet. Contact the museum before you travel."}</dd>
              </div>
            )}
            {hasHours && (
              <div className="border-b border-icom/15 last:border-0 py-5">
                <dt className="font-semibold">Hours</dt>
                {museum.operatingHours.map((line) => (
                  <dd key={line.day} className="mt-1 flex flex-wrap justify-between gap-x-6"><span>{line.day}</span><span>{line.hours}</span></dd>
                ))}
              </div>
            )}
            {museum.admission && (
              <div className="border-b border-icom/15 last:border-0 py-5">
                <dt className="font-semibold">Admission</dt>
                {museum.admission.replace(/^Standard: /, "").split(" / ").map((price) => <dd key={price} className="mt-1">{price}</dd>)}
              </div>
            )}
            <div className="border-b border-icom/15 last:border-0 py-5">
              <dt className="font-semibold">Where</dt>
              <dd className="mt-1">{online ? "Online, from anywhere" : museum.location || museum.region ? place : "Address not published yet"}</dd>
              {!online && (museum.location || museum.region) && museum.type !== "Organization" && (
                <dd className="mt-1">
                  <a className="link inline-flex min-h-11 items-center gap-1.5" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${museum.name}, ${place}`)}`}>
                    Look it up on Google Maps <ExternalLink aria-hidden="true" className="size-4" />
                  </a>
                </dd>
              )}
            </div>
            <ContactRow museum={museum} />
            <div className="border-b border-icom/15 last:border-0 py-5">
              <dt className="font-semibold">Subject</dt>
              <dd className="mt-1">{museum.culture}</dd>
            </div>
            {fairs.length > 0 && (
              <div className="border-b border-icom/15 last:border-0 py-5">
                <dt className="font-semibold">See it in 360°</dt>
                {fairs.map((tour) => (
                  <dd key={tour.year} className="mt-1"><Link to="/virtual-tours" className="link inline-flex min-h-11 items-center">Museum Fair {tour.year} tour</Link></dd>
                ))}
              </div>
            )}
          </dl>
          {museum.website && (
            <a href={museum.website} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7 w-full">
              Visit the museum's website <ExternalLink aria-hidden="true" className="size-4" />
            </a>
          )}
          {!online && hasHours && <p className="mt-5 text-base text-slate">Hours can change on public holidays. Call ahead before a long trip.</p>}
        </aside>
      </div>

      {museum.mapEmbed && (
        <div className="wrap pb-20">
          <iframe src={museum.mapEmbed} title={`Map showing ${museum.name}`} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" className="h-96 w-full rounded-photo border-0" />
        </div>
      )}

      {others.length > 0 && (
        <section className="wrap pb-24">
          <h2 className="display display-md mb-8">{online ? "Also online" : "More museums"}</h2>
          <MuseumList museums={others} />
        </section>
      )}
    </>
  );
}
