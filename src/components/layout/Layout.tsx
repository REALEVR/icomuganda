import { Suspense, lazy, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import type { User } from "firebase/auth";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { isNetworkAdmin } from "../../lib/admin";

// Loaded after the page itself, so they never hold up the first view.
const Chatbot = lazy(() => import("../Chatbot").then((m) => ({ default: m.Chatbot })));
const MemberDashboard = lazy(() => import("../MemberDashboard").then((m) => ({ default: m.MemberDashboard })));

export function Layout() {
  const [user, setUser] = useState<User | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    let left = false;
    import("../../lib/auth").then(({ initAuth }) => {
      if (!left) unsubscribe = initAuth(setUser, () => setUser(null));
    });
    return () => {
      left = true;
      unsubscribe?.();
    };
  }, []);

  // Braces matter: newer browsers return a promise from scrollTo, which React would take for a cleanup function.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="btn btn-primary fixed top-2 left-2 z-50 -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Navbar isAdmin={isNetworkAdmin(user)} />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Suspense fallback={<div className="min-h-screen" role="status"><span className="sr-only">Loading</span></div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <Suspense fallback={null}>
        <Chatbot />
        {user && <MemberDashboard user={user} />}
      </Suspense>
    </div>
  );
}
