export interface VirtualTour {
  year: number;
  title: string;
  description: string;
  url: string;
}

// Newest first. The full index.htm address is needed: the folder alone is a 404.
export const MUSEUM_DAY_TOURS: VirtualTour[] = [
  {
    year: 2026,
    title: "ICOM Museum Fair 2026",
    description: "Walk through the second Museum Fair, held for International Museum Day 2026.",
    url: "https://realevr.com/MUSEUMFAIR2026/index.htm",
  },
  {
    year: 2025,
    title: "ICOM Uganda Museum Fair 2025",
    description: "Visit the first Museum Fair, where Uganda's museums gathered for International Museum Day 2025.",
    url: "https://realevr.com/MUSEUM%20FAIR/index.htm",
  },
];
