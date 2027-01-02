import type { ReactNode } from "react";
import type { Museum } from "../data/museums";
import { telHref, whatsappHref } from "../lib/phone";

const LINK = "link inline-flex min-h-11 items-center [overflow-wrap:anywhere]";

function Line({ label, children }: { label: string; children: ReactNode }) {
  return (
    <dd className="flex flex-wrap items-start gap-x-3">
      <span className="inline-flex min-h-11 min-w-20 items-center text-slate">{label}</span>
      <span className="flex min-w-0 max-w-full flex-col items-start">{children}</span>
    </dd>
  );
}

/** The "Contact" row on a museum's page. Without published details it points to ICOM Uganda. */
export function ContactRow({ museum }: { museum: Museum }) {
  const contact = museum.contact;
  return (
    <div className="border-b border-icom/15 last:border-0 py-5">
      <dt className="font-semibold">Contact</dt>
      {!contact && (
        <dd className="mt-1">
          No contact details published yet. <a className={LINK} href={`mailto:icomuganda@gmail.com?subject=${encodeURIComponent(museum.name)}`}>Ask ICOM Uganda</a>
        </dd>
      )}
      {contact?.note && <dd className="mt-1">{contact.note}</dd>}
      {contact?.phones && (
        <Line label="Phone">
          {contact.phones.map((phone) => <a key={phone} className={LINK} href={telHref(phone)}>{phone}</a>)}
        </Line>
      )}
      {contact?.whatsapp && (
        <Line label="WhatsApp">
          <a className={LINK} target="_blank" rel="noopener noreferrer" href={whatsappHref(contact.whatsapp)}>{contact.whatsapp}</a>
        </Line>
      )}
      {contact?.email && (
        <Line label="Email"><a className={LINK} href={`mailto:${contact.email}`}>{contact.email}</a></Line>
      )}
      {contact?.social?.map((account) => (
        <dd key={account.href}><a className={LINK} target="_blank" rel="noopener noreferrer" href={account.href}>{account.label}</a></dd>
      ))}
      {contact?.address && <dd className="mt-1">{contact.address}</dd>}
    </div>
  );
}
