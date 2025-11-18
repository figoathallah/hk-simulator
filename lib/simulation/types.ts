export type Gender = "male" | "female" | "nb";
export type Team = "red" | "blue" | "black";
export type Station = "apps" | "fish" | "meat" | "garnish" | "dessert";

export interface Chef {
  id: string;
  name: string;
  nickname: string;
  avatar?: string;

  gender: "male" | "female" | "nb";
  pronouns: {
    sub: string;
    obj: string;
    pos: string;
  };

  team: "red" | "blue" | "black";
  station: Station;

  mistakesTotal: number;
  highlightsTotal: number;
  mistakesService: number;
  highlightsService: number;
  eliminated: boolean;
  logs: string[];
}

export const rand = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export const shuffle = <T>(arr: T[]): T[] =>
  [...arr].sort(() => Math.random() - 0.5);

export function sampleRandom<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
