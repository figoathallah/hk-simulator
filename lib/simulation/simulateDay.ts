import { Chef } from "./types";
import { simulatePrep } from "./simulatePrep";
import { simulateService } from "./simulateService";
import { determineResults, ResultSummary } from "./determineResults";
import { nominateChefs, NominationResult } from "./nominateChefs";

export interface DayResult {
  prepLogs: string[];
  serviceLogs: string[];
  results: ResultSummary;
  nominations: NominationResult;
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

  return {
    prepLogs,
    serviceLogs,
    results,
    nominations,
  };
}
