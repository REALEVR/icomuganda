import React, { useState } from "react";
import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";
import { Field, FormSection, SubmitButton, fieldGrid } from "../components/form";
import { PageIntro, Photo } from "../components/ui";
import { EAST_AFRICAN_COUNTRIES, MUSEUM_CULTURES } from "../data/museums";
import { EMAIL } from "../data/site";
import { submitMuseumApplication } from "../lib/museumNetwork";

const INSTITUTION_TYPES = [
  "National Museum",
  "Community / Heritage Site",
  "Corporate Museum",
  "University / Academic Museum",
  "Private Collection",
  "Digital / Virtual Museum",
  "Gallery",
  "Other",
];

export function JoinNetwork() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      museumName: String(data.get("museumName") || "").trim(),
      country: String(data.get("country") || "").trim(),
      region: String(data.get("region") || "").trim(),
      culture: String(data.get("culture") || "").trim(),
      type: String(data.get("type") || "").trim(),
      description: String(data.get("description") || "").trim(),
      website: String(data.get("website") || "").trim(),
      contactName: String(data.get("contactName") || "").trim(),
      contactEmail: String(data.get("contactEmail") || "").trim(),
      contactPhone: String(data.get("contactPhone") || "").trim(),
      logoUrl: String(data.get("logoUrl") || "").trim(),
      imageUrl: String(data.get("imageUrl") || "").trim(),
    };

    try {
      await submitMuseumApplication(payload);

      // Best-effort email notification to the network admin inbox, mirroring
      // the rest of the site's forms. The Firestore write above is the
      // source of truth for the review queue, so a failure here is silent.
      fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New Museum Network Application: ${payload.museumName}`,
          ...payload,
        }),
      }).catch(() => {});

      setStatus("done");
      form.reset();
    } catch (err: any) {
      console.error(err);
      setErrorMessage(
        `Your application didn't send. Please try again, or email ${EMAIL}.`
      );
      setStatus("error");
    }
  };

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return (
    <>
      <SEO
        title="Register your museum | East African Museum Network"
        description="Add your museum to the East African Museum Network. ICOM Uganda reviews every application, then lists you by country and subject with a link to your website."
        breadcrumbs={[
          { name: "Home", url: origin },
          { name: "Museums", url: `${origin}/museums` },
          { name: "Register your museum", url: `${origin}/join-network` },
        ]}
      />
      <PageIntro title="Put your museum on the map">
        <p>The East African Museum Network is a shared directory. Visitors find you by country and subject, then go straight to your own website.</p>
      </PageIntro>

      <div className="wrap grid gap-14 pb-24 lg:grid-cols-12 lg:gap-8 lg:pb-32">
        <aside className="self-start lg:sticky lg:top-30 lg:col-span-4">
          <Photo name="ateker-visit" alt="Three visitors examine a carved wooden mortar at the Ateker Museum display" eager className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, 100vw" focus="55% 40%" />
          <h2 className="display display-sm mt-8">How it works</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate">
            <li>Tell us about your museum on this form.</li>
            <li>ICOM Uganda checks the application by hand.</li>
            <li>Once approved, your museum appears in the directory.</li>
          </ol>
        </aside>

        <div className="lg:col-span-7 lg:col-start-6">
          {status === "done" ? (
            <div role="status" className="border-l-4 border-teal bg-wall p-7 sm:p-10">
              <h2 className="display display-md">Application received</h2>
              <p className="mt-4 max-w-[48ch] text-slate">Thank you. ICOM Uganda will review it, and once approved your museum will appear in the public directory with a link to your website.</p>
              <Link to="/museums" className="btn btn-primary mt-7">See the directory</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <FormSection title="Your museum">
                <div className={fieldGrid}>
                  <Field id="museumName" label="Museum name" wide><input id="museumName" name="museumName" required maxLength={200} autoComplete="organization" className="field" /></Field>
                  <Field id="country" label="Country">
                    <select id="country" name="country" required defaultValue="" className="field">
                      <option value="" disabled>Choose one</option>
                      {EAST_AFRICAN_COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </Field>
                  <Field id="region" label="City or region"><input id="region" name="region" required maxLength={100} className="field" /></Field>
                  <Field id="culture" label="Subject">
                    <select id="culture" name="culture" required defaultValue="" className="field">
                      <option value="" disabled>Choose one</option>
                      {MUSEUM_CULTURES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </Field>
                  <Field id="type" label="Kind of museum">
                    <select id="type" name="type" defaultValue="Community / Heritage Site" className="field">
                      {INSTITUTION_TYPES.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </Field>
                  <Field id="description" label="What should visitors know about it?" wide><textarea id="description" name="description" required maxLength={4000} rows={5} className="field" /></Field>
                </div>
              </FormSection>

              <FormSection title="Online" note="Your listing links to your website, so visitors deal with you directly.">
                <div className={fieldGrid}>
                  <Field id="website" label="Website" wide><input id="website" name="website" type="url" required placeholder="https://" className="field" /></Field>
                  <Field id="imageUrl" label="Link to a photo" hint="optional"><input id="imageUrl" name="imageUrl" type="url" placeholder="https://" className="field" /></Field>
                  <Field id="logoUrl" label="Link to your logo" hint="optional"><input id="logoUrl" name="logoUrl" type="url" placeholder="https://" className="field" /></Field>
                </div>
              </FormSection>

              <FormSection title="Contact person">
                <div className={fieldGrid}>
                  <Field id="contactName" label="Full name"><input id="contactName" name="contactName" required maxLength={200} autoComplete="name" className="field" /></Field>
                  <Field id="contactEmail" label="Email"><input id="contactEmail" name="contactEmail" type="email" required maxLength={256} autoComplete="email" className="field" /></Field>
                  <Field id="contactPhone" label="Phone" hint="optional, with country code" wide><input id="contactPhone" name="contactPhone" type="tel" placeholder="+256" autoComplete="tel" className="field" /></Field>
                </div>
                <label className="mt-8 flex gap-4">
                  <input type="checkbox" id="agree" required className="mt-1 size-5 shrink-0 accent-icom" />
                  <span>I'm authorised to apply for this museum, and we will follow the ICOM Code of Ethics for Museums as a member of the network.</span>
                </label>
              </FormSection>

              {status === "error" && <p role="alert" className="mb-6 font-medium text-[#a8201a]">{errorMessage}</p>}
              <SubmitButton busy={status === "submitting"}>Send for review</SubmitButton>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
