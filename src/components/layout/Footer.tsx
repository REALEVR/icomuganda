import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo-white.webp";
import { Basket } from "../Basket";
import { EMAIL, MENU, PHONES, POSTAL, WHATSAPP, YOUTUBE } from "../../data/site";
import { isFestive } from "../../lib/season";

export function Footer() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const subscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setStatus("sending");
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: "Newsletter Signup | ICOM Uganda", email }),
      });
      setStatus(response.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer className="on-dark relative isolate mt-3 overflow-hidden rounded-t-[1.75rem] bg-icom-deep text-white lg:mx-5 lg:mt-5 lg:rounded-t-[2.5rem]">
      <div className="selvedge" />
      <Basket className="absolute -right-40 -bottom-72 -z-10 size-[44rem] text-[#2a5ba6] opacity-35" />
      <div className="wrap grid gap-14 py-16 lg:grid-cols-[1.1fr_2fr] lg:gap-20 lg:py-24">
        <div>
          <img src={logo} alt="ICOM Uganda" width={970} height={202} loading="lazy" className="h-11 w-auto" />
          <address className="mt-8 space-y-1 not-italic text-white/85">
            <p>{POSTAL}</p>
            <p><a href={`mailto:${EMAIL}`} className="inline-flex min-h-8 items-center hover:text-mist hover:underline">{EMAIL}</a></p>
            {PHONES.map((phone) => (
              <p key={phone.href}><a href={phone.href} className="inline-flex min-h-8 items-center hover:text-mist hover:underline">{phone.label}</a></p>
            ))}
          </address>
          <p className="mt-5 flex gap-6">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">WhatsApp</a>
            <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">YouTube</a>
          </p>

          <form onSubmit={subscribe} className="mt-8 max-w-md">
            <label htmlFor="newsletter" className="mb-2 block font-semibold">Get museum news by email</label>
            {status === "done" ? (
              <p role="status" className="text-sky">Thank you. We have your address.</p>
            ) : (
              <div className="flex gap-2">
                <input id="newsletter" type="email" name="email" required autoComplete="email" placeholder="you@example.com" className="field min-w-0 flex-1" />
                <button type="submit" disabled={status === "sending"} className="btn btn-light px-5">{status === "sending" ? "Sending" : "Sign up"}</button>
              </div>
            )}
            {status === "error" && <p role="alert" className="mt-2 font-semibold">That didn't send. Please try again, or email us at {EMAIL}.</p>}
          </form>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {MENU.map((group) => (
            <div key={group.title}>
              <h2 className="mb-3 font-medium text-sky">{group.title}</h2>
              <ul>
                {group.pages.map((page) => (
                  <li key={page.to}>
                    <Link to={page.to} className="inline-flex min-h-11 items-center hover:text-mist hover:underline sm:min-h-9">{page.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="wrap flex flex-wrap gap-x-10 gap-y-2 border-t border-white/20 py-6 text-[0.9375rem] text-white/80">
        <p>© {new Date().getFullYear()} ICOM Uganda</p>
        <p>The national committee of the International Council of Museums</p>
        {isFestive() && <p className="text-mist">Wishing every museum in the network a peaceful season</p>}
      </div>
    </footer>
  );
}
