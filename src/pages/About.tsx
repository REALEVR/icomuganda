import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { Basket } from "../components/Basket";
import { PageIntro, Photo } from "../components/ui";
import { EMAIL } from "../data/site";

const WORK = [
  ["Preserve", "We document oral histories, traditions and indigenous knowledge, and help protect objects at risk."],
  ["Train", "We run training and support projects, so museum staff keep learning."],
  ["Connect", "We link Ugandan museums with communities at home and colleagues abroad."],
  ["Speak up", "We advise policymakers on heritage law and argue for ethical standards and museum funding. We work against the illicit trade in cultural objects."],
];

const VALUES = [
  ["Independence", "ICOM is a non-governmental membership organisation. It works free from political, financial and other interests."],
  ["Integrity", "ICOM's Code of Ethics guides how museums collect, care for and share heritage."],
  ["Professionalism", "National and international committees, publications and conferences support good practice in every kind of museum."],
];

export function About() {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return (
    <>
      <SEO
        title="About ICOM Uganda | National committee of the International Council of Museums"
        description="ICOM Uganda is the national committee of the International Council of Museums. We preserve, protect and promote Uganda's tangible and intangible heritage."
        breadcrumbs={[{ name: "Home", url: origin }, { name: "About", url: `${origin}/about` }]}
      />
      <PageIntro title="We look after the people who look after heritage">
        <p>ICOM Uganda is the national committee of the International Council of Museums, the worldwide organisation of museums and museum professionals.</p>
      </PageIntro>
      <Photo name="group" alt="About thirty members and guests of ICOM Uganda stand together outdoors" eager className="slab h-[56vw] max-h-[46rem] !w-[calc(100%-1.5rem)] lg:!w-[calc(100%-2.5rem)]" sizes="100vw" focus="50% 60%" />

      <section className="wrap grid gap-10 py-20 lg:grid-cols-12 lg:gap-8 lg:py-32">
        <h2 className="display display-lg lg:col-span-5">What we do</h2>
        <dl className="border-t border-ink lg:col-span-7">
          {WORK.map(([title, copy]) => (
            <div key={title} className="grid gap-x-8 gap-y-1 border-b border-line py-6 sm:grid-cols-[11rem_1fr]">
              <dt className="display display-sm">{title}</dt>
              <dd className="max-w-[52ch] text-slate">{copy}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="lg:grid lg:grid-cols-2">
        <div className="self-center px-5 pb-16 sm:px-8 lg:py-24 lg:pr-20 lg:pl-[max(3rem,calc((100vw-1440px)/2+3rem))]">
          <h2 className="display display-lg">From community museums to the world</h2>
          <p className="lede mt-6 max-w-[46ch] text-slate">
            We began as the voice of museum and heritage professionals across the country, supporting local community museums.
          </p>
          <p className="mt-4 max-w-[52ch] text-slate">
            In 2025 we launched the Museum Fair, which brings museums, professionals and artists into one room ahead of International Museum Day. This website carries that work online, with 360° tours and a directory open to museums across East Africa.
          </p>
          <p className="mt-6"><Link to="/events" className="link inline-flex min-h-11 items-center">More about the Museum Fair</Link></p>
        </div>
        <Photo name="guide" alt="A museum curator stands behind a gourd, a carved tray and an air yam" className="slab aspect-[4/3] !w-[calc(100%-1.5rem)] lg:ml-0 lg:aspect-auto lg:h-full lg:min-h-[42rem] lg:!w-[calc(100%-1.25rem)]" focus="55% 50%" />
      </section>

      <section className="slab on-dark bg-icom text-white max-lg:mt-3 lg:mt-5">
        <Basket className="absolute -top-72 -right-56 -z-10 size-[60rem] text-[#3f78cc] opacity-45" />
        <div className="wrap py-20 lg:py-28">
          <h2 className="display display-lg">What ICOM stands for</h2>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {VALUES.map(([title, copy]) => (
              <div key={title} className="border-t-2 border-sky pt-5">
                <h3 className="display display-md">{title}</h3>
                <p className="mt-3 max-w-[40ch] text-white/90">{copy}</p>
              </div>
            ))}
          </div>
          <a href="https://icom.museum/en/resources/standards-guidelines/code-of-ethics/" target="_blank" rel="noopener noreferrer" className="link mt-12 inline-flex min-h-11 items-center">Read the ICOM Code of Ethics</a>
        </div>
      </section>

      <section className="wrap grid gap-14 py-20 md:grid-cols-2 lg:gap-8 lg:py-32">
        <div>
          <h2 className="display display-md">Become a member</h2>
          <p className="mt-4 max-w-[46ch] text-slate">Open to working and retired professionals, heritage students and institutions. Fill in one form, attach your documents, and the board will review it.</p>
          <Link to="/membership" className="btn btn-primary mt-7">Apply for membership</Link>
        </div>
        <div>
          <h2 className="display display-md">Work with us</h2>
          <p className="mt-4 max-w-[46ch] text-slate">We welcome government agencies, development partners, companies and the media. Partners help shape programmes, share knowledge, give technical support or cover the fair.</p>
          <a href={`mailto:${EMAIL}?subject=Partnership%20with%20ICOM%20Uganda`} className="btn btn-outline mt-7">Email us about partnership</a>
        </div>
      </section>
    </>
  );
}
