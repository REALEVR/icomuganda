import { useEffect, useState } from "react";
import { User } from "firebase/auth";
import { collection, getDocs, limit, orderBy, query } from "firebase/firestore";
import { db } from "../lib/firebase";
import { cn } from "../lib/utils";

interface Player {
  id: string;
  displayName?: string;
  score: number;
}

/** Top ten scores. The database shows these to signed-in players only. */
export function Leaderboard({ user, refresh }: { user: User; refresh: number | null }) {
  const [players, setPlayers] = useState<Player[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getDocs(query(collection(db, "users"), orderBy("score", "desc"), limit(10)))
      .then((snap) => setPlayers(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Player, "id">) }))))
      .catch((err) => {
        console.error("Could not load the leaderboard", err);
        setFailed(true);
      });
  }, [user, refresh]);

  return (
    <section>
      <h2 className="display display-md mb-5">Leaderboard</h2>
      {failed ? (
        <p className="text-slate">The leaderboard isn't available right now.</p>
      ) : !players ? (
        <p role="status" className="text-slate">Loading scores</p>
      ) : players.length === 0 ? (
        <p className="text-slate">No scores yet. Yours could be the first.</p>
      ) : (
        <ol className="border-t border-ink">
          {players.map((player, i) => (
            <li key={player.id} className={cn("flex min-h-13 items-center gap-4 border-b border-line px-2", player.id === user.uid && "bg-white/80 font-semibold")}>
              <span className="w-7 text-slate">{i + 1}</span>
              <span className="min-w-0 flex-1 truncate">{player.displayName || "Player"}{player.id === user.uid && " (you)"}</span>
              <span>{player.score}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
