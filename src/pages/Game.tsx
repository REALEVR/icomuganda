import { useEffect, useRef, useState } from "react";
import { GoogleAuthProvider, User, onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { Check, X } from "lucide-react";
import { GoogleSignInButton } from "../components/GoogleSignInButton";
import { Leaderboard } from "../components/Leaderboard";
import { SEO } from "../components/SEO";
import { PageIntro, Photo } from "../components/ui";
import { QUIZ } from "../data/quiz";
import { auth, db } from "../lib/firebase";
import { cn } from "../lib/utils";

const POINTS = 10;

/** Saves points to the player's running total and returns the new total. */
async function addPoints(user: User, points: number): Promise<number> {
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  const now = new Date().toISOString();
  const displayName = user.displayName || "Player";
  if (!snap.exists()) {
    await setDoc(ref, { uid: user.uid, email: user.email || "", displayName, score: points, createdAt: now, updatedAt: now });
    return points;
  }
  const total = (snap.data().score || 0) + points;
  if (points > 0) await updateDoc(ref, { score: total, updatedAt: now, displayName });
  return total;
}

export function Game() {
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState<string | null>(null);
  const [round, setRound] = useState(0);
  const [user, setUser] = useState<User | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [saveError, setSaveError] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const saving = useRef(false);

  const finished = index === QUIZ.length;
  const question = QUIZ[index];

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  // Save the round once: when it ends, or when a guest signs in afterwards.
  useEffect(() => {
    if (!finished || !user || total !== null || saving.current) return;
    saving.current = true;
    addPoints(user, round * POINTS)
      .then(setTotal)
      .catch((err) => {
        console.error(err);
        setSaveError(true);
      })
      .finally(() => {
        saving.current = false;
      });
  }, [finished, user, total, round]);

  const choose = (option: string) => {
    if (guess) return;
    setGuess(option);
    if (option === question.correct) setRound(round + 1);
  };
  const next = () => {
    setGuess(null);
    setIndex(index + 1);
  };
  const restart = () => {
    setIndex(0);
    setGuess(null);
    setRound(0);
    setTotal(null);
    setSaveError(false);
  };
  const signIn = async () => {
    setSigningIn(true);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (err) {
      console.error(err);
    } finally {
      setSigningIn(false);
    }
  };

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return (
    <>
      <SEO
        title="Object quiz | ICOM Uganda"
        description="Six objects from Uganda's Museum Fair, six questions. How closely can you look?"
        breadcrumbs={[{ name: "Home", url: origin }, { name: "Object quiz", url: `${origin}/game` }]}
      />
      <PageIntro title="Look closer">
        <p>Six objects from the Museum Fair, six questions. The answer is often in the picture.</p>
      </PageIntro>

      <div className="wrap pb-24 lg:pb-32">
        {!finished ? (
          <div className="grid gap-8 lg:grid-cols-12">
            <Photo key={question.photo} name={question.photo} alt={question.alt} eager className="object-in aspect-[4/3] lg:col-span-7" sizes="(min-width: 1024px) 58vw, 100vw" />
            <div className="lg:col-span-5">
              <p className="text-slate">Question {index + 1} of {QUIZ.length}</p>
              <h2 className="display display-md mt-2">{question.question}</h2>
              <div className="mt-6 grid gap-3">
                {question.options.map((option) => {
                  const right = guess !== null && option === question.correct;
                  const wrong = guess === option && !right;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => choose(option)}
                      aria-disabled={guess !== null}
                      className={cn(
                        "flex min-h-14 items-center justify-between gap-4 rounded-md border-2 px-5 py-3 text-left font-medium",
                        guess === null && "border-[#8595a0] hover:border-icom hover:bg-wall",
                        guess !== null && "border-line",
                        right && "border-[#0b6b3a] bg-[#e7f5ec]",
                        wrong && "border-[#a8201a] bg-[#fdeeed]",
                      )}
                    >
                      {option}
                      {right && <Check aria-label="Right answer" className="size-5 shrink-0 text-[#0b6b3a]" />}
                      {wrong && <X aria-label="Your answer" className="size-5 shrink-0 text-[#a8201a]" />}
                    </button>
                  );
                })}
              </div>
              <div role="status" className="mt-6 min-h-32">
                {guess && (
                  <>
                    <p><strong>{guess === question.correct ? "That's right. " : `It's “${question.correct}”. `}</strong>{question.fact}</p>
                    <button type="button" onClick={next} className="btn btn-primary mt-5">{index === QUIZ.length - 1 ? "See your score" : "Next object"}</button>
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-14 border-t border-ink pt-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="display display-lg" role="status">You got {round} of {QUIZ.length}</h2>
              <p className="lede mt-4 text-slate">
                {total !== null ? `Saved. Your total is now ${total} points.` : `That's ${round * POINTS} points.`}
                {!user && " Sign in with Google to save them and see the leaderboard."}
              </p>
              {saveError && <p role="alert" className="mt-3 font-medium text-[#a8201a]">Your score didn't save. Check your connection and play again.</p>}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button type="button" onClick={restart} className="btn btn-primary">Play again</button>
                {user ? (
                  <button type="button" onClick={() => signOut(auth)} className="link min-h-11">Sign out {user.displayName}</button>
                ) : (
                  <GoogleSignInButton onClick={signIn} isLoading={signingIn} />
                )}
              </div>
            </div>
            {user && <Leaderboard user={user} refresh={total} />}
          </div>
        )}
      </div>
    </>
  );
}
