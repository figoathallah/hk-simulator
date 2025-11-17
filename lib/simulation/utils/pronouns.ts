export function getPronounsForGender(gender: "male" | "female" | "nb") {
  switch (gender) {
    case "male":
      return { sub: "he", obj: "him", pos: "his" };
    case "female":
      return { sub: "she", obj: "her", pos: "her" };
    default:
      return { sub: "they", obj: "them", pos: "their" };
  }
}
