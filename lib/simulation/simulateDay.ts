import { Chef } from "./types";
import { simulatePrep } from "./simulatePrep";
import { simulateService } from "./simulateService";
import { determineResults, ResultSummary } from "./determineResults";
import { nominateChefs, NominationResult } from "./nominateChefs";
import { simulatePleas, PleaResult } from "./simulatePleas";
import { eliminateChefs, EliminationResult } from "./eliminateChefs";
import { useEffect } from "react";

export interface DayResult {
  prepLogs: string[];
  serviceLogs: string[];
  results: ResultSummary;
  nominations: NominationResult;
  pleas: {
    red: PleaResult[];
    blue: PleaResult[];
  };
  eliminations: EliminationResult;
}

export function simulateDay(chefs: Chef[]): DayResult {
  const prepLogs: string[] = [];
  const serviceLogs: string[] = [];

  prepLogs.push("===PREP PHASE===");

  const prepEventsCount = 5 + Math.floor(Math.random() * 2);

  for (let i = 0; i < prepEventsCount; i++) {
    const line = simulatePrep(chefs);
    if (line) prepLogs.push(line);
  }

  serviceLogs.push("===SERVICE PHASE===");

  const serviceOutput = simulateService(chefs);
  serviceLogs.push(serviceOutput);

  const results = determineResults(chefs);

  const nominations = nominateChefs(chefs, results);

  const redPleas = simulatePleas(nominations.nomRed);
  const bluePleas = simulatePleas(nominations.nomBlue);

  const eliminations = eliminateChefs(
    nominations.nomRed,
    nominations.nomBlue,
    redPleas,
    bluePleas
  );

  return {
    prepLogs,
    serviceLogs,
    results,
    nominations,
    pleas: {
      red: redPleas,
      blue: bluePleas,
    },
    eliminations,
  };
}
