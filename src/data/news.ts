/**
 * Newest first. Only publish what ICOM Uganda has confirmed: no sample stories.
 * "when" is shown as written.
 */
export interface NewsItem {
  title: string;
  when: string;
  photo?: string; // without one, the item shows the 2026 fair's woven artwork
  alt?: string;
  body: string;
  to: string;
  link: string;
}

export const NEWS: NewsItem[] = [
  {
    title: "The 2027 Museum Day theme: innovation and change",
    when: "December 2026",
    body: "ICOM's theme for 18 May 2027 is “Museums as a source of innovation and change”. ICOM will release the poster and toolkit in January 2027.",
    to: "/themes",
    link: "See this and past themes",
  },
  {
    title: "The Museum Fair virtual tours have been renewed",
    when: "December 2026",
    photo: "vr-floor",
    alt: "A visitor sits on an orange cushion wearing a virtual reality headset",
    body: "The 2025 and 2026 fairs now follow the International Museum Day theme of their year, with a spoken guide and more to read in every room. They open on a phone, a computer or a VR headset, free of charge.",
    to: "/virtual-tours",
    link: "Choose a tour",
  },
  {
    title: "The East African Museum Network is open for registration",
    when: "2026",
    photo: "reading-panels",
    alt: "Four museum professionals talk around a plinth of publications",
    body: "Museums in nine countries can apply for a listing in the shared directory. ICOM Uganda reviews each application before it is published.",
    to: "/join-network",
    link: "Register your museum",
  },
  {
    title: "Museum Fair 2026: Woven in Time",
    when: "May 2026",
    body: "The second fair ran under the International Museum Day theme, “Museums uniting a divided world”.",
    to: "/events",
    link: "Read about the fair",
  },
  {
    title: "The first Museum Fair",
    when: "May 2025",
    photo: "group",
    alt: "About thirty museum professionals stand together for a group photograph outdoors",
    body: "Uganda's museums met in one room ahead of International Museum Day 2025.",
    to: "/media",
    link: "See the photographs",
  },
];
