import StatRow from "./StatRow";
import { statConfig, getLeader } from "../utils/comparePlayers";

export default function StatComparison({ playerA, playerB }) {
  if (!playerA || !playerB) {
    return (
      <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 text-neutral-400 shadow-lg">
        Select two players to see the stat comparison.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 md:p-8 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">Stat Comparison</h2>
          <p className="text-neutral-400 mt-1 text-sm">
            Midfielder profile view
          </p>
        </div>

        <div className="text-sm text-neutral-500">
          {playerA.name} vs {playerB.name}
        </div>
      </div>

      <div className="rounded-2xl border border-neutral-800 overflow-hidden">
        {statConfig.map((stat) => {
          const valueA = playerA.stats[stat.key];
          const valueB = playerB.stats[stat.key];
          const leader = getLeader(valueA, valueB);

          return (
            <StatRow
              key={stat.key}
              label={stat.label}
              valueA={valueA}
              valueB={valueB}
              leader={leader}
            />
          );
        })}
      </div>
    </div>
  );
}