export interface VirtualTour {
  year: number;
  title: string;
  heading: string;
  description: string;
  url: string;
  theme: string;
  about: string;
  goals: string[];
  themeLink: string;
  rooms: { name: string; note: string }[];
}

export interface MuseumTour {
  name: string;
  photo: string;
  alt: string;
  description: string;
  url: string;
}

const TOURS = "https://realevr-african-heritage.pages.dev/tours";

// Newest first. The theme is the one ICOM set for International Museum Day that year.
export const MUSEUM_DAY_TOURS: VirtualTour[] = [
  {
    year: 2026,
    title: "ICOM Museum Fair 2026",
    heading: "Woven in Time, 2026",
    description: "Nine collections in one room, from the calabash of peace to the printing press.",
    url: `${TOURS}/icom-museum-fair-2026/index.htm`,
    theme: "Museums Uniting a Divided World",
    about: "ICOM's 2026 theme sees museums as bridges across cultural, social and political divides. In Uganda the day was marked as Museums as Bridges of Unity and Shared Heritage.",
    goals: ["Reduced inequalities", "Peace, justice and strong institutions", "Partnerships for the goals"],
    themeLink: "https://icom.museum/en/news/museums-uniting-a-divided-world/",
    rooms: [
      { name: "Ateker Museum", note: "After peace talks, people who were in conflict drink from the same calabash." },
      { name: "Koogere Museum", note: "A boundary stick and a sacred object that welcomes people home." },
      { name: "Uganda Railways Museum", note: "Passengers remember the food and stories they shared with strangers." },
      { name: "Keepers XR", note: "The Batwa and the forest they had to leave, told in virtual reality." },
    ],
  },
  {
    year: 2025,
    title: "ICOM Uganda Museum Fair 2025",
    heading: "The first fair, 2025",
    description: "Private collectors, national institutions and community museums share one gallery.",
    url: `${TOURS}/icom-museum-fair-2025/index.htm`,
    theme: "The Future of Museums in Rapidly Changing Communities",
    about: "ICOM's 2025 theme asked how museums can help people through social, technological and environmental change. Uganda's own theme was Preserving Heritage, Transforming Communities.",
    goals: ["Decent work and economic growth", "Industry, innovation and infrastructure", "Sustainable cities and communities"],
    themeLink: "https://icom.museum/en/?p=62787",
    rooms: [
      { name: "Welcome and main gallery", note: "How Uganda's museums work as a network, and the story from 1908 to today." },
      { name: "Sound and tradition", note: "Instruments that live only while somebody can still play them." },
      { name: "Technology and cinema", note: "Typewriters, telephones and the picture houses of Kampala." },
    ],
  },
];

/** Museums with a full 360° tour of their own. */
export const MUSEUM_TOURS: MuseumTour[] = [
  {
    name: "eMoT Museum of Technology",
    photo: "tour-emot",
    alt: "The eMoT Museum of Technology seen in its virtual tour",
    description: "Radios, typewriters, telephones and computers that changed daily life in Uganda.",
    url: `${TOURS}/emot-museum-of-technology/index.htm`,
  },
  {
    name: "Ssemagulu Royal Museum",
    photo: "tour-ssemagulu",
    alt: "Ssemagulu Royal Museum seen in its virtual tour",
    description: "The people and events that shaped Buganda and Uganda, told room by room.",
    url: `${TOURS}/ssemagulu-museum/index.htm`,
  },
];
