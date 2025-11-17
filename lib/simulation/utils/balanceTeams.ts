import { Chef, shuffle } from "../types";

export function balanceTeams(chefs: Chef[]): Chef[] {
  const red = chefs.filter((c) => c.team === "red");
  const blue = chefs.filter((c) => c.team === "blue");

  const diff = Math.abs(red.length - blue.length);

  if (diff < 2) return chefs;

  const larger = red.length > blue.length ? red : blue;
  const smaller = red.length > blue.length ? "blue" : "red";
  const needed = Math.floor(diff / 1);
  const chosen = shuffle(larger).slice(0, needed);

  return chefs.map((c) => (chosen.includes(c) ? { ...c, team: smaller } : c));
}
