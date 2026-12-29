import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { GoogleAuthProvider, User, onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { ArrowRight, Check, X } from "lucide-react";
import { GoogleSignInButton } from "../components/GoogleSignInButton";
import { Leaderboard } from "../components/Leaderboard";
import { SEO } from "../components/SEO";
import { PageIntro, Photo, Weave } from "../components/ui";
import { QUIZ } from "../data/quiz";
import { WORLD_QUIZ, WORLD_ROUND } from "../data/worldQuiz";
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

interface Question {
  question: string;
  options: string[];
  correct: string;
  fact: string;
  photo?: string;
  alt?: string;
}

const GAMES = {
  world: {
    title: "Museums of the world",
    intro: `${WORLD_ROUND} questions about famous museums, from Kampala to Cape Town and Paris.`,
    description: "A quick quiz about famous museums around the world, from Kampala to Cape Town and Paris.",
    next: "Next question",
  },
  objects: {
    title: "Look closer",
    intro: "Six objects from the Museum Fair, six questions. The answer is often in the picture.",
    description: "Six objects from Uganda's Museum Fair, six questions. How closely can you look?",
    next: "Next object",
  },
} as const;
type GameId = keyof typeof GAMES;

function shuffled<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function deal(game: GameId): Question[] {
  if (game === "objects") return QUIZ;
  return shuffled(WORLD_QUIZ).slice(0, WORLD_ROUND).map((q) => ({ ...q, options: shuffled(q.options) }));
}

/** /game lets people choose; /game/world and /game/objects are the games. */
export function Game() {
  const { id } = useParams<{ id: string }>();
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  if (!id) return <ChooseGame origin={origin} />;
  if (!(id in GAMES)) return <Navigate to="/game" replace />;
  const game = id as GameId;
  return (
    <>
      <SEO
        title={`${GAMES[game].title}: museum quiz | ICOM Uganda`}
        description={GAMES[game].description}
        breadcrumbs={[{ name: "Home", url: origin }, { name: "Quizzes", url: `${origin}/game` }, { name: GAMES[game].title, url: `${origin}/game/${game}` }]}
      />
      {/* Smaller than other pages' headings, so the first question is in view. */}
      <header className="wrap pt-28 pb-8 lg:pt-32">
        <Link to="/game" className="link inline-flex min-h-11 items-center">← Both quizzes</Link>
        <h1 className="display display-lg mt-2">{GAMES[game].title}</h1>
        <p className="mt-3 text-slate">{GAMES[game].intro}</p>
      </header>
      <Round key={game} game={game} />
    </>
  );
}

function ChooseGame({ origin }: { origin: string }) {
  return (
    <>
      <SEO
        title="Museum quizzes | ICOM Uganda"
        description="Two short quizzes: famous museums around the world, and objects from Uganda's own Museum Fair."
        breadcrumbs={[{ name: "Home", url: origin }, { name: "Quizzes", url: `${origin}/game` }]}
      />
      <PageIntro title="Play a quiz"><p>Two short games. Anyone can play, and you don't need an account.</p></PageIntro>
      <ul className="wrap grid gap-x-8 gap-y-14 pb-24 md:grid-cols-2 lg:pb-32">
        {(["world", "objects"] as const).map((game) => (
          <li key={game}>
            <Link to={`/game/${game}`} className="group block">
              {game === "world" ? (
                <span className="relative block aspect-[4/3] overflow-hidden rounded-photo bg-icom-deep"><Weave reach={900} className="absolute inset-0 h-full w-full scale-125" /></span>
              ) : (
                <Photo name="gourd" alt="" eager className="aspect-[4/3]" />
              )}
              <span className="display display-md mt-6 flex items-center justify-between gap-4 decoration-icom-light decoration-3 underline-offset-6 group-hover:underline">
                {GAMES[game].title}
                <ArrowRight aria-hidden="true" className="size-7 shrink-0 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-2 block text-slate">{GAMES[game].intro}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function Round({ game }: { game: GameId; key?: string }) {
  const [questions, setQuestions] = useState(() => deal(game));
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState<string | null>(null);
  const [round, setRound] = useState(0);
  const [user, setUser] = useState<User | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [saveError, setSaveError] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const saving = useRef(false);
  const board = useRef<HTMLDivElement>(null);

  const finished = index === questions.length;
  const question = questions[index];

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
    board.current?.scrollIntoView({ block: "start" });
    setGuess(null);
    setIndex(index + 1);
  };
  const restart = () => {
    setQuestions(deal(game));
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

  return (
      <div ref={board} className="wrap scroll-mt-24 pb-24 lg:scroll-mt-28 lg:pb-32">
        {!finished ? (
          <div className="grid gap-8 lg:grid-cols-12">
            {question.photo ? (
              <Photo key={question.photo} name={question.photo} alt={question.alt ?? ""} eager className="object-in aspect-[3/2] lg:col-span-7" sizes="(min-width: 1024px) 58vw, 100vw" />
            ) : (
              <div className="on-dark relative flex min-h-56 items-end overflow-hidden rounded-photo bg-icom-deep p-6 text-white sm:p-10 lg:col-span-7 lg:min-h-[26rem]">
                <Weave reach={900} className="absolute inset-0 h-full w-full opacity-45" />
                <div key={question.question} className="object-in relative">
                  <p className="mb-3 text-mist">Question {index + 1} of {questions.length}</p>
                  <h2 className="display display-lg max-w-[18ch]">{question.question}</h2>
                </div>
              </div>
            )}
            <div className="lg:col-span-5">
              {question.photo && <p className="text-slate">Question {index + 1} of {questions.length}</p>}
              {question.photo && <h2 className="display display-md mt-2">{question.question}</h2>}
              <div className={cn("grid gap-3", question.photo && "mt-6")}>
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
                        "flex min-h-14 items-center justify-between gap-4 rounded-full border-2 bg-white/70 px-6 py-3 text-left font-medium",
                        guess === null && "border-[#8595a0] hover:border-icom hover:bg-white",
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
                    <p><strong>{guess === question.correct ? "That's right. " : `The answer is “${question.correct}”. `}</strong>{question.fact}</p>
                    <button type="button" onClick={next} className="btn btn-primary mt-5">{index === questions.length - 1 ? "See your score" : GAMES[game].next}</button>
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-14 border-t border-ink pt-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="display display-lg" role="status">You got {round} of {questions.length}</h2>
              <p className="lede mt-4 text-slate">
                {total !== null ? `Saved. Your total is now ${total} points.` : `That's ${round * POINTS} points.`}
                {!user && " Sign in with Google to save them and see the leaderboard."}
              </p>
              {saveError && <p role="alert" className="mt-3 font-medium text-[#a8201a]">Your score didn't save. Check your connection and play again.</p>}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button type="button" onClick={restart} className="btn btn-primary">Play again</button>
                <Link to={game === "world" ? "/game/objects" : "/game/world"} className="btn btn-outline">Try the other quiz</Link>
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
  );
}
