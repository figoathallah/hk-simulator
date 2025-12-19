import { Chef } from "./types";

export type PleaStrength = "strong" | "neutral" | "weak";

export interface PleaResult {
  chef: Chef;
  text: string;
  strength: PleaStrength;
}

interface GeneratedPlea {
  text: string;
  strength: PleaStrength;
}

type PleaTemplate = string | ((chef: Chef, other?: Chef) => string);

const STRONG_PLEAS: PleaTemplate[] = [
  "delivers a passionate plea, taking full accountability of the events that transpired.",
  "speaks with determination, promising swift redemption and growth.",
  (c: Chef) =>
    `makes a convincing case for ${c.pronouns.obj}self, insisting tonight's mistakes don't define ${c.pronouns.obj}.`,
  (c: Chef) =>
    `fights hard to stay, articulating ${c.pronouns.pos} next steps succinctly.`,
];

const WEAK_PLEAS: PleaTemplate[] = [
  "offers an unenthusiastic plea, barely showing any energy.",
  "stutters and stumbles, skirting around the issues throughout the night.",
  (c: Chef) =>
    `looks visibly frazzled, flubbing ${c.pronouns.pos} words and letting the nerves get to ${c.pronouns.obj}.`,
  (c: Chef) =>
    `doesn't take accountability, choosing to throw ${c.pronouns.pos} team under the bus instead.`,
];

const NEUTRAL_PLEAS: PleaTemplate[] = [
  "delivers a straightforward plea, acknowledging what went wrong without showing much emotion.",
  "delivers a textbook plea, one that Ramsay has heard a hundred times in the past.",
  (c: Chef) =>
    `explains where ${c.pronouns.sub} went wrong and accepts the criticism.`,
  (c: Chef) =>
    `remains composed as ${c.pronouns.sub} states ${c.pronouns.pos} reasons to stay.`,
];

const COMPARATIVE_PLEAS: PleaTemplate[] = [
  (other) =>
    `claims to be stronger than ${other!.nickname} and deserves to stay.`,
  (other) =>
    `argues ${
      other!.nickname
    } made more mistakes and should be the one going home.`,
];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function renderPlea(template: PleaTemplate, chef: Chef, other?: Chef): string {
  if (typeof template === "string") return template;
  return template(chef, other);
}

function generatePlea(chef: Chef, other?: Chef): GeneratedPlea {
  if (other && Math.random() < 0.2) {
    return {
      text: renderPlea(randomFrom(COMPARATIVE_PLEAS), chef, other),
      strength: "neutral",
    };
  }

  const roll = Math.random();

  if (roll < 0.35) {
    return {
      text: renderPlea(randomFrom(STRONG_PLEAS), chef),
      strength: "strong",
    };
  }

  if (roll < 0.7) {
    return {
      text: renderPlea(randomFrom(NEUTRAL_PLEAS), chef),
      strength: "neutral",
    };
  }

  return {
    text: renderPlea(randomFrom(WEAK_PLEAS), chef),
    strength: "weak",
  };
}

export function simulatePleas(nominees: Chef[]): PleaResult[] {
  if (nominees.length === 2) {
    const [a, b] = nominees;

    const pleaA = generatePlea(a, b);
    const pleaB = generatePlea(b, a);

    return [
      {
        chef: a,
        text: `${a.nickname} ${pleaA.text}`,
        strength: pleaA.strength,
      },
      {
        chef: b,
        text: `${b.nickname} ${pleaB.text}`,
        strength: pleaB.strength,
      },
    ];
  }

  return nominees.map((chef) => {
    const plea = generatePlea(chef);
    return {
      chef,
      text: `${chef.nickname} ${plea.text}`,
      strength: plea.strength,
    };
  });
}
