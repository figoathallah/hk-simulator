import { Chef } from "./types";

export interface TeamResult {
  score: number;
  mistakes: number;
  highlights: number;
}

export interface ResultSummary {
  red: TeamResult;
  blue: TeamResult;
  winner: "red" | "blue" | "tie" | "both-lose";
}

export function determineResults(chefs: Chef[]): ResultSummary {
  const redChefs = chefs.filter((c) => c.team === "red");
  const blueChefs = chefs.filter((c) => c.team === "blue");

  const redMistakes = redChefs.reduce((sum, c) => sum + c.mistakesService, 0);
  const blueMistakes = blueChefs.reduce((sum, c) => sum + c.mistakesService, 0);

  const redHighlights = redChefs.reduce(
    (sum, c) => sum + c.highlightsService,
    0
  );
  const blueHighlights = blueChefs.reduce(
    (sum, c) => sum + c.highlightsService,
    0
  );

  const redScore = redHighlights - redMistakes;
  const blueScore = blueHighlights - blueMistakes;

  let winner: "red" | "blue" | "tie" | "both-lose" = "tie";

  if (redScore < 0 && blueScore < 0) {
    winner = "both-lose";
  } else {
    const redEject = redMistakes >= 10;
    const blueEject = blueMistakes >= 10;
    if (redEject && blueEject) {
      winner = "both-lose";
    } else if (redEject) {
      winner = blueScore >= 0 ? "blue" : "both-lose";
    } else if (blueEject) {
      winner = redScore >= 0 ? "red" : "both-lose";
    } else {
      if (redScore > blueScore) winner = "red";
      else if (blueScore > redScore) winner = "blue";
      else {
        winner = Math.random() < 0.5 ? "red" : "blue";
      }
    }
  }

  return {
    red: {
      score: redScore,
      mistakes: redMistakes,
      highlights: redHighlights,
    },
    blue: {
      score: blueScore,
      mistakes: blueMistakes,
      highlights: blueHighlights,
    },
    winner,
  };
}
