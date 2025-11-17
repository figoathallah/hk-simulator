import { Chef, Station } from "../types";

export type ParticipantCount = number | "station";

export interface ChefEvent {
  participants: ParticipantCount;
  stations?: Station[];
  weight?: number;

  text: (chefs: Chef[]) => string;
  apply: (chefs: Chef[]) => void;
}
