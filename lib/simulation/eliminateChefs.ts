import { Chef } from "./types";

export interface EliminationResult {
  elimRed?: Chef;
  elimBlue?: Chef;
}

export function eliminateChefs(
  nomRed: Chef[],
  nomBlue: Chef[],
  chefs: Chef[]
): EliminationResult {
  let elimRed: Chef | undefined = undefined;
  let elimBlue: Chef | undefined = undefined;

  function eliminateWorst(nominees: Chef[]): Chef | undefined {
    if (nominees.length === 0) return undefined;

    const sorted = [...nominees].sort((a, b) => {
      if (b.mistakesService !== a.mistakesService) {
        return b.mistakesService - a.mistakesService;
      }
      if (a.highlightsService !== b.highlightsService) {
        return a.highlightsService - b.highlightsService;
      }

      if (b.mistakesTotal !== a.mistakesTotal) {
        return b.mistakesTotal - a.mistakesTotal;
      }
      if (a.highlightsTotal !== b.highlightsTotal) {
        return a.highlightsTotal - b.highlightsTotal;
      }

      return Math.random() < 0.5 ? -1 : 1;
    });

    const chosen = sorted[0];
    chosen.eliminated = true;

    return chosen;
  }

  elimRed = eliminateWorst(nomRed);
  elimBlue = eliminateWorst(nomBlue);

  return { elimRed, elimBlue };
}
