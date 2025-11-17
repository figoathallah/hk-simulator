import { Chef, Station, shuffle } from "./types";

export function assignStations(chefs: Chef[]): Chef[] {
  const stations: Station[] = ["apps", "fish", "meat", "garnish", "dessert"];

  const perTeam = chefs.length / 2;
  const perStation = perTeam / stations.length;

  const red = chefs.filter((c) => c.team === "red");
  const blue = chefs.filter((c) => c.team === "blue");

  const assign = (team: Chef[]) => {
    let i = 0;
    return stations.flatMap((station) => {
      const group = team
        .slice(i, i + perStation)
        .map((c) => ({ ...c, station }));
      i += perStation;
      return group;
    });
  };
  return [...assign(shuffle(red)), ...assign(shuffle(blue))];
}
