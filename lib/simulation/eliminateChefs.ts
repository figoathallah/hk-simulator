import { Chef } from "./types";
import { PleaResult } from "./simulatePleas";

export interface EliminationResult {
  elimRed?: Chef;
  elimBlue?: Chef;
}

export function eliminateChefs(
  nomRed: Chef[],
  nomBlue: Chef[],
  pleasRed: PleaResult[],
  pleasBlue: PleaResult[]
): EliminationResult {
  return {
    elimRed: eliminateWorst(nomRed, pleasRed),
    elimBlue: eliminateWorst(nomBlue, pleasBlue),
  };
}

function eliminateWorst(
  nominees: Chef[],
  pleas: PleaResult[]
): Chef | undefined {
  if (nominees.length === 0) return undefined;

  const pleaMap = new Map(pleas.map((p) => [p.chef.id, p.strength]));

  function scoreChef(c: Chef): number {
    let score =
      c.mistakesService * 3 -
      c.highlightsService * 2 +
      c.mistakesTotal * 1 -
      c.highlightsTotal * 0.5;

    const pleaStrength = pleaMap.get(c.id);

    if (pleaStrength === "strong" && Math.random() < 0.5) {
      score -= 2;
    }

    if (pleaStrength === "weak" && Math.random() < 0.5) {
      score += 2;
    }

    return score;
  }

  const sorted = [...nominees].sort((a, b) => scoreChef(b) - scoreChef(a));

  const eliminated = sorted[0];
  eliminated.eliminated = true;

  return eliminated;
}
