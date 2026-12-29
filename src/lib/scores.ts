/** Quiz scores, kept on the player's own device. No account, and nothing is sent anywhere. */

const STORE = "icomuganda-quiz-scores";

export interface Best {
  right: number;
  of: number;
}
export interface Scores {
  points: number;
  rounds: number;
  best: Record<string, Best>;
}

const whole = (value: unknown) => (typeof value === "number" && Number.isInteger(value) && value >= 0 ? value : 0);

export function readScores(): Scores {
  const scores: Scores = { points: 0, rounds: 0, best: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || "{}");
    scores.points = whole(saved?.points);
    scores.rounds = whole(saved?.rounds);
    for (const [quiz, best] of Object.entries<Partial<Best> | null>(saved?.best ?? {})) {
      if (whole(best?.of)) scores.best[quiz] = { right: Math.min(whole(best?.right), whole(best?.of)), of: whole(best?.of) };
    }
  } catch {
    // Storage is blocked or damaged: start from nothing.
  }
  return scores;
}

export interface SavedRound {
  scores: Scores;
  newBest: boolean; // beat an earlier round, so never true the first time
  kept: boolean; // false when the browser refuses to store anything
}

export function saveRound(quiz: string, right: number, of: number, points: number): SavedRound {
  const scores = readScores();
  const before = scores.best[quiz];
  scores.points += points;
  scores.rounds += 1;
  if (!before || right > before.right) scores.best[quiz] = { right, of };
  let kept = true;
  try {
    localStorage.setItem(STORE, JSON.stringify(scores));
  } catch {
    kept = false;
  }
  return { scores, newBest: !!before && right > before.right, kept };
}

export function clearScores() {
  try {
    localStorage.removeItem(STORE);
  } catch {
    // Nothing was stored.
  }
}
