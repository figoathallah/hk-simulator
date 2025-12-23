import { ChefEvent } from "./types";

export const serviceEvents: ChefEvent[] = [
  {
    participants: 1,
    stations: ["apps"],
    text: ([c]) => `${c.nickname} delivered undercooked risotto to the pass.`,
    apply: ([c]) => (c.mistakesService++, c.mistakesTotal++),
  },
  {
    participants: 1,
    stations: ["apps"],
    text: ([c]) =>
      `${c.nickname} overcooked the risotto, turning the rice into bullets.`,
    apply: ([c]) => (c.mistakesService++, c.mistakesTotal++),
  },
  {
    participants: 2,
    stations: ["apps", "garnish"],
    text: ([a, b]) =>
      `${a.nickname} had a miscommunication with ${b.nickname}'s garnish timing, backing up the kitchen for several minutes.`,
    apply: ([a, b]) => (
      a.mistakesService++,
      a.mistakesTotal++,
      b.mistakesService++,
      b.mistakesTotal++
    ),
  },
  {
    participants: 1,
    stations: ["fish"],
    text: ([c]) => `${c.nickname} sent up raw scallops to the pass.`,
    apply: ([c]) => ((c.mistakesService += 2), (c.mistakesTotal += 2)),
  },

  {
    participants: 1,
    stations: ["fish"],
    text: ([c]) => `${c.nickname} sent up raw salmon to the pass.`,
    apply: ([c]) => ((c.mistakesService += 2), (c.mistakesTotal += 2)),
  },

  {
    participants: 1,
    stations: ["fish"],
    text: ([c]) =>
      `${c.nickname} had a bit of trouble trying to sear the salmon, stalling the table for a few minutes in the process.`,
    apply: ([c]) => (c.mistakesService++, c.mistakesTotal++),
  },

  {
    participants: 1,
    stations: ["meat"],
    text: ([c]) =>
      `${c.nickname} sliced the lamb too early, even though the rest of the table's food isn't ready yet.`,
    apply: ([c]) => (c.mistakesService++, c.mistakesTotal++),
  },

  {
    participants: 1,
    stations: ["meat"],
    text: ([c]) =>
      `${c.nickname} carelessly delivered ice cold Wellingtons to the pass.`,
    apply: ([c]) => (c.mistakesService++, c.mistakesTotal),
  },

  {
    participants: 1,
    stations: ["garnish"],
    text: ([c]) =>
      `${c.nickname} forgot which garnish goes with the current entrees on order, causing a delay.`,
    apply: ([c]) => (c.mistakesService++, c.mistakesTotal),
  },

  {
    participants: 1,
    stations: ["garnish"],
    text: ([c]) => `${c.nickname} burnt mashed potatoes.`,
    apply: ([c]) => (c.mistakesService++, c.mistakesTotal),
  },

  {
    participants: 1,
    stations: ["dessert"],
    text: ([c]) =>
      `${c.nickname} opened the oven door too soon, inadvertently letting the temperature drop and ${c.pronouns.pos} souffles to deflate.`,
    apply: ([c]) => (c.mistakesService++, c.mistakesTotal),
  },
];
