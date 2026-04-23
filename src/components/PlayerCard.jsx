export default function PlayerCard({ player }) {
  if (!player) {
    return (
      <div className="rounded-2xl border border-dashed border-neutral-700 bg-neutral-900/40 p-6 min-h-[320px] flex items-center justify-center text-neutral-400">
        Select a player
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5 shadow-xl overflow-hidden">
      <div className="rounded-xl overflow-hidden border border-neutral-800">
        <img
          src={player.image}
          alt={player.name}
          className="w-full h-72 object-cover bg-neutral-950"
        />
      </div>

      <div className="flex items-start justify-between gap-4 mt-5">
        <div>
          <h3 className="text-2xl font-bold">{player.name}</h3>
          <p className="text-neutral-400 mt-1">{player.club}</p>
          <p className="text-neutral-500 text-sm mt-1">{player.role}</p>
        </div>

        <span className="bg-red-600/15 text-red-400 text-xs font-semibold px-3 py-2 rounded-full whitespace-nowrap border border-red-500/20">
          {player.tag}
        </span>
      </div>
    </div>
  );
}