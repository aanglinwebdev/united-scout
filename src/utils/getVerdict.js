export function getVerdict(playerA, playerB) {
  if (!playerA || !playerB) {
    return "Select two midfielders to generate a verdict.";
  }

  const a = playerA.stats;
  const b = playerB.stats;

  const notes = [];

  if (a.duelsWonPct > b.duelsWonPct) {
    notes.push(`${playerA.name} offers stronger duel security.`);
  } else if (b.duelsWonPct > a.duelsWonPct) {
    notes.push(`${playerB.name} offers stronger duel security.`);
  }

  if (a.chancesCreated > b.chancesCreated) {
    notes.push(`${playerA.name} brings more creative output.`);
  } else if (b.chancesCreated > a.chancesCreated) {
    notes.push(`${playerB.name} brings more creative output.`);
  }

  if (a.tacklesWonPer90 > b.tacklesWonPer90) {
    notes.push(`${playerA.name} looks more active in ball-winning actions.`);
  } else if (b.tacklesWonPer90 > a.tacklesWonPer90) {
    notes.push(`${playerB.name} looks more active in ball-winning actions.`);
  }

  if (a.passPct > b.passPct) {
    notes.push(`${playerA.name} provides cleaner passing security.`);
  } else if (b.passPct > a.passPct) {
    notes.push(`${playerB.name} provides cleaner passing security.`);
  }

  return notes.join(" ");
}