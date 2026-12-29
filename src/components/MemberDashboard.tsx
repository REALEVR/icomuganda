import { useRef } from "react";
import type { User } from "firebase/auth";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { logout } from "../lib/auth";
import { isNetworkAdmin } from "../lib/admin";

/**
 * Shown while a visitor is signed in with Google. Signing in says nothing about
 * ICOM membership, so this panel makes no claim about it.
 */
export function MemberDashboard({ user }: { user: User }) {
  const panel = useRef<HTMLDialogElement>(null);
  const close = () => panel.current?.close();
  const firstName = user.displayName?.split(" ")[0] || "Account";
  const links = [
    { to: "/membership", label: "Apply for ICOM membership" },
    { to: "/game", label: "Quizzes" },
    ...(isNetworkAdmin(user) ? [{ to: "/admin/museums", label: "Review museum applications" }] : []),
  ];

  return (
    <>
      <button type="button" onClick={() => panel.current?.showModal()} aria-haspopup="dialog" className="fixed bottom-4 left-4 z-30 inline-flex min-h-12 items-center gap-2.5 rounded-md border border-line bg-white px-4 font-semibold shadow-lg">
        {user.photoURL && <img src={user.photoURL} alt="" referrerPolicy="no-referrer" className="size-7 rounded-full" />}
        {firstName}
      </button>
      <dialog ref={panel} aria-label="Your account" className="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-[1.75rem] bg-white p-7 text-ink backdrop:bg-ink/60">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="display display-sm">{user.displayName || "Signed in"}</h2>
            <p className="truncate text-base text-slate">{user.email}</p>
          </div>
          <button type="button" onClick={close} aria-label="Close" className="-mt-2 -mr-2 flex size-11 items-center justify-center rounded-md hover:bg-wall"><X aria-hidden="true" className="size-5" /></button>
        </div>
        <ul className="my-5 border-t border-line">
          {links.map((link) => (
            <li key={link.to} className="border-b border-line"><Link to={link.to} onClick={close} className="flex min-h-13 items-center font-medium hover:underline">{link.label}</Link></li>
          ))}
        </ul>
        <button type="button" onClick={() => { close(); logout(); }} className="btn btn-outline w-full">Sign out</button>
      </dialog>
    </>
  );
}
