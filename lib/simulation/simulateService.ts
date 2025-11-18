import { Chef } from "./types";
import { ChefEvent } from "./events/types";
import { serviceEvents } from "./events/serviceEvents";
import { runEvent } from "./engine";

export function simulateService(chefs: Chef[]): string {
  chefs.forEach((c) => {
    c.mistakesService = 0;
    c.highlightsService = 0;
  });

  const eligible = serviceEvents.filter((event: ChefEvent) => {
    if (!event.stations) return true;
    return event.stations.every((st) => chefs.some((c) => c.station === st));
  });

  if (eligible.length === 0) {
    return "No service events could be triggered.";
  }

  const totalWeight = eligible.reduce((acc, ev) => acc + (ev.weight ?? 1), 0);
  let roll = Math.random() * totalWeight;

  let chosen: ChefEvent | undefined = undefined;

  for (const ev of eligible) {
    const w = ev.weight ?? 1;
    if (roll < w) {
      chosen = ev;
      break;
    }
    roll -= w;
  }

  chosen = chosen ?? eligible[eligible.length - 1];

  return runEvent(chosen, chefs);
}
