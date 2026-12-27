import { useSearchParams } from "react-router-dom";
import { SEO } from "../components/SEO";
import { Field, SubmitButton, fieldGrid } from "../components/form";
import { PageIntro, Photo } from "../components/ui";
import { EMAIL } from "../data/site";


// Donations are arranged by email: the form registers the donor, FormSubmit sends
// the details to our inbox, and the donor gets this reply. No payment details are
// published on the site.
const REPLY = `Thank you for registering to support ICOM Uganda. Our team will email you to arrange your gift. Please do not send any money until you hear from us at ${EMAIL}.`;

const SUPPORTS = [
  ["Preservation", "Tools and technology to digitise fragile archives before they are lost."],
  ["Regional museums", "Support for museums outside the capital."],
  ["Education", "Online learning material for young people in Uganda."],
];

export function Donate() {
  const [params] = useSearchParams();
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return (
    <>
      <SEO
        title="Donate | ICOM Uganda"
        description="Register to support ICOM Uganda and we will arrange your gift by email. Donations support digitisation, regional museums and learning programmes."
        schema={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Donate | ICOM Uganda",
          url: `${origin}/donate`,
          potentialAction: { "@type": "DonateAction", recipient: { "@type": "Organization", name: "ICOM Uganda" } },
        }}
        breadcrumbs={[{ name: "Home", url: origin }, { name: "Donate", url: `${origin}/donate` }]}
      />
      <PageIntro title="Give the past a future">
        <p>Your gift helps museums in Uganda care for what they hold and open it to more people.</p>
      </PageIntro>

      <div className="wrap grid gap-14 pb-24 lg:grid-cols-12 lg:gap-8 lg:pb-32">
        <div className="lg:col-span-6">
          <Photo name="gourd-talk" alt="Two visitors talk with a curator over a gourd and a carved tray" eager className="aspect-[4/3]" />
          <dl className="mt-10 border-t border-ink">
            {SUPPORTS.map(([title, copy]) => (
              <div key={title} className="grid gap-x-8 gap-y-1 border-b border-line py-5 sm:grid-cols-[11rem_1fr]">
                <dt className="font-semibold">{title}</dt>
                <dd className="text-slate">{copy}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="max-lg:order-first lg:col-span-5 lg:col-start-8">
          {params.has("registered") ? (
            <div role="status" className="bg-wall p-6 sm:p-10">
              <h2 className="display display-md">Thank you, we have your details</h2>
              <p className="mt-4 text-slate">
                Our team will email you to arrange your gift. Please don't send any money until you hear from <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>.
              </p>
            </div>
          ) : (
            <form action={`https://formsubmit.co/${EMAIL}`} method="POST" className="bg-wall p-6 sm:p-10">
              <input type="hidden" name="_subject" value="New donor registration (ICOM Uganda)" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_autoresponse" value={REPLY} />
              <input type="hidden" name="_next" value={`${origin}/donate?registered=1`} />
              <h2 className="display display-md">Register to give</h2>
              <p className="mt-3 mb-7 text-slate">Leave your email and contact details. We'll write to you and arrange your gift by email. Nothing is paid on this page.</p>
              <div className={fieldGrid}>
                <Field id="donor" label="Your name" wide><input id="donor" name="Name" required autoComplete="name" className="field" /></Field>
                <Field id="donor-email" label="Email" wide><input id="donor-email" type="email" name="email" required autoComplete="email" className="field" /></Field>
                <Field id="donor-phone" label="Phone" hint="with country code" wide><input id="donor-phone" type="tel" name="Phone" required autoComplete="tel" placeholder="+256" className="field" /></Field>
                <Field id="donor-org" label="Organisation" hint="optional"><input id="donor-org" name="Organisation" autoComplete="organization" className="field" /></Field>
                <Field id="donor-country" label="Country" hint="optional"><input id="donor-country" name="Country" autoComplete="country-name" className="field" /></Field>
                <Field id="amount" label="Amount in mind" hint="optional"><input id="amount" name="Amount" placeholder="50,000 UGX" className="field" /></Field>
                <Field id="fund" label="Use it for">
                  <select id="fund" name="Fund Designation" className="field">
                    <option value="General Fund">General fund</option>
                    <option value="Digitization Project">Digitisation</option>
                    <option value="Community Grants">Community grants</option>
                  </select>
                </Field>
                <Field id="donor-message" label="Message" hint="optional" wide><textarea id="donor-message" name="Message" rows={3} className="field" /></Field>
                <div className="mt-2 sm:col-span-2"><SubmitButton>Register</SubmitButton></div>
              </div>
              <p className="mt-6 text-base text-slate">
                Only use payment details sent from <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>.
              </p>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
