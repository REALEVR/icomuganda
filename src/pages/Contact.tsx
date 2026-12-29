import React, { useState } from "react";
import { SEO } from "../components/SEO";
import { ChatFeedback } from "../components/ChatFeedback";
import { Field, SubmitButton, fieldGrid } from "../components/form";
import { PageIntro } from "../components/ui";
import { EMAIL, PHONES, POSTAL, WHATSAPP } from "../data/site";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: `Website Inquiry: ${data.subject || "General"}`, ...data }),
      });
      setStatus(response.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return (
    <>
      <SEO
        title="Contact | ICOM Uganda"
        description="Email, call or WhatsApp ICOM Uganda in Kampala, or send a message from this page."
        breadcrumbs={[{ name: "Home", url: origin }, { name: "Contact", url: `${origin}/contact` }]}
      />
      <PageIntro title="Talk to us" />
      <div className="wrap grid gap-16 pb-24 lg:grid-cols-12 lg:gap-8 lg:pb-32">
        <dl className="self-start border-t border-ink lg:col-span-5">
          <div className="border-b border-line py-6">
            <dt className="font-semibold">Email</dt>
            <dd><a href={`mailto:${EMAIL}`} className="link inline-flex min-h-11 items-center text-xl break-all">{EMAIL}</a></dd>
          </div>
          <div className="border-b border-line py-6">
            <dt className="font-semibold">Phone</dt>
            {PHONES.map((phone) => <dd key={phone.href}><a href={phone.href} className="link inline-flex min-h-11 items-center text-xl">{phone.label}</a></dd>)}
          </div>
          <div className="border-b border-line py-6">
            <dt className="font-semibold">WhatsApp</dt>
            <dd><a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center text-xl">Start a chat</a></dd>
          </div>
          <div className="border-b border-line py-6">
            <dt className="font-semibold">Post</dt>
            <dd className="mt-1 text-xl">{POSTAL}</dd>
          </div>
        </dl>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="display display-md mb-7">Send a message</h2>
          {status === "done" ? (
            <div role="status" className="pane p-7">
              <p className="lede">Your message is on its way. We'll reply by email.</p>
              <button type="button" onClick={() => setStatus("idle")} className="link mt-3 min-h-11">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={fieldGrid}>
              <Field id="name" label="Your name"><input id="name" name="name" required autoComplete="name" className="field" /></Field>
              <Field id="email" label="Email"><input id="email" name="email" type="email" required autoComplete="email" className="field" /></Field>
              <Field id="subject" label="Subject" hint="optional" wide><input id="subject" name="subject" className="field" /></Field>
              <Field id="message" label="Message" wide><textarea id="message" name="message" required rows={7} className="field" /></Field>
              {status === "error" && <p role="alert" className="font-medium text-[#a8201a] sm:col-span-2">Your message didn't send. Please try again, or email {EMAIL}.</p>}
              <div className="sm:col-span-2"><SubmitButton busy={status === "submitting"}>Send message</SubmitButton></div>
            </form>
          )}
        </div>
      </div>

      <iframe
        src="https://maps.google.com/maps?q=Wandegeya,%20Kampala,%20Uganda&t=&z=15&ie=UTF8&iwloc=&output=embed"
        title="Map of Wandegeya, Kampala"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="slab mb-3 block h-[28rem] w-[calc(100%-1.5rem)] border-0 bg-white/60 lg:mb-5 lg:w-[calc(100%-2.5rem)]"
      />

      <section className="wrap py-20 lg:py-24"><ChatFeedback /></section>
    </>
  );
}
