/**
 * Objects shown at ICOM Uganda's Museum Fair. Every fact here is legible in the
 * photographs: on the object itself or on the exhibit label beside it.
 */
export interface FairObject {
  id: string;
  photo: string;
  name: string;
  note: string;
  alt: string;
  room: string; // the colour the page turns when this object is on show
  focus?: string; // object-position
}

export const FAIR_OBJECTS: FairObject[] = [
  {
    id: "typewriter",
    photo: "typewriter",
    name: "Olivetti Studio 45",
    note: "Portable typewriter, still in its carrying case.",
    alt: "A teal Olivetti Studio 45 typewriter in its open case",
    room: "#005a56",
    focus: "50% 50%",
  },
  {
    id: "gourd",
    photo: "gourd",
    name: "Isaanda gourd",
    note: "Among the Bamasaaba it serves food, stores seed and curdles milk.",
    alt: "A polished red-brown isaanda gourd on a white plinth beside a carved wooden tray",
    room: "#8a3512",
    focus: "42% 50%",
  },
  {
    id: "telephone",
    photo: "telephone",
    name: "Rotary telephone",
    note: "Shown with the Uganda Police Museum. The dial reads Kampala.",
    alt: "A black rotary-dial telephone seen from above",
    room: "#2a2523",
    focus: "50% 40%",
  },
  {
    id: "coins",
    photo: "coins",
    name: "Protectorate coins",
    note: "East Africa and Uganda, 1909 to 1933, holed so they could be strung.",
    alt: "A hand holding a string of old holed coins",
    room: "#5b2a3a",
    focus: "50% 45%",
  },
  {
    id: "string-art",
    photo: "string-art",
    name: "String-art figure",
    note: "Shown by the Ateker Museum above a carved wooden mortar.",
    alt: "A colourful figure of a woman carrying a pot, made from wound thread, above a carved wooden mortar",
    room: "#7a1f1f",
    focus: "60% 30%",
  },
  {
    id: "cameras",
    photo: "cameras",
    name: "Film cameras",
    note: "Shown with the Uganda Police Museum at the first Museum Fair, 2025.",
    alt: "Three film cameras arranged on white blocks",
    room: "#33424c",
    focus: "55% 60%",
  },
];
