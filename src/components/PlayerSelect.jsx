export default function PlayerSelect({
  label,
  players,
  selectedPlayerId,
  onChange,
}) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-sm font-medium text-neutral-300">{label}</label>

      <select
        value={selectedPlayerId}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-3 text-white outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
      >
        <option value="">Select player</option>
        {players.map((player) => (
          <option key={player.id} value={player.id}>
            {player.name}
          </option>
        ))}
      </select>
    </div>
  );
}