import { players } from "../data/players";
import PlayerCard from "../components/PlayerCard";

export default function Players() {
  return (
    <div className="space-y-8">
      <section>
        <p className="text-red-500 font-semibold uppercase tracking-[0.2em] text-sm mb-3">
          Player Directory
        </p>
        <h1 className="text-4xl md:text-5xl font-bold">Available Midfielders</h1>
        <p className="text-neutral-400 mt-3 max-w-2xl text-lg leading-8">
          Browse current United midfielders and transfer-linked profiles included in the MVP version of United Scout.
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {players.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </section>
    </div>
  );
}