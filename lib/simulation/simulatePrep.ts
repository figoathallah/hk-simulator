import { Chef } from "./types";
import { runEvent } from "./engine";
import { prepEvents } from "./events/prepEvents";
import { ChefEvent } from "./events/types";
import { sampleRandom } from "./types";

function getEligibleEvents(chefs: Chef[]) {
  return prepEvents.filter((event) => {
    if (!event.stations || event.stations.length === 0) return true;

    return event.stations.every((station) =>
      chefs.some((c) => c.station === station)
    );
  });
}
export function simulatePrep(chefs: Chef[]) {
  const eligibleEvents = getEligibleEvents(chefs);
  const event = sampleRandom(eligibleEvents, 1)[0];

  return runEvent(event, chefs);
}
