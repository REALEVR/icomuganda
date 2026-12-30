import React, { useEffect, useState } from "react";
import { getAccessToken, googleSignIn, signInProblem, watchUser } from "../lib/auth";
import { GoogleSignInButton } from "./GoogleSignInButton";
import { Field } from "./form";

export function ChatFeedback() {
  const [spaces, setSpaces] = useState<any[]>([]);
  const [selectedSpace, setSelectedSpace] = useState<string>("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Posting needs a Google Chat token, which a page reload clears, so ask again when it is missing.
  useEffect(
    () =>
      watchUser((user) => {
        const token = getAccessToken();
        setNeedsAuth(!user || !token);
        if (user && token) fetchSpaces(token);
      }),
    [],
  );

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setError(null);
    try {
      const result = await googleSignIn();
      if (!result.accessToken) throw new Error("Google sent no access token.");
      setNeedsAuth(false);
      fetchSpaces(result.accessToken);
    } catch (err: any) {
      console.error('Login failed:', err);
      setError(signInProblem(err));
    } finally {
      setIsLoggingIn(false);
    }
  };

  const fetchSpaces = async (token: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("https://chat.googleapis.com/v1/spaces", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!response.ok) throw new Error("Failed to load spaces.");
      
      const data = await response.json();
      setSpaces(data.spaces || []);
      if (data.spaces?.length > 0) {
        setSelectedSpace(data.spaces[0].name);
      }
    } catch (err) {
      console.error("Fetch spaces error:", err);
      setError("We couldn't load your Google Chat spaces.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !selectedSpace) return;
    
    // Explicit user confirmation for sending a message
    const confirmed = window.confirm(`Post this comment to the selected Google Chat space?`);
    if (!confirmed) return;

    setSending(true);
    setError(null);
    try {
      const token = getAccessToken();
      const response = await fetch(`https://chat.googleapis.com/v1/${selectedSpace}/messages`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: message })
      });

      if (!response.ok) {
        throw new Error("Failed to send message to Google Chat.");
      }

      setSuccess(true);
      setMessage("");
      setTimeout(() => setSuccess(false), 5000);
    } catch (err: any) {
      console.error("Error sending message:", err);
      setError("Your comment didn't post. Check that you can write in that space, then try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <h2 className="display display-md">Use Google Chat?</h2>
        <p className="mt-3 max-w-[44ch] text-slate">If you share a Google Chat space with us, you can post your comments there from here.</p>
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        {needsAuth ? (
          <GoogleSignInButton onClick={handleLogin} isLoading={isLoggingIn} />
        ) : loading ? (
          <p role="status" className="text-slate">Loading your spaces</p>
        ) : spaces.length === 0 ? (
          <p className="text-slate">You aren't in any Google Chat spaces yet. Please use the message form instead.</p>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-5">
            <Field id="space" label="Space">
              <select id="space" value={selectedSpace} onChange={(e) => setSelectedSpace(e.target.value)} className="field">
                {spaces.map((space) => <option key={space.name} value={space.name}>{space.displayName || "Unnamed space"}</option>)}
              </select>
            </Field>
            <Field id="comment" label="Comment">
              <textarea id="comment" value={message} onChange={(e) => setMessage(e.target.value)} rows={4} required className="field" />
            </Field>
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" disabled={!message.trim() || !selectedSpace || sending} className="btn btn-primary disabled:opacity-60">{sending ? "Sending" : "Post to Google Chat"}</button>
              <span role="status" className="text-slate">{success && "Posted."}</span>
            </div>
          </form>
        )}
        {error && <p role="alert" className="mt-4 font-medium text-[#a8201a]">{error}</p>}
      </div>
    </div>
  );
}
