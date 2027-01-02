import { useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Search } from "lucide-react";
import { useLens } from "../../lib/lens";
import logo from "../../assets/logo.webp";
import { cn } from "../../lib/utils";
import { isFestive } from "../../lib/season";
import { HEADER_LINKS } from "../../data/site";
import { SiteMenu } from "./SiteMenu";

export function Navbar({ isAdmin = false }: { isAdmin?: boolean }) {
  const menuRef = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();
  const openMenu = () => menuRef.current?.showModal();

  useEffect(() => {
    menuRef.current?.close();
  }, [pathname]);

  const bar = useLens<HTMLDivElement>();

  return (
    <>
      {isFestive() && (
        <aside aria-label="Season's greetings" className="on-dark bg-icom-deep px-4 py-2 text-center text-[0.9375rem] text-mist">
          <span lang="lg" className="font-semibold">Ssekukkulu ennungi.</span> Season's greetings<span className="hidden sm:inline"> from all of us at ICOM Uganda</span>
        </aside>
      )}
      <header className="pointer-events-none sticky top-0 z-40 -mb-21 px-6 pt-5 sm:px-8 lg:-mb-24 lg:px-10 lg:pt-6">
        <div ref={bar} className="glass pointer-events-auto mx-auto flex h-16 max-w-[1368px] items-center gap-4 rounded-full pr-2 pl-5 lg:h-18 lg:gap-6 lg:pr-3 lg:pl-8">
          <Link to="/" aria-label="ICOM Uganda, home" className="mr-auto min-w-0">
            <img src={logo} alt="ICOM International Council of Museums Uganda" width={970} height={202} className="h-8 w-auto object-contain object-left max-[359px]:h-7 sm:h-9 lg:h-10" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {HEADER_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    "inline-flex min-h-11 items-center px-2 font-medium whitespace-nowrap xl:px-3 decoration-3 underline-offset-8 hover:underline",
                    isActive ? "underline decoration-icom-light" : "decoration-line",
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <Link to="/donate" className="btn btn-primary hidden min-h-11 py-2 sm:inline-flex">Donate</Link>
          <button type="button" onClick={openMenu} aria-haspopup="dialog" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 font-semibold hover:bg-white/70 max-[359px]:px-2">
            <Search aria-hidden="true" className="hidden size-5 lg:block" />
            <Menu aria-hidden="true" className="size-6 lg:hidden" />
            <span className="whitespace-nowrap"><span className="hidden xl:inline">Search and menu</span><span className="xl:hidden">Menu</span></span>
          </button>
        </div>
      </header>
      <SiteMenu dialogRef={menuRef} isAdmin={isAdmin} />
    </>
  );
}
