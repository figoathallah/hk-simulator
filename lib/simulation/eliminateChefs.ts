import { Chef } from "./types";
import { PleaResult } from "./simulatePleas";

export interface EliminationResult {
  elimRed?: Chef;
  elimBlue?: Chef;
  logs: String[];
}

export function eliminateChefs(
  nomRed: Chef[],
  nomBlue: Chef[],
  redPleas: PleaResult[],
  bluePleas: PleaResult[]
): EliminationResult {
  const logs: string[] = [];
  let elimRed: Chef | undefined;
  let elimBlue: Chef | undefined;

  function eliminateWorst(
    nominees: Chef[],
    pleas: PleaResult[]
  ): Chef | undefined {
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

  logs.push(openingLine());
  logs.push("The person leaving Hell's Kitchen is...");

  elimRed = eliminateWorst(nomRed, redPleas);
  elimBlue = eliminateWorst(nomBlue, bluePleas);

  if (elimRed) {
    logs.push(jacketLine(elimRed));
  }

  if (elimBlue) {
    logs.push(jacketLine(elimBlue));
  }

  return {
    elimRed,
    elimBlue,
    logs,
  };
}

function jacketLine(chef: Chef): string {
  return `${chef.nickname}, take off your jacket and leave Hell's Kitchen.`;
}

function openingLine(): string {
  const options = [
    "Based on tonight's service...",
    "I’ve made my decision.",
    "This was not an easy decision. But...",
  ];
  return options[Math.floor(Math.random() * options.length)];
}
