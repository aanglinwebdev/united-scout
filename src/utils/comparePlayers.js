export const statConfig = [
  { key: "chancesCreated", label: "Chances Created", higherIsBetter: true },
  { key: "tacklesWonPer90", label: "Tackles Won / 90", higherIsBetter: true },
  { key: "interceptionsPer90", label: "Interceptions / 90", higherIsBetter: true },
  { key: "duelsWonPct", label: "Duels Won %", higherIsBetter: true },
  { key: "passPct", label: "Pass Completion %", higherIsBetter: true },
  { key: "xGxAPer90", label: "xG + xA / 90", higherIsBetter: true },
];

export function getLeader(valueA, valueB) {
  if (valueA > valueB) return "A";
  if (valueB > valueA) return "B";
  return "draw";
}