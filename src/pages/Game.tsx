import { useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Check, X } from "lucide-react";
import { SEO } from "../components/SEO";
import { PageIntro, Photo, Weave } from "../components/ui";
import { QUIZ } from "../data/quiz";
import { WORLD_QUIZ, WORLD_ROUND } from "../data/worldQuiz";
import { clearScores, readScores, saveRound, type SavedRound } from "../lib/scores";
import { cn } from "../lib/utils";

const POINTS = 10;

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
  const [{ best }] = useState(readScores);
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
              {best[game] && <span className="mt-2 block font-semibold">Your best: {best[game].right} of {best[game].of}</span>}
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
  const [saved, setSaved] = useState<SavedRound | null>(null);
  const board = useRef<HTMLDivElement>(null);

  const finished = index === questions.length;
  const question = questions[index];

  const choose = (option: string) => {
    if (guess) return;
    setGuess(option);
    if (option === question.correct) setRound(round + 1);
  };
  const next = () => {
    board.current?.scrollIntoView({ block: "start" });
    if (index === questions.length - 1) setSaved(saveRound(game, round, questions.length, round * POINTS));
    setGuess(null);
    setIndex(index + 1);
  };
  const restart = () => {
    setQuestions(deal(game));
    setIndex(0);
    setGuess(null);
    setRound(0);
    setSaved(null);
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
              <div role="status"><h2 className="display display-lg">You got {round} of {questions.length}</h2></div>
              <p className="lede mt-4 text-slate">
                That's {round * POINTS} points.{saved?.newBest && " It's your best score yet."}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button type="button" onClick={restart} className="btn btn-primary">Play again</button>
                <Link to={game === "world" ? "/game/objects" : "/game/world"} className="btn btn-outline">Try the other quiz</Link>
              </div>
            </div>
            {saved && <YourScores saved={saved} onClear={() => setSaved(null)} />}
          </div>
        )}
      </div>
  );
}

function YourScores({ saved: { scores, kept }, onClear }: { saved: SavedRound; onClear: () => void }) {
  const clear = () => {
    if (!confirm("Clear your quiz scores on this device?")) return;
    clearScores();
    onClear();
  };
  const rows = [
    ...(["world", "objects"] as const).map((game) => [`Best in ${GAMES[game].title}`, scores.best[game] ? `${scores.best[game].right} of ${scores.best[game].of}` : "Not played yet"]),
    ["Rounds played", scores.rounds],
    ["Total points", scores.points],
  ];
  return (
    <section>
      <h2 className="display display-md mb-5">Your scores</h2>
      <dl className="border-t border-ink">
        {rows.map(([label, value]) => (
          <div key={label} className="flex min-h-13 items-center justify-between gap-4 border-b border-line px-2">
            <dt>{label}</dt>
            <dd className="shrink-0 font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      {kept ? (
        <p className="mt-4 text-base text-slate">
          Saved on this device only. <button type="button" onClick={clear} className="link min-h-11">Clear my scores</button>
        </p>
      ) : (
        <p role="alert" className="mt-4 font-medium text-[#a8201a]">Your browser is blocking storage, so this score won't be saved.</p>
      )}
    </section>
  );
}
