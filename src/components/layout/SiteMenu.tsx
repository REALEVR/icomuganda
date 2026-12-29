import { useMemo, useState } from "react";
import type { RefObject } from "react";
import { Link } from "react-router-dom";
import { Search, X } from "lucide-react";
import { MENU, SitePage } from "../../data/site";
import { MUSEUMS_DATA } from "../../data/museums";

const SEARCHABLE: SitePage[] = [
  ...MENU.flatMap((group) => group.pages),
  ...MUSEUMS_DATA.filter((m) => m.type !== "Organization").map((m) => ({
    label: m.name,
    to: `/museums/${m.id}`,
    hint: [m.location, m.culture, m.type, ...m.tags, "Opening hours and admission", m.description].join(", "),
  })),
];

export function SiteMenu({ dialogRef, isAdmin }: { dialogRef: RefObject<HTMLDialogElement | null>; isAdmin: boolean }) {
  const [query, setQuery] = useState("");
  const close = () => dialogRef.current?.close();

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return null;
    return SEARCHABLE.filter((page) => {
      const text = `${page.label} ${page.hint}`.toLowerCase();
      return words.every((word) => text.includes(word));
    });
  }, [query]);

  return (
    <dialog
      ref={dialogRef}
      onClose={() => setQuery("")}
      aria-label="Site menu"
      className="menu on-dark m-0 h-dvh w-screen overflow-y-auto overscroll-contain bg-icom-deep/80 text-white backdrop-blur-2xl backdrop-saturate-150"
    >
      <div className="wrap flex min-h-full flex-col">
        <div className="flex h-18 items-center gap-4 lg:h-22">
          <label className="flex min-w-0 flex-1 items-center gap-3 rounded-full bg-white/12 px-5 shadow-[inset_0_1px_0_rgb(255_255_255/.45),inset_0_0_0_1px_rgb(255_255_255/.3)] focus-within:bg-white/20 focus-within:outline-3 focus-within:outline-mist">
            <Search aria-hidden="true" className="size-5 shrink-0" />
            <span className="sr-only">Search museums and pages</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="h-12 min-w-0 flex-1 bg-transparent text-lg text-white !outline-none placeholder:text-white/75"
            />
          </label>
          <button type="button" onClick={close} className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-semibold hover:bg-white/10">
            Close <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        {results ? (
          <div className="py-10" role="status">
            {results.length === 0 ? (
              <p className="lede">Nothing matches “{query}”. Try a museum's name, or a word such as “hours” or “join”.</p>
            ) : (
              <ul className="grid gap-x-12 md:grid-cols-2">
                {results.map((page) => (
                  <li key={page.to} className="border-b border-white/20">
                    <Link to={page.to} onClick={close} className="block py-4 hover:text-mist">
                      <span className="display display-sm block">{page.label}</span>
                      <span className="line-clamp-1 text-base text-white/80">{page.hint}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <nav aria-label="All pages" className="grid flex-1 content-start gap-10 py-10 md:grid-cols-3 lg:py-16">
            {MENU.map((group) => (
              <div key={group.title}>
                <h2 className="mb-3 text-base font-medium text-mist">{group.title}</h2>
                <ul>
                  {group.pages.map((page) => (
                    <li key={page.to}>
                      <Link to={page.to} onClick={close} className="display inline-block py-2 text-[1.75rem] leading-tight decoration-icom-light decoration-3 underline-offset-8 hover:underline lg:text-4xl">
                        {page.label}
                      </Link>
                    </li>
                  ))}
                  {isAdmin && group.title === "ICOM Uganda" && (
                    <li>
                      <Link to="/admin/museums" onClick={close} className="display inline-block py-2 text-[1.75rem] leading-tight hover:underline lg:text-4xl">
                        Network admin
                      </Link>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </nav>
        )}
      </div>
    </dialog>
  );
}
