import { Chef } from "./types";
import { serviceEvents } from "./events/serviceEvents";

export interface ServiceCourseResult {
  logs: string[];
  ejectedChef?: Chef;
}

export function simulateServiceCourse(
  chefs: Chef[],
  course: "appetizer" | "entree" | "dessert"
): ServiceCourseResult {
  const logs: string[] = [];

  const activeChefs = chefs.filter((c) => !c.eliminated);
  const eventCount = 3 + Math.floor(Math.random() * 3);

  for (let i = 0; i < eventCount; i++) {
    const event =
      serviceEvents[Math.floor(Math.random() * serviceEvents.length)];

    let chosenChefs: Chef[] = [];

    if (typeof event.participants === "number") {
      chosenChefs = Array.from(
        { length: event.participants },
        () => activeChefs[Math.floor(Math.random() * activeChefs.length)]
      );
    } else {
      // TODO: build helper for other cases of event participants
    }

    const line = event.text(chosenChefs);
    logs.push(line);

    event.apply?.(chosenChefs);

    const ejected = activeChefs.find(
      (c) => c.mistakesService >= 5 && Math.random() < 0.3
    );

    if (ejected) {
      ejected.eliminated = true;
      return {
        logs,
        ejectedChef: ejected,
      };
    }
  }

  return { logs };
}
