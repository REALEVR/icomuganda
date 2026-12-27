import { useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Search } from "lucide-react";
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

  return (
    <>
      {isFestive() && (
        <aside aria-label="Season's greetings" className="on-dark bg-loom px-4 py-2 text-center text-[0.9375rem] text-sand">
          Season's greetings from <span className="hidden sm:inline">all of us at </span>ICOM Uganda
        </aside>
      )}
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="wrap flex h-18 items-center gap-6 lg:h-22">
          <Link to="/" aria-label="ICOM Uganda, home" className="mr-auto shrink-0">
            <img src={logo} alt="ICOM International Council of Museums Uganda" width={970} height={202} className="h-9 w-auto lg:h-11" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {HEADER_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    "inline-flex min-h-11 items-center px-2 font-medium whitespace-nowrap xl:px-3 decoration-3 underline-offset-8 hover:underline",
                    isActive ? "underline decoration-coral" : "decoration-line",
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <Link to="/donate" className="btn btn-primary hidden min-h-11 py-2 sm:inline-flex">Donate</Link>
          <button type="button" onClick={openMenu} aria-haspopup="dialog" className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 font-semibold hover:bg-wall">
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
