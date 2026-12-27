import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { User } from "firebase/auth";
import { SEO } from "../components/SEO";
import { PageIntro } from "../components/ui";
import { EMAIL } from "../data/site";
import { GoogleSignInButton } from "../components/GoogleSignInButton";
import { googleSignIn, initAuth, logout } from "../lib/auth";
import { isNetworkAdmin } from "../lib/admin";
import {
  MuseumApplication,
  NetworkMuseumRecord,
  approveApplication,
  listApplications,
  listApprovedMuseums,
  rejectApplication,
  removeMuseumFromDirectory,
} from "../lib/museumNetwork";

export function AdminMuseums() {
  const [authChecked, setAuthChecked] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [applications, setApplications] = useState<MuseumApplication[]>([]);
  const [museums, setMuseums] = useState<NetworkMuseumRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = initAuth(
      (authedUser) => {
        setUser(authedUser);
        setAuthChecked(true);
      },
      () => {
        setUser(null);
        setAuthChecked(true);
      }
    );
    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const admin = isNetworkAdmin(user);

  const refresh = async () => {
    setLoadingData(true);
    setError("");
    try {
      const [apps, live] = await Promise.all([listApplications(), listApprovedMuseums()]);
      setApplications(apps);
      setMuseums(live);
    } catch (err) {
      console.error(err);
      setError("That didn't work. Check your connection and try again.");
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (admin) refresh();
  }, [admin]);

  const handleApprove = async (app: MuseumApplication) => {
    setBusyId(app.id);
    try {
      await approveApplication(app);
      await refresh();
    } catch (err) {
      console.error(err);
      setError("That didn't work. Check your connection and try again.");
    } finally {
      setBusyId(null);
    }
  };

  const handleReject = async (app: MuseumApplication) => {
    setBusyId(app.id);
    try {
      await rejectApplication(app.id);
      await refresh();
    } catch (err) {
      console.error(err);
      setError("That didn't work. Check your connection and try again.");
    } finally {
      setBusyId(null);
    }
  };

  const handleRemove = async (id: string) => {
    if (!confirm("Remove this museum from the public directory?")) return;
    setBusyId(id);
    try {
      await removeMuseumFromDirectory(id);
      await refresh();
    } catch (err) {
      console.error(err);
      setError("That didn't work. Check your connection and try again.");
    } finally {
      setBusyId(null);
    }
  };

  const pending = applications.filter((a) => a.status === "pending");
  const reviewed = applications.filter((a) => a.status !== "pending");

  return (
    <>
      <SEO title="Network admin | ICOM Uganda" description="Review museum applications to the East African Museum Network." />
      <PageIntro title="Network admin">
        <p>Review applications and manage the public directory.</p>
        {user && <button type="button" onClick={() => logout()} className="link mt-3 min-h-11 text-base">Sign out {user.email}</button>}
      </PageIntro>

      <div className="wrap min-h-[50vh] pb-24">
        {error && <p role="alert" className="mb-8 border-l-4 border-[#a8201a] bg-[#fdeeed] p-5 font-medium">{error}</p>}
        {!authChecked ? (
          <p role="status" className="text-slate">Checking your sign-in</p>
        ) : !user ? (
          <div className="border-t border-ink pt-8">
            <p className="mb-6 max-w-[48ch]">Sign in with the ICOM Uganda Google account to review applications.</p>
            <GoogleSignInButton
              isLoading={signingIn}
              onClick={async () => {
                setSigningIn(true);
                try {
                  // The sign-in listener can fire before the access token is ready, so use the result directly.
                  const result = await googleSignIn();
                  if (result) setUser(result.user);
                } catch (err) {
                  console.error(err);
                } finally {
                  setSigningIn(false);
                }
              }}
            />
          </div>
        ) : !admin ? (
          <p className="border-t border-ink pt-8">{user.email} can't review applications. If that's a mistake, contact {EMAIL}.</p>
        ) : (
          <div className="grid gap-16">
            <section>
              <h2 className="display display-md mb-5">Waiting for review ({pending.length})</h2>
              {loadingData ? (
                <p role="status" className="text-slate">Loading applications</p>
              ) : pending.length === 0 ? (
                <p className="border-t border-ink pt-5 text-slate">Nothing to review. New applications appear here.</p>
              ) : (
                <ul className="border-t border-ink">
                  {pending.map((app) => (
                    <li key={app.id} className="grid gap-5 border-b border-line py-6 md:grid-cols-[1fr_auto] md:items-start">
                      <div className="min-w-0">
                        <h3 className="display display-sm">{app.museumName}</h3>
                        <p className="text-slate">{app.region}, {app.country}. {app.culture}</p>
                        <p className="mt-3 max-w-[70ch]">{app.description}</p>
                        <p className="mt-3 text-base">
                          {app.contactName}, <a href={`mailto:${app.contactEmail}`} className="link">{app.contactEmail}</a>
                          {app.contactPhone && `, ${app.contactPhone}`}
                          {app.website && <>, <a href={app.website} target="_blank" rel="noopener noreferrer" className="link">website</a></>}
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <button type="button" disabled={busyId === app.id} onClick={() => handleApprove(app)} className="btn btn-primary disabled:opacity-60">Approve</button>
                        <button type="button" disabled={busyId === app.id} onClick={() => handleReject(app)} className="btn btn-outline disabled:opacity-60">Reject</button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section>
              <h2 className="display display-md mb-5">In the directory ({museums.length})</h2>
              <ul className="border-t border-ink">
                {museums.map((m) => (
                  <li key={m.id} className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-4">
                    <span><Link to={`/museums/${m.id}`} className="link">{m.name}</Link><span className="block text-base text-slate">{m.region}, {m.country}</span></span>
                    <button type="button" disabled={busyId === m.id} onClick={() => handleRemove(m.id)} aria-label={`Remove ${m.name} from the directory`} className="link min-h-11 !text-[#a8201a]">Remove</button>
                  </li>
                ))}
              </ul>
            </section>

            {reviewed.length > 0 && (
              <section>
                <h2 className="display display-md mb-5">Reviewed</h2>
                <ul className="border-t border-ink">
                  {reviewed.map((app) => (
                    <li key={app.id} className="flex justify-between gap-4 border-b border-line py-3"><span>{app.museumName}</span><span className="text-slate">{app.status === "approved" ? "Approved" : "Rejected"}</span></li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}
      </div>
    </>
  );
}
