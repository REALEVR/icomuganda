import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Museum } from "../data/museums";
import { museumStatus } from "../lib/openingHours";
import { StatusText } from "./ui";

/** Logo on a plain plate, so every museum gets the same dignity whatever art it sent. */
export function LogoPlate({ museum, className = "" }: { museum: Museum; className?: string }) {
  const [failed, setFailed] = useState(false); // a listing's logo can disappear; show its initial instead
  return (
    <span className={`flex items-center justify-center overflow-hidden rounded-md border border-line bg-white p-2 ${className}`}>
      {(museum.logo || museum.img) && !failed ? (
        <img src={museum.logo || museum.img} alt="" loading="lazy" onError={() => setFailed(true)} className="max-h-full max-w-full object-contain" />
      ) : (
        <span aria-hidden="true" className="display display-md text-icom">{museum.name.charAt(0)}</span>
      )}
    </span>
  );
}

export function MuseumList({ museums }: { museums: Museum[] }) {
  return (
    <ul className="pane overflow-hidden px-4 sm:px-6">
      {museums.map((museum) => (
        <li key={museum.id} className="border-b border-icom/15 last:border-0">
          <Link
            to={`/museums/${museum.id}`}
            className="group grid grid-cols-[4rem_1fr] items-center gap-x-5 gap-y-1 py-5 transition-colors hover:bg-white/60 md:grid-cols-[5.5rem_minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1.1fr)_1.5rem] md:gap-x-8 md:-mx-6 md:px-6"
          >
            <LogoPlate museum={museum} className="row-span-3 size-16 self-start md:row-span-1 md:h-16 md:w-22" />
            <span>
              <span className="display display-sm block decoration-icom-light decoration-3 underline-offset-6 group-hover:underline">{museum.name}</span>
              <span className="mt-1 block text-base text-slate">{museum.culture}</span>
            </span>
            <span className="text-base">{museum.region === "Virtual" ? "Online" : museum.location || museum.region || "Address not published"}</span>
            <span className="text-base">
              {museumStatus(museum) ? <StatusText status={museumStatus(museum)} className="leading-snug" /> : <span className="text-slate md:pl-4.5">Ask the museum for hours</span>}
              {museum.admission && <span className="block text-slate md:pl-4.5">{museum.admission.replace(/^Standard: /, "")}</span>}
            </span>
            <ArrowRight aria-hidden="true" className="hidden size-5 transition-transform group-hover:translate-x-1 md:block" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
