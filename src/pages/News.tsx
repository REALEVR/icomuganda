import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { PageIntro, Photo, Weave } from "../components/ui";
import { NEWS, NewsItem } from "../data/news";

function Picture({ item, className, ...rest }: { item: NewsItem; className: string; sizes: string; eager?: boolean }) {
  if (item.photo) return <Photo name={item.photo} alt={item.alt ?? ""} className={className} {...rest} />;
  return (
    <div className={`relative overflow-hidden rounded-photo bg-icom-deep ${className}`}>
      <Weave reach={900} className="absolute inset-0 h-full w-full scale-150" />
    </div>
  );
}

export function News() {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const [lead, ...rest] = NEWS;
  return (
    <>
      <SEO
        title="News | ICOM Uganda"
        description="Announcements from ICOM Uganda: the Museum Fair, virtual tours and the East African Museum Network."
        breadcrumbs={[{ name: "Home", url: origin }, { name: "News", url: `${origin}/news` }]}
      />
      <PageIntro title="News" />
      <div className="wrap pb-24 lg:pb-32">
        <article className="grid items-end gap-8 border-b border-line pb-16 lg:grid-cols-12 lg:pb-20">
          <Picture item={lead} eager className="aspect-[3/2] lg:col-span-8" sizes="(min-width: 1024px) 66vw, 100vw" />
          <div className="lg:col-span-4">
            <p className="text-slate">{lead.when}</p>
            <h2 className="display display-md mt-2">{lead.title}</h2>
            <p className="mt-4 text-slate">{lead.body}</p>
            <Link to={lead.to} className="link mt-3 inline-flex min-h-11 items-center">{lead.link}</Link>
          </div>
        </article>
        <div className="grid gap-x-8 gap-y-14 pt-16 md:grid-cols-2 lg:grid-cols-4 lg:pt-20">
          {rest.map((item) => (
            <article key={item.title}>
              <Picture item={item} className="aspect-[3/2]" sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw" />
              <p className="mt-5 text-slate">{item.when}</p>
              <h2 className="display display-sm mt-1">{item.title}</h2>
              <p className="mt-3 text-slate">{item.body}</p>
              <Link to={item.to} className="link mt-2 inline-flex min-h-11 items-center">{item.link}</Link>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
