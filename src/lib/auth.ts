import { FirebaseError } from "firebase/app";
import { GoogleAuthProvider, User, onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { EMAIL } from "../data/site";
import { auth } from "./firebase";

/*
 * Google only allows sign-in from sites on the Firebase project's list:
 * Authentication > Settings > Authorized domains. "icomuganda.com" covers "www." too.
 */
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

// Lasts until the page is reloaded; only Google Chat needs it. Being signed in does not depend on it.
let accessToken: string | null = null;

/** Calls back with the signed-in person, or null, now and whenever it changes. */
export const watchUser = (onChange: (user: User | null) => void) => onAuthStateChanged(auth, onChange);

export async function googleSignIn(): Promise<{ user: User; accessToken: string | null }> {
  const result = await signInWithPopup(auth, provider);
  accessToken = GoogleAuthProvider.credentialFromResult(result)?.accessToken ?? null;
  return { user: result.user, accessToken };
}

export const getAccessToken = () => accessToken;

export async function logout() {
  accessToken = null;
  await signOut(auth);
}

/** What to tell someone when sign-in fails. Null when they closed the window themselves. */
export function signInProblem(err: unknown): string | null {
  switch (err instanceof FirebaseError ? err.code : "") {
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return null;
    case "auth/popup-blocked":
      return "Your browser blocked the Google window. Allow pop-ups for this site, then try again.";
    case "auth/network-request-failed":
      return "We couldn't reach Google. Check your connection and try again.";
    case "auth/unauthorized-domain":
      return `Google sign-in isn't switched on for this site yet. Please email ${EMAIL}.`;
    default:
      return `Google sign-in didn't finish. Please try again, or email ${EMAIL}.`;
  }
}
