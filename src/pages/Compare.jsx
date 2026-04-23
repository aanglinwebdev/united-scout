import { useMemo, useState } from "react";
import { players } from "../data/players";
import PlayerSelect from "../components/PlayerSelect";
import PlayerCard from "../components/PlayerCard";
import StatComparison from "../components/StatComparison";
import VerdictCard from "../components/VerdictCard";
import { getVerdict } from "../utils/getVerdict";

export default function Compare() {
  const [playerAId, setPlayerAId] = useState("mainoo");
  const [playerBId, setPlayerBId] = useState("wharton");

  const playerA = useMemo(
    () => players.find((player) => player.id === playerAId),
    [playerAId]
  );

  const playerB = useMemo(
    () => players.find((player) => player.id === playerBId),
    [playerBId]
  );

  const verdict = getVerdict(playerA, playerB);

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900 to-neutral-950 p-8 md:p-10 shadow-2xl">
        <p className="text-red-500 font-semibold uppercase tracking-[0.2em] text-xs sm:text-sm mb-3">
          Comparison Dashboard
        </p>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight max-w-4xl">
          Compare Midfield Profiles
        </h1>

        <p className="text-neutral-400 mt-4 max-w-2xl text-lg leading-8">
          Pick two players and instantly see who leads in creativity, passing
          security, ball-winning, and duel strength.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl border border-neutral-800 bg-neutral-900/70 p-5 md:p-6 shadow-lg">
        <PlayerSelect
          label="Player A"
          players={players}
          selectedPlayerId={playerAId}
          onChange={setPlayerAId}
        />

        <PlayerSelect
          label="Player B"
          players={players}
          selectedPlayerId={playerBId}
          onChange={setPlayerBId}
        />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PlayerCard player={playerA} />
        <PlayerCard player={playerB} />
      </section>

      <StatComparison playerA={playerA} playerB={playerB} />

      <VerdictCard verdict={verdict} />
    </div>
  );
}