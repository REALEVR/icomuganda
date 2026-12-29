import { nextDate } from "./events";

/**
 * International Museum Day themes, as published by ICOM:
 * https://icom.museum/en/international-museum-day-2/
 * https://icom.museum/en/international-museum-day-2/imd-past-editions/
 * ICOM's pages go back to 2017. Add each new theme at the top.
 */
export interface MuseumDayTheme {
  year: number;
  theme: string;
  about: string;
  goals?: string[]; // the UN Sustainable Development Goals ICOM links to the theme
  fair?: string; // set for the years ICOM Uganda held a Museum Fair
}

export const MUSEUM_DAY_THEMES: MuseumDayTheme[] = [
  {
    year: 2027,
    theme: "Museums as a source of innovation and change",
    about: "ICOM asks every museum to turn the theme into something that matters locally, through shared programmes, partnerships and visits open to everyone.",
    goals: ["Quality education", "Industry, innovation and infrastructure", "Reduced inequalities", "Peace, justice and strong institutions"],
  },
  {
    year: 2026,
    theme: "Museums uniting a divided world",
    about: "Museums as bridges across cultural, social and political divides, where people can meet, listen and disagree with respect. The theme also marked ICOM's 80th anniversary.",
    goals: ["Reduced inequalities", "Peace, justice and strong institutions", "Partnerships for the goals"],
    fair: "Woven in Time, our second Museum Fair",
  },
  {
    year: 2025,
    theme: "The future of museums in rapidly changing communities",
    about: "How museums can protect living heritage, work with young people and adapt to new technology while the communities around them change.",
    goals: ["Decent work and economic growth", "Industry, innovation and infrastructure", "Sustainable cities and communities"],
    fair: "Our first Museum Fair",
  },
  {
    year: 2024,
    theme: "Museums for education and research",
    about: "Museums as places to learn and to discover, where curiosity leads to new knowledge that is shared with everyone.",
    goals: ["Quality education", "Industry, innovation and infrastructure"],
  },
  {
    year: 2023,
    theme: "Museums, sustainability and wellbeing",
    about: "What museums can do for the health of people and the planet, from supporting climate action to easing loneliness.",
  },
  {
    year: 2022,
    theme: "The power of museums",
    about: "Three ways museums improve their communities: working sustainably, using digital tools to reach more people, and bringing neighbours together through education.",
  },
  {
    year: 2021,
    theme: "The future of museums: recover and reimagine",
    about: "After the first year of COVID-19, museums shared new ways of working, new digital experiences and new ways to pay for culture.",
  },
  {
    year: 2020,
    theme: "Museums for equality: diversity and inclusion",
    about: "A call to celebrate different points of view and to remove bias from what museums show and the stories they tell. Lockdowns moved the day online.",
  },
  {
    year: 2019,
    theme: "Museums as cultural hubs: the future of tradition",
    about: "Museums as places where visitors create and share as well as look, and where old collections start new traditions.",
  },
  {
    year: 2018,
    theme: "Hyperconnected museums: new approaches, new publics",
    about: "How museums reach new visitors, through digital collections and social media, and through projects with the people who live nearby.",
  },
  {
    year: 2017,
    theme: "Museums and contested histories: saying the unspeakable in museums",
    about: "How museums can face painful history peacefully, with more than one point of view, as a step towards reconciliation.",
  },
];

/** The theme for the next Museum Day (18 May), or the newest one ICOM has announced. */
export function currentTheme(now = new Date()) {
  const { date } = nextDate(5, 18, now);
  const year = date.getUTCFullYear();
  return MUSEUM_DAY_THEMES.find((t) => t.year === year) ?? MUSEUM_DAY_THEMES[0];
}
