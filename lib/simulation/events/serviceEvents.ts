import { ChefEvent } from "./types";

export const serviceEvents: ChefEvent[] = [
  {
    participants: 1,
    stations: ["apps"],
    text: ([c]) => `${c.nickname} delivered undercooked risotto to the pass.`,
    apply: ([c]) => c.mistakes++,
  },
  {
    participants: 2,
    stations: ["apps", "garnish"],
    text: ([a, b]) =>
      `${a.nickname} had a miscommunication with ${b.nickname}'s garnish timing, backing up the kitchen for several minutes.`,
    apply: ([a, b]) => (a.mistakes++, b.mistakes++),
  },
  {
    participants: 1,
    stations: ["fish"],
    text: ([c]) => `${c.nickname} sent up raw scallops to the pass.`,
    apply: ([c]) => (c.mistakes += 2),
  },

  {
    participants: 1,
    stations: ["meat"],
    text: ([c]) =>
      `${c.nickname} sliced the lamb too early, even though fish isn't ready yet.`,
    apply: ([c]) => c.mistakes++,
  },
];
