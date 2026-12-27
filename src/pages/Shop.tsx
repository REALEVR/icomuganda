import { useState } from "react";
import { SEO } from "../components/SEO";
import { PageIntro, Photo } from "../components/ui";
import { SHOP_ITEMS, orderLink } from "../data/shop";

const TYPES = ["All", ...Array.from(new Set(SHOP_ITEMS.map((item) => item.type)))];

export function Shop() {
  const [type, setType] = useState("All");
  const items = SHOP_ITEMS.filter((item) => type === "All" || item.type === type);
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return (
    <>
      <SEO
        title="Shop: Museum Fair T-shirts, keychains and flasks | ICOM Uganda"
        description="Order Museum Fair 2026 T-shirts, ICOM Uganda keychains and flasks on WhatsApp."
        breadcrumbs={[{ name: "Home", url: origin }, { name: "Shop", url: `${origin}/shop` }]}
      />
      <PageIntro title="Shop">
        <p>Order on WhatsApp and we'll reply with the price, sizes and how to collect it. Every sale supports ICOM Uganda's work.</p>
      </PageIntro>
      <div className="wrap pb-24 lg:pb-32">
        <div role="group" aria-label="Show" className="mb-10 flex flex-wrap gap-2.5">
          {TYPES.map((t) => <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className="chip">{t}</button>)}
        </div>
        <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
          {items.map((item, i) => (
            <li key={item.name} className={type === "All" && i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <Photo name={item.photo} alt={item.name} className="aspect-square bg-wall" sizes="(min-width: 1024px) 45vw, 100vw" />
              <h2 className="display display-sm mt-5">{item.name}</h2>
              <p className="mt-2 max-w-[42ch] text-slate">{item.description}</p>
              <a href={orderLink(item.name)} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-5" aria-label={`Order on WhatsApp: ${item.name}`}>Order on WhatsApp</a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
