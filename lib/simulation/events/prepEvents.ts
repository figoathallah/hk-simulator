import { ChefEvent } from "./types";

export const prepEvents: ChefEvent[] = [
  {
    participants: 1,
    stations: ["fish"],
    text: ([c]) =>
      `${c.nickname} scores the sea bass in a brazen manner, making too deep cuts on one batch.`,
    apply: ([c]) => (c.mistakesService++, c.mistakesTotal++),
  },

  {
    participants: 1,
    stations: ["meat"],
    text: ([c]) =>
      `${c.nickname} incorrectly butchered filets for the team, forcing ${c.pronouns.obj} to start over.`,
    apply: ([c]) => (c.mistakesService++, c.mistakesTotal++),
  },

  {
    participants: 1,
    stations: ["garnish"],
    text: ([c]) => `${c.nickname} mistakenly threw away fresh vegetables.`,
    apply: ([c]) => (c.mistakesService++, c.mistakesTotal++),
  },

  {
    participants: 2,
    text: ([a, b]) =>
      `${a.nickname} butchered ${b.nickname}'s prep, and ${b.nickname} couldn't fix ${a.pronouns.pos} mistake in time for service, angering Ramsay.`,
    apply: ([a, b]) => {
      a.mistakesService++,
        a.mistakesTotal++,
        b.mistakesService++,
        b.mistakesTotal++;
    },
  },

  {
    participants: "station",
    stations: ["apps"],
    text: (cs) =>
      `${cs
        .map((c) => c.nickname)
        .join(
          ", "
        )} collectively screw up on prepping rice for the risotto, forcing them to make a new batch.`,
    apply: (cs) => cs.forEach((c) => (c.mistakesService++, c.mistakesTotal++)),
  },

  {
    participants: "station",
    stations: ["garnish"],
    text: (cs) =>
      `${cs
        .map((c) => c.nickname)
        .join(
          ", "
        )} collectively screw up on garnish prep, setting the kitchen back.`,
    apply: (cs) => cs.forEach((c) => (c.mistakesService++, c.mistakesTotal++)),
  },
];
