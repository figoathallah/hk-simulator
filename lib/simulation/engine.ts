import { Chef } from "./types";
import { ChefEvent } from "./events/types";

export function selectParticipants(event: ChefEvent, chefs: Chef[]): Chef[] {
  const selected: Chef[] = [];

  if (event.participants === "station") {
    for (const st of event.stations ?? []) {
      const pool = chefs.filter((c) => c.station === st);
      if (pool.length === 0) continue;

      const chosen = pool[Math.floor(Math.random() * pool.length)];
      selected.push(chosen);
    }
  } else {
    const pool = [...chefs];
    for (let i = 0; i < event.participants; i++) {
      if (pool.length === 0) break;
      const idx = Math.floor(Math.random() * pool.length);
      selected.push(pool.splice(idx, 1)[0]);
    }
  }

  return selected;
}

export function runEvent(event: ChefEvent, chefs: Chef[]): string {
  const participants = selectParticipants(event, chefs);
  const line = event.text(participants);

  event.apply(participants);

  for (const chef of participants) {
    chef.logs.push(line);
  }

  return line;
}
