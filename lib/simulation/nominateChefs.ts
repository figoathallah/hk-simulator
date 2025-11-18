import { Chef } from "./types";
import { ResultSummary } from "./determineResults";

export interface NominationResult {
  nomRed: Chef[];
  nomBlue: Chef[];
}

export function nominateChefs(
  chefs: Chef[],
  results: ResultSummary
): NominationResult {
  const redTeam = chefs.filter((c) => c.team === "red" && !c.eliminated);
  const blueTeam = chefs.filter((c) => c.team === "blue" && !c.eliminated);

  const losingRed = results.winner == "blue" || results.winner == "both-lose";
  const losingBlue = results.winner == "red" || results.winner == "both-lose";

  return {
    nomRed: losingRed ? pickWorst(redTeam) : [],
    nomBlue: losingBlue ? pickWorst(blueTeam) : [],
  };
}

function pickWorst(team: Chef[]): Chef[] {
  team = team.filter((c) => !c.eliminated);
  const sorted = [...team].sort((a, b) => {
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

  return sorted.slice(0, 2);
}
