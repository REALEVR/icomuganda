import React, { useState } from "react";
import { SEO } from "../components/SEO";
import { Field, FormSection, SubmitButton, fieldGrid } from "../components/form";
import { PageIntro, Photo } from "../components/ui";
import { EMAIL } from "../data/site";

// FormSubmit rejects submissions whose files add up to more than 10 MB.
const MAX_FILE_BYTES = 10_000_000;

// FormSubmit only emails fields that have a name, so every input below needs one.
const PROFESSIONAL_STATUSES = [
  {
    value: "Active museum professional",
    label: "I work in a museum",
    note: "Attach proof of employment",
    fields: [
      { name: "Institution", placeholder: "Your institution's name" },
      { name: "Job Title", placeholder: "Your title" },
    ],
  },
  {
    value: "Student in a museum-related programme",
    label: "I study on a museum-related programme",
    note: "Attach proof of enrolment",
    fields: [
      { name: "University or School", placeholder: "Name of your university or school" },
      { name: "Degree and Specialisation", placeholder: "Degree level and specialisation" },
    ],
  },
  {
    value: "Not a museum professional, but interested",
    label: "I don't work in a museum, but I care about museums and international co-operation",
    note: "Attach a CV",
    fields: [
      { name: "Organisation", placeholder: "Name of your organisation" },
      { name: "Title or Profession", placeholder: "Your title or profession" },
    ],
  },
];

const COMMITTEES = [
  ["AVICOM", "Audiovisual, New Technologies and Social Media"],
  ["CAMOC", "Museums of Cities"],
  ["CECA", "Education and Cultural Action"],
  ["CIMUSET", "Science and Technology"],
  ["CIPEG", "Egyptology"],
  ["COMCOL", "Collecting"],
  ["COSTUME", "Costume, Fashion and Textiles"],
  ["DEMHIST", "Historic House Museums"],
  ["DRMC", "Disaster Resilient Museums"],
  ["GLASS", "Glass"],
  ["ICAMT", "Architecture and Museum Techniques"],
  ["ICEthics", "Ethical Dilemmas"],
  ["ICFA", "Fine Arts"],
  ["ICLCM", "Literary and Composers' Museums"],
  ["ICMAH", "Archaeology and History"],
  ["ICME", "Ethnography"],
  ["ICMEMOHRI", "Memorial and Human Rights Museums"],
  ["ICOFOM", "Museology"],
  ["ICOM ARMS & MILITARY", "Arms and Military History"],
  ["ICOM COMMS", "Communications, Marketing, and Audience Engagement"],
  ["ICOM CONSERVATION", "Conservation"],
  ["ICOM DESIGN", "Decorative Arts and Design"],
  ["ICOM DOCUMENTATION", "Documentation"],
  ["ICOM EXHIBITIONS", "Exhibition Exchange"],
  ["ICOM MUSIC", "Instruments and Music"],
  ["ICOM SECURITY", "Museum Security"],
  ["ICOM STORAGE", "Collections in Storage"],
  ["ICOMON", "Money and Banking Museums"],
  ["ICR", "Regional Museums"],
  ["ICTOP", "Training of Personnel"],
  ["INTERCOM", "Museum Management"],
  ["NATHIST", "Natural History"],
  ["SOMUS", "Social Museology"],
  ["SUSTAIN", "Museums and Sustainable Development"],
  ["UMAC", "University Museums"],
];

function Choices({ legend, name, options }: { legend: string; name: string; options: string[] }) {
  return (
    <fieldset>
      <legend className="label">{legend}</legend>
      <div className="flex flex-wrap gap-x-6">
        {options.map((option, i) => (
          <label key={option} className="inline-flex min-h-11 items-center gap-2.5">
            <input type="radio" name={name} value={option} defaultChecked={i === 0} className="size-5 accent-icom" /> {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Membership() {
  const [professionalStatus, setProfessionalStatus] = useState(PROFESSIONAL_STATUSES[0].value);
  const [fileName, setFileName] = useState("");
  const [fileError, setFileError] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const tooBig = !!file && file.size > MAX_FILE_BYTES;
    if (tooBig) e.target.value = "";
    setFileName(file && !tooBig ? file.name : "");
    setFileError(tooBig ? `${file.name} is larger than 10 MB. Please choose a smaller file.` : "");
  };

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return (
    <>
      <SEO
        title="Membership: apply to join ICOM | ICOM Uganda"
        description="Apply for ICOM membership through ICOM Uganda. Open to museum professionals, students and people who care about museums."
        breadcrumbs={[{ name: "Home", url: origin }, { name: "Membership", url: `${origin}/membership` }]}
      />
      <PageIntro title="Join ICOM">
        <p>One membership, more than 50,000 colleagues in over 130 countries, and free or reduced entry to museums around the world.</p>
      </PageIntro>

      <div className="wrap grid gap-14 pb-24 lg:grid-cols-12 lg:gap-8 lg:pb-32">
        <aside className="self-start lg:sticky lg:top-30 lg:col-span-4">
          <Photo name="reading-panels" alt="Four museum professionals talk around a plinth of publications" eager className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, 100vw" />
          <h2 className="display display-sm mt-8">How it works</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate">
            <li>Fill in this form and attach one document.</li>
            <li>The ICOM Uganda board reviews your application.</li>
            <li>We email you the result and explain the fee.</li>
          </ol>
          <p className="mt-6 text-slate">Questions? Write to <a href={`mailto:${EMAIL}`} className="link">{EMAIL}</a>.</p>
        </aside>

        <form action={`https://formsubmit.co/${EMAIL}`} method="POST" encType="multipart/form-data" className="lg:col-span-7 lg:col-start-6">
          <input type="hidden" name="_subject" value="New Membership Application (ICOM Uganda)" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_autoresponse" value="Thank you for your application to ICOM Uganda. Our team will review your details and get back to you shortly." />

          <FormSection title="About you">
            <div className={fieldGrid}>
              <Field id="title" label="Title">
                <select id="title" name="Title" className="field"><option>Ms</option><option>Mr</option><option>Other</option></select>
              </Field>
              <Field id="dob" label="Date of birth" hint="optional"><input id="dob" name="Date of Birth" placeholder="DD/MM/YYYY" autoComplete="bday" className="field" /></Field>
              <Field id="firstName" label="First name"><input id="firstName" name="First Name" required autoComplete="given-name" className="field" /></Field>
              <Field id="lastName" label="Last name"><input id="lastName" name="Last Name" required autoComplete="family-name" className="field" /></Field>
            </div>
          </FormSection>

          <FormSection title="How to reach you">
            <div className={fieldGrid}>
              <Field id="email" label="Email"><input id="email" type="email" name="email" required autoComplete="email" className="field" /></Field>
              <Field id="telephone" label="Telephone" hint="with country code"><input id="telephone" type="tel" name="Telephone" required autoComplete="tel" placeholder="+256" className="field" /></Field>
              <Field id="address" label="Street address" wide><input id="address" name="Address" required autoComplete="street-address" className="field" /></Field>
              <Field id="city" label="City"><input id="city" name="City" required autoComplete="address-level2" className="field" /></Field>
              <Field id="postalCode" label="Postal code" hint="optional"><input id="postalCode" name="Postal Code" autoComplete="postal-code" className="field" /></Field>
              <Field id="country" label="Country" wide><input id="country" name="Country" required autoComplete="country-name" className="field" /></Field>
              <Choices legend="Which contact details should we use?" name="Preferred Contact" options={["Personal", "Professional"]} />
              <Choices legend="Preferred language" name="Preferred Language" options={["English", "French", "Spanish"]} />
            </div>
          </FormSection>

          <FormSection title="Your work with museums">
            <div className="grid gap-3">
              {PROFESSIONAL_STATUSES.map((status) => (
                <div key={status.value} className="rounded-md border border-[#8595a0] has-checked:border-icom has-checked:ring-2 has-checked:ring-icom">
                  <label className="flex items-start gap-4 p-4">
                    <input
                      type="radio"
                      name="Professional Status"
                      value={status.value}
                      checked={professionalStatus === status.value}
                      onChange={() => setProfessionalStatus(status.value)}
                      className="mt-1 size-5 shrink-0 accent-icom"
                    />
                    <span><span className="font-semibold">{status.label}</span><span className="block text-base text-slate">{status.note}</span></span>
                  </label>
                  {professionalStatus === status.value && (
                    <div className="grid gap-4 px-4 pb-5 sm:grid-cols-2 sm:pl-13">
                      {status.fields.map((field) => (
                        <input key={field.name} name={field.name} aria-label={field.placeholder} placeholder={field.placeholder} className="field" />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <details className="mt-6">
              <summary className="link inline-flex min-h-11 items-center">Add your work address and contacts (optional)</summary>
              <div className={`${fieldGrid} mt-5`}>
                <Field id="proAddress" label="Work address" wide><input id="proAddress" name="Professional Address" className="field" /></Field>
                <Field id="proCity" label="City"><input id="proCity" name="Professional City" className="field" /></Field>
                <Field id="proPostalCode" label="Postal code"><input id="proPostalCode" name="Professional Postal Code" className="field" /></Field>
                <Field id="proCountry" label="Country"><input id="proCountry" name="Professional Country" className="field" /></Field>
                <Field id="proTelephone" label="Telephone"><input id="proTelephone" type="tel" name="Professional Telephone" placeholder="+256" className="field" /></Field>
                <Field id="proEmail" label="Work email"><input id="proEmail" type="email" name="Professional Email" className="field" /></Field>
                <Field id="proWebsite" label="Website"><input id="proWebsite" type="url" name="Professional Website" placeholder="https://" className="field" /></Field>
              </div>
            </details>
          </FormSection>

          <FormSection title="International committees" note="ICOM's committees each follow one subject. Choose the one you want a vote in, and up to three more to hear from.">
            <div className="grid gap-5">
              <Field id="votingCommittee" label="Committee you want to vote in">
                <select id="votingCommittee" name="Voting Committee" required className="field">
                  <option value="">Choose one</option>
                  {COMMITTEES.map(([value, subject]) => <option key={value} value={value}>{subject} ({value})</option>)}
                </select>
              </Field>
              <Field id="infoCommittees" label="Committees you want news from" hint="optional, up to three">
                <input id="infoCommittees" name="Committees for Information" placeholder="CECA, ICME, UMAC" className="field" />
              </Field>
            </div>
          </FormSection>

          <FormSection title="Document and declaration" note="Put your proof of employment, proof of enrolment or CV into one PDF, Word or ZIP file, up to 10 MB.">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <label className="btn btn-outline has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-icom">
                {fileName ? "Change file" : "Choose file"}
                <input type="file" name="attachment" onChange={handleFileChange} accept=".pdf,.doc,.docx,.zip" className="sr-only" />
              </label>
              <p role="status" className={`break-all ${fileError ? "font-medium text-[#a8201a]" : "text-slate"}`}>
                {fileError || (fileName ? `Attached: ${fileName}` : "No file chosen")}
              </p>
            </div>
            <label className="mt-8 flex gap-4">
              <input type="checkbox" id="agree" name="Agreement" value="Accepted the terms and the Code of Ethics for Museums" required className="mt-1 size-5 shrink-0 accent-icom" />
              <span>
                I have read and understood the information on this form and the GDPR regulations. I will not trade (buy or sell for profit) in cultural property, and I will follow ICOM's{" "}
                <a href="https://icom.museum/en/resources/standards-guidelines/code-of-ethics/" target="_blank" rel="noopener noreferrer" className="link">Code of Ethics for Museums</a>.
              </span>
            </label>
          </FormSection>

          <SubmitButton>Send application</SubmitButton>
        </form>
      </div>
    </>
  );
}
