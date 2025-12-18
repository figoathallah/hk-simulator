import { Chef, Station } from "./types";
import { ChefEvent } from "./events/types";
import { serviceEvents } from "./events/serviceEvents";
import { runEvent } from "./engine";

/* ---------------------------------- */
/* Configuration                       */
/* ---------------------------------- */

const PHASES: {
  name: string;
  stations: Station[];
  events: number;
}[] = [
  {
    name: "Apps",
    stations: ["apps", "fish"],
    events: 5,
  },
  {
    name: "Entrees",
    stations: ["fish", "meat", "garnish"],
    events: 7,
  },
  {
    name: "Desserts",
    stations: ["dessert"],
    events: 3,
  },
];

const CHEF_EJECTION_THRESHOLD = 20;

/* ---------------------------------- */
/* Helpers                             */
/* ---------------------------------- */

function pickWeighted(events: ChefEvent[]): ChefEvent {
  const total = events.reduce((sum, e) => sum + (e.weight ?? 1), 0);
  let roll = Math.random() * total;

  for (const e of events) {
    const w = e.weight ?? 1;
    if (roll < w) return e;
    roll -= w;
  }

  return events[events.length - 1];
}

function getEligibleEvents(
  chefs: Chef[],
  allowedStations: Station[]
): ChefEvent[] {
  return serviceEvents.filter((event) => {
    if (!event.stations) return true;

    return event.stations.every(
      (st) =>
        allowedStations.includes(st) &&
        chefs.some((c) => !c.eliminated && c.station === st)
    );
  });
}

function reassignStation(
  chefs: Chef[],
  team: Chef["team"],
  vacantStation: Station,
  logs: string[]
) {
  const candidates = chefs.filter(
    (c) => !c.eliminated && c.team === team && c.station !== vacantStation
  );

  if (candidates.length === 0) return;

  const chosen = candidates[Math.floor(Math.random() * candidates.length)];

  chosen.station = vacantStation;
  logs.push(`${chosen.nickname} is reassigned to ${vacantStation} station.`);
}

function teamIsEjected(chefs: Chef[], team: Chef["team"]): boolean {
  return chefs.filter((c) => !c.eliminated && c.team === team).length === 0;
}

/* ---------------------------------- */
/* Main Simulation                     */
/* ---------------------------------- */

export function simulateService(chefs: Chef[]): string {
  const logs: string[] = [];

  // Reset per-service counters
  chefs.forEach((c) => {
    c.mistakesService = 0;
    c.highlightsService = 0;
  });

  let redEjected = false;
  let blueEjected = false;

  for (const phase of PHASES) {
    if (redEjected || blueEjected) break;

    logs.push(`\n=== ${phase.name.toUpperCase()} ===`);

    for (let i = 0; i < phase.events; i++) {
      const activeChefs = chefs.filter((c) => !c.eliminated);
      if (activeChefs.length === 0) break;

      const eligibleEvents = getEligibleEvents(activeChefs, phase.stations);

      if (eligibleEvents.length === 0) break;

      const event = pickWeighted(eligibleEvents);
      const line = runEvent(event, activeChefs);
      logs.push(line);

      // Check for chef ejections
      for (const chef of activeChefs) {
        if (
          !chef.eliminated &&
          chef.mistakesService >= CHEF_EJECTION_THRESHOLD
        ) {
          chef.eliminated = true;
          logs.push(
            `${chef.nickname} is EJECTED from the kitchen mid-service!`
          );

          reassignStation(chefs, chef.team, chef.station, logs);
        }
      }

      // Check for team ejection
      if (teamIsEjected(chefs, "red")) {
        redEjected = true;
        logs.push("RED TEAM has been ejected from service!");
        break;
      }

      if (teamIsEjected(chefs, "blue")) {
        blueEjected = true;
        logs.push("BLUE TEAM has been ejected from service!");
        break;
      }
    }
  }

  logs.push("Service completed.");

  return logs.join("\n");
}
