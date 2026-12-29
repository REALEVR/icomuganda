import { Link } from "react-router-dom";
import { useLens } from "../lib/lens";
import { Basket } from "./Basket";
import { HolidayStars } from "./HolidayStars";
import { Photo } from "./ui";

/** The opening view: a new member with the ICOM card, over a coiled basket in ICOM's blue. */
export function HeroMember() {
  const caption = useLens<HTMLElement>(5, 60);
  return (
    <section className="slab slab-first on-dark flex flex-col bg-icom text-white lg:grid lg:min-h-[min(calc(100svh-3.75rem),54rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)]">
      <Basket className="basket-in absolute top-[58%] left-1/2 -z-10 size-[150vw] -translate-x-1/2 -translate-y-1/2 text-[#3f78cc] opacity-60 lg:top-1/2 lg:left-[58%] lg:size-[78rem]" />
      <div className="px-5 pt-8 pb-10 sm:px-8 lg:self-center lg:py-28 lg:pr-8 lg:pl-[max(2.5rem,calc((100vw-1440px)/2+2.25rem))]">
        <h1 className="display display-xl max-w-[10ch]">The voice of Uganda's museums</h1>
        <p className="lede mt-6 max-w-[36ch] lg:mt-8">
          <span lang="lg" className="font-semibold">Tusanyuse okukulaba.</span> We're glad to see you. ICOM Uganda is the national network of museums and museum professionals.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/membership" className="btn btn-light">Become a member</Link>
          <Link to="/museums" className="btn btn-outline-light">Find a museum</Link>
        </div>
      </div>
      <div className="relative p-3 max-lg:order-first lg:py-6 lg:pt-28 lg:pr-[max(2.25rem,calc((100vw-1440px)/2+2.25rem))] lg:pl-0">
        <figure className="relative aspect-[5/6] max-h-[44rem] w-full overflow-hidden rounded-[1.75rem] shadow-[0_30px_80px_-20px_rgb(0_20_60/.7)] lg:aspect-auto lg:h-full lg:max-h-none">
          <Photo
            name="member"
            alt="A new member in a light blue ICOM Uganda shirt holds up a blue ICOM membership card"
            focus="50% 45%"
            eager
            sizes="(min-width: 1024px) 44vw, 100vw"
            className="absolute inset-0 rounded-none"
          />
          <HolidayStars />
          <figcaption ref={caption} className="glass-dark absolute bottom-4 left-4 rounded-[1.25rem] px-5 py-3.5">
            <strong className="block">A new member, with the ICOM card</strong>
            <span className="text-[0.9375rem]">Free or reduced entry to museums worldwide</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
