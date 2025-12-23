import { Chef } from "./types";
import { simulateServiceCourse } from "./simulateServiceCourse";

export interface ServicePhaseResult {
  logs: string[];
  ejectedChef?: Chef;
}

type Course = "appetizer" | "entree" | "dessert";

const COURSES: Course[] = ["appetizer", "entree", "dessert"];

export function simulateServicePhase(chefs: Chef[]): ServicePhaseResult {
  const logs: string[] = [];
  let ejectedChef: Chef | undefined;

  logs.push("Dinner service begins.");

  for (const course of COURSES) {
    // If a team already collapsed or chef was ejected badly, stop service
    if (ejectedChef) break;

    logs.push(`--- ${course.toUpperCase()} COURSE ---`);

    const result = simulateServiceCourse(chefs, course);
    logs.push(...result.logs);

    if (result.ejectedChef) {
      ejectedChef = result.ejectedChef;
      logs.push(`${ejectedChef?.nickname} has been ejected from the kitchen!`);
      break; // service ends immediately
    }
  }

  logs.push("Dinner service comes to an end.");

  return {
    logs,
    ejectedChef,
  };
}
