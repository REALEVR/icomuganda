import { Heart, Landmark, Smartphone } from "lucide-react";
import { SEO } from "../components/SEO";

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

export function Donate() {
  const donateSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Donate & Support | ICOM Uganda",
    "description": "Your donation directly enables the digitization of artifacts, support for regional museums, and continuous educational programs.",
    "url": typeof window !== 'undefined' ? window.location.href : '',
    "potentialAction": {
      "@type": "DonateAction",
      "recipient": {
        "@type": "Organization",
        "name": "ICOM Uganda"
      }
    }
  };

  return (
    <div className="bg-warm-white min-h-screen text-earth-dark py-20 px-6">
      <SEO 
        title="Donate & Support | ICOM Uganda" 
        description="Your donation directly enables the digitization of artifacts, support for regional museums, and continuous educational programs." 
        schema={donateSchema}
        breadcrumbs={[
          { name: "Home", url: typeof window !== 'undefined' ? window.location.origin : '' },
          { name: "Donate", url: typeof window !== 'undefined' ? `${window.location.origin}/donate` : '' }
        ]}
      />
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="uppercase tracking-[0.2em] text-sm font-semibold mb-4 text-earth-accent">Make an Impact</p>
            <h1 className="font-serif text-5xl md:text-7xl font-semibold mb-8">Support Our <br /> Heritage</h1>
            <p className="text-lg text-earth-dark/70 mb-10 max-w-lg leading-relaxed">
              Your donation directly enables the digitization of artifacts, support for regional museums, and continuous educational programs reaching communities across the globe.
            </p>
            <div className="flex flex-col gap-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-earth-accent/20 flex items-center justify-center text-earth-accent flex-shrink-0">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-earth-dark">Preservation</h3>
                  <p className="text-earth-dark/60 text-sm">Funding tools and tech to digitize vulnerable archives.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-earth-accent/20 flex items-center justify-center text-earth-accent flex-shrink-0">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-earth-dark">Education</h3>
                  <p className="text-earth-dark/60 text-sm">Building e-learning resources for Uganda's youth.</p>
                </div>
              </div>
            </div>

            <h2 className="font-serif text-2xl font-medium mb-5">Ways to Give</h2>
            <div className="flex flex-col gap-4">
              <div className="bg-stone/30 border border-earth-dark/10 rounded-3xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Landmark className="w-5 h-5 text-earth-accent" />
                  <h3 className="font-bold text-earth-dark">Bank Transfer</h3>
                  {!BANK_DETAILS_CONFIRMED && (
                    <span className="text-[10px] uppercase tracking-widest font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                      To be confirmed
                    </span>
                  )}
                </div>
                <dl className="text-sm text-earth-dark/80 space-y-1">
                  <div className="flex gap-2"><dt className="font-semibold w-28 shrink-0">Bank</dt><dd>{BANK_NAME}</dd></div>
                  <div className="flex gap-2"><dt className="font-semibold w-28 shrink-0">Account name</dt><dd>{BANK_ACCOUNT_NAME}</dd></div>
                  <div className="flex gap-2"><dt className="font-semibold w-28 shrink-0">Account number</dt><dd>{BANK_ACCOUNT_NUMBER}</dd></div>
                </dl>
              </div>

              <div className="bg-stone/30 border border-earth-dark/10 rounded-3xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Smartphone className="w-5 h-5 text-earth-accent" />
                  <h3 className="font-bold text-earth-dark">Mobile Money (MTN / Airtel)</h3>
                  {!MOMO_DETAILS_CONFIRMED && (
                    <span className="text-[10px] uppercase tracking-widest font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                      To be confirmed
                    </span>
                  )}
                </div>
                <dl className="text-sm text-earth-dark/80 space-y-1">
                  <div className="flex gap-2"><dt className="font-semibold w-28 shrink-0">Number</dt><dd>{MOMO_NUMBER}</dd></div>
                  <div className="flex gap-2"><dt className="font-semibold w-28 shrink-0">Registered to</dt><dd>{MOMO_NAME}</dd></div>
                </dl>
              </div>

              {!DETAILS_CONFIRMED && (
                <p className="text-xs text-earth-muted">
                  These payment details are being finalized. In the meantime, email{" "}
                  <a href="mailto:icomuganda@gmail.com" className="underline hover:text-earth-accent">icomuganda@gmail.com</a>{" "}
                  to arrange your donation directly.
                </p>
              )}
            </div>
          </div>

          <form action="https://formsubmit.co/icomuganda@gmail.com" method="POST" className="bg-stone/30 rounded-[40px] border border-earth-dark/10 text-earth-dark p-8 md:p-12">
            <input type="hidden" name="_subject" value="New Donation Pledge (ICOM Uganda)" />
            <input
              type="hidden"
              name="_autoresponse"
              value={PLEDGE_AUTORESPONSE}
            />

            <h2 className="font-serif text-3xl font-medium mb-2">Pledge a Donation</h2>
            <p className="text-sm text-earth-dark/60 mb-8">Let us know a donation is on its way so we can follow up and say thank you — this form doesn't process payment itself.</p>

            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-xs uppercase tracking-widest text-earth-muted font-bold mb-2">Amount (USD/UGX)</label>
                <input type="text" name="Amount" placeholder="e.g. 50 USD" required className="w-full bg-white border border-stone rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-earth-accent/50" />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-earth-muted font-bold mb-2">Your Name</label>
                <input type="text" name="Name" placeholder="Full Name" required className="w-full bg-white border border-stone rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-earth-accent/50" />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-earth-muted font-bold mb-2">Your Email <span className="normal-case font-normal text-stone-500">(To confirm your pledge)</span></label>
                <input type="email" name="email" placeholder="example@email.com" required className="w-full bg-white border border-stone rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-earth-accent/50" />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-earth-muted font-bold mb-2">Date to Donate</label>
                <input type="date" name="Date to Donate" required className="w-full bg-white border border-stone rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-earth-accent/50" />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-earth-muted font-bold mb-2">Fund Designation</label>
                <select name="Fund Designation" className="w-full bg-white border border-stone rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-earth-accent/50">
                  <option>General Fund</option>
                  <option>Digitization Project</option>
                  <option>Community Grants</option>
                </select>
              </div>
            </div>

            <button type="submit" className="w-full py-4 bg-earth-dark text-white rounded-full font-bold uppercase tracking-widest text-sm hover:bg-earth-accent transition-colors shadow-lg">
              Pledge Donation
            </button>

            <p className="text-xs text-center text-earth-muted mt-6">ICOM Uganda is a registered non-profit.{" "}
              {DETAILS_CONFIRMED
                ? "Use the bank transfer or mobile money details on this page to complete your donation."
                : "We'll email you payment details to complete your donation."}</p>
          </form>
        </div>
      </div>
    </div>
  );
}
