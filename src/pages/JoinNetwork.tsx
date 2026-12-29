import { Link, useSearchParams } from "react-router-dom";
import { SEO } from "../components/SEO";
import { Field, FormSection, SubmitButton, fieldGrid } from "../components/form";
import { PageIntro, Photo } from "../components/ui";
import { EAST_AFRICAN_COUNTRIES, MUSEUM_CULTURES } from "../data/museums";
import { EMAIL } from "../data/site";
import { cn } from "../lib/utils";

// Applications arrive by email: FormSubmit sends the details to our inbox, and the
// museum gets this reply. Approved museums are added in src/data/museums.ts.
const REPLY = `Thank you for applying to join the East African Museum Network. ICOM Uganda will review your application and write to you. If anything has changed, please email us at ${EMAIL}.`;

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
  const [params] = useSearchParams();
  const sent = params.has("sent");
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

        <div className={cn("lg:col-span-7 lg:col-start-6", sent && "max-lg:order-first")}>
          {sent ? (
            <div role="status" className="pane p-7 sm:p-10">
              <h2 className="display display-md">Application received</h2>
              <p className="mt-4 max-w-[48ch] text-slate">Thank you. ICOM Uganda will review it and write to you. Once approved, your museum will appear in the public directory with a link to your website.</p>
              <Link to="/museums" className="btn btn-primary mt-7">See the directory</Link>
            </div>
          ) : (
            <form action={`https://formsubmit.co/${EMAIL}`} method="POST">
              <input type="hidden" name="_subject" value="New museum application (East African Museum Network)" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_autoresponse" value={REPLY} />
              <input type="hidden" name="_next" value={`${origin}/join-network?sent=1`} />
              <FormSection title="Your museum">
                <div className={fieldGrid}>
                  <Field id="museumName" label="Museum name" wide><input id="museumName" name="Museum" required maxLength={200} autoComplete="organization" className="field" /></Field>
                  <Field id="country" label="Country">
                    <select id="country" name="Country" required defaultValue="" className="field">
                      <option value="" disabled>Choose one</option>
                      {EAST_AFRICAN_COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </Field>
                  <Field id="region" label="City or region"><input id="region" name="City or region" required maxLength={100} className="field" /></Field>
                  <Field id="culture" label="Subject">
                    <select id="culture" name="Subject" required defaultValue="" className="field">
                      <option value="" disabled>Choose one</option>
                      {MUSEUM_CULTURES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </Field>
                  <Field id="type" label="Kind of museum">
                    <select id="type" name="Kind of museum" defaultValue="Community / Heritage Site" className="field">
                      {INSTITUTION_TYPES.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </Field>
                  <Field id="description" label="What should visitors know about it?" wide><textarea id="description" name="Description" required maxLength={4000} rows={5} className="field" /></Field>
                </div>
              </FormSection>

              <FormSection title="Online" note="Your listing links to your website, so visitors deal with you directly.">
                <div className={fieldGrid}>
                  <Field id="website" label="Website" wide><input id="website" name="Website" type="url" required placeholder="https://" className="field" /></Field>
                  <Field id="imageUrl" label="Link to a photo" hint="optional"><input id="imageUrl" name="Photo link" type="url" placeholder="https://" className="field" /></Field>
                  <Field id="logoUrl" label="Link to your logo" hint="optional"><input id="logoUrl" name="Logo link" type="url" placeholder="https://" className="field" /></Field>
                </div>
              </FormSection>

              <FormSection title="Contact person">
                <div className={fieldGrid}>
                  <Field id="contactName" label="Full name"><input id="contactName" name="Contact person" required maxLength={200} autoComplete="name" className="field" /></Field>
                  <Field id="contactEmail" label="Email"><input id="contactEmail" name="email" type="email" required maxLength={256} autoComplete="email" className="field" /></Field>
                  <Field id="contactPhone" label="Phone" hint="optional, with country code" wide><input id="contactPhone" name="Phone" type="tel" placeholder="+256" autoComplete="tel" className="field" /></Field>
                </div>
                <label className="mt-8 flex gap-4">
                  <input type="checkbox" id="agree" name="Agreement" value="Authorised to apply, and will follow the ICOM Code of Ethics" required className="mt-1 size-5 shrink-0 accent-icom" />
                  <span>I'm authorised to apply for this museum, and we will follow the ICOM Code of Ethics for Museums as a member of the network.</span>
                </label>
              </FormSection>

              <SubmitButton>Send for review</SubmitButton>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
