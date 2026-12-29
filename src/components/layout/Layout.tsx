import { Suspense, lazy, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import type { User } from "firebase/auth";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Backdrop } from "../Basket";
import { isNetworkAdmin } from "../../lib/admin";
import { LoadBoundary, PageDidNotLoad, withRetry } from "../../lib/loading";

// Loaded after the page itself, so they never hold up the first view.
const Chatbot = lazy(() => withRetry(() => import("../Chatbot")).then((m) => ({ default: m.Chatbot })));
const MemberDashboard = lazy(() => withRetry(() => import("../MemberDashboard")).then((m) => ({ default: m.MemberDashboard })));

export function Layout() {
  const [user, setUser] = useState<User | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    let left = false;
    withRetry(() => import("../../lib/auth"))
      .then(({ initAuth }) => {
        if (!left) unsubscribe = initAuth(setUser, () => setUser(null));
      })
      .catch((err) => console.error("Sign-in did not load; the rest of the site still works.", err));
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
      <Backdrop />
      <a href="#main" className="btn btn-primary fixed top-2 left-2 z-50 -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Navbar isAdmin={isNetworkAdmin(user)} />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <LoadBoundary key={pathname} fallback={<PageDidNotLoad />}>
          <Suspense fallback={<div className="min-h-screen" role="status"><span className="sr-only">Loading</span></div>}>
            <Outlet />
          </Suspense>
        </LoadBoundary>
      </main>
      <Footer />
      <LoadBoundary fallback={null}>
        <Suspense fallback={null}>
          <Chatbot />
          {user && <MemberDashboard user={user} />}
        </Suspense>
      </LoadBoundary>
    </div>
  );
}
