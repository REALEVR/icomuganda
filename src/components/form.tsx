import type { ReactNode } from "react";
import { Loader2 } from "lucide-react";

/** Label above, control below. "required" shows as a word, not only a star. */
export function Field({ id, label, hint, wide, children }: { id: string; label: string; hint?: string; wide?: boolean; children: ReactNode; key?: string }) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={id} className="label">{label}{hint && <span className="hint"> ({hint})</span>}</label>
      {children}
    </div>
  );
}

export function FormSection({ title, note, children }: { title: string; note?: ReactNode; children: ReactNode }) {
  return (
    <fieldset className="border-t border-ink pt-8 pb-12">
      <legend className="float-left mb-6 w-full"><span className="display display-md">{title}</span></legend>
      {note && <p className="clear-both mb-6 max-w-[56ch] text-slate">{note}</p>}
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

export const fieldGrid = "grid gap-x-6 gap-y-5 sm:grid-cols-2";

export function SubmitButton({ busy, children }: { busy?: boolean; children: ReactNode }) {
  return (
    <button type="submit" disabled={busy} className="btn btn-primary min-h-14 px-8 text-lg disabled:opacity-70">
      {busy ? <><Loader2 aria-hidden="true" className="size-5 animate-spin" /> Sending</> : children}
    </button>
  );
}
