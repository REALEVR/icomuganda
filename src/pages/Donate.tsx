import { SEO } from "../components/SEO";
import { Field, SubmitButton, fieldGrid } from "../components/form";
import { PageIntro, Photo } from "../components/ui";
import { EMAIL } from "../data/site";


const BANK_DETAILS_CONFIRMED = false;
const BANK_NAME = "[Bank name to be confirmed]";
const BANK_ACCOUNT_NAME = "[Account name to be confirmed]";
const BANK_ACCOUNT_NUMBER = "[Account number to be confirmed]";

const MOMO_DETAILS_CONFIRMED = false;
const MOMO_NUMBER = "[MTN/Airtel number to be confirmed]";
const MOMO_NAME = "[Registered name to be confirmed]";

const DETAILS_CONFIRMED = BANK_DETAILS_CONFIRMED && MOMO_DETAILS_CONFIRMED;

const PLEDGE_AUTORESPONSE = DETAILS_CONFIRMED
  ? `Thank you for your pledge to ICOM Uganda. Please send your donation using the details on our Donate page (https://www.icomuganda.com/donate): Bank Transfer — Bank: ${BANK_NAME}, Account Name: ${BANK_ACCOUNT_NAME}, Account Number: ${BANK_ACCOUNT_NUMBER}. Mobile Money — Number: ${MOMO_NUMBER}, Registered to: ${MOMO_NAME}. Once your payment is complete, reply to this email with a confirmation and our team will record your pledge as fulfilled.`
  : "Thank you for your pledge to ICOM Uganda. Our team will reply with payment details so you can complete your donation. Please do not send any money until you hear from us at icomuganda@gmail.com.";

const SUPPORTS = [
  ["Preservation", "Tools and technology to digitise fragile archives before they are lost."],
  ["Regional museums", "Support for museums outside the capital."],
  ["Education", "Online learning material for young people in Uganda."],
];

export function Donate() {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return (
    <>
      <SEO
        title="Donate | ICOM Uganda"
        description="Pledge a gift to ICOM Uganda. Donations support digitisation, regional museums and learning programmes."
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

          {(BANK_DETAILS_CONFIRMED || MOMO_DETAILS_CONFIRMED) && <h2 className="display display-md mt-14 mb-6">Ways to pay</h2>}
          {BANK_DETAILS_CONFIRMED && (
            <PaymentDetails title="Bank transfer" rows={[["Bank", BANK_NAME], ["Account name", BANK_ACCOUNT_NAME], ["Account number", BANK_ACCOUNT_NUMBER]]} />
          )}
          {MOMO_DETAILS_CONFIRMED && (
            <PaymentDetails title="Mobile money (MTN or Airtel)" rows={[["Number", MOMO_NUMBER], ["Registered to", MOMO_NAME]]} />
          )}
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <form action={`https://formsubmit.co/${EMAIL}`} method="POST" className="bg-wall p-6 sm:p-10 lg:sticky lg:top-30">
            <input type="hidden" name="_subject" value="New Donation Pledge (ICOM Uganda)" />
            <input type="hidden" name="_autoresponse" value={PLEDGE_AUTORESPONSE} />
            <h2 className="display display-md">Pledge a donation</h2>
            <p className="mt-3 mb-7 text-slate">
              {DETAILS_CONFIRMED
                ? "Tell us a gift is on its way, then pay using the details on this page. No money is taken by this form."
                : "Nothing is paid on this page. Send your pledge and our team will email you the payment details."}
            </p>
            <div className={fieldGrid}>
              <Field id="amount" label="Amount" hint="UGX or USD" wide><input id="amount" name="Amount" required placeholder="50,000 UGX" className="field" /></Field>
              <Field id="donor" label="Your name" wide><input id="donor" name="Name" required autoComplete="name" className="field" /></Field>
              <Field id="donor-email" label="Email" wide><input id="donor-email" type="email" name="email" required autoComplete="email" className="field" /></Field>
              <Field id="date" label="Date you plan to give"><input id="date" type="date" name="Date to Donate" required className="field" /></Field>
              <Field id="fund" label="Use it for">
                <select id="fund" name="Fund Designation" className="field">
                  <option value="General Fund">General fund</option>
                  <option value="Digitization Project">Digitisation</option>
                  <option value="Community Grants">Community grants</option>
                </select>
              </Field>
              <div className="mt-2 sm:col-span-2"><SubmitButton>Send pledge</SubmitButton></div>
            </div>
            {!DETAILS_CONFIRMED && (
              <p className="mt-6 text-base text-slate">
                Only use payment details sent from <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>.
              </p>
            )}
          </form>
        </div>
      </div>
    </>
  );
}

function PaymentDetails({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <div className="mb-8">
      <h3 className="font-semibold">{title}</h3>
      <dl className="mt-2 border-t border-ink">
        {rows.map(([label, value]) => (
          <div key={label} className="flex flex-wrap justify-between gap-x-6 border-b border-line py-3"><dt className="text-slate">{label}</dt><dd className="font-medium">{value}</dd></div>
        ))}
      </dl>
    </div>
  );
}
