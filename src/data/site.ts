export const EMAIL = "icomuganda@gmail.com";
export const PHONES = [
  { label: "+256 704 879 520", href: "tel:+256704879520" },
  { label: "+256 752 499 606", href: "tel:+256752499606" },
];
export const WHATSAPP = "https://wa.me/256704879520";
export const YOUTUBE = "https://www.youtube.com/@icomuganda2536";
export const POSTAL = "P.O. Box 16708, Wandegeya, Kampala, Uganda";

export interface SitePage {
  label: string;
  to: string;
  hint: string; // also searched
}

export const MENU: { title: string; pages: SitePage[] }[] = [
  {
    title: "Explore",
    pages: [
      { label: "Museums", to: "/museums", hint: "Hours, admission, places to visit, directory" },
      { label: "Virtual tours", to: "/virtual-tours", hint: "Walk both Museum Fairs in 360°, VR" },
      { label: "Photo gallery", to: "/media", hint: "Guests, talks and displays, year by year" },
      { label: "Quizzes", to: "/game", hint: "Play a game, museums of the world, name the object, leaderboard" },
    ],
  },
  {
    title: "Take part",
    pages: [
      { label: "What's on", to: "/events", hint: "Events, Museum Fair, International Museum Day" },
      { label: "Museum Day themes", to: "/themes", hint: "International Museum Day theme 2027, 2026, 2025 and past years, IMD" },
      { label: "Membership", to: "/membership", hint: "Join ICOM, apply, student, professional" },
      { label: "Register your museum", to: "/join-network", hint: "East African Museum Network, add a museum" },
      { label: "Donate", to: "/donate", hint: "Support, give, pledge" },
      { label: "Shop", to: "/shop", hint: "T-shirts, keychains, flask" },
    ],
  },
  {
    title: "ICOM Uganda",
    pages: [
      { label: "About us", to: "/about", hint: "Mission, values, history, partners" },
      { label: "News", to: "/news", hint: "Announcements and updates" },
      { label: "Contact", to: "/contact", hint: "Email, phone, WhatsApp, address" },
    ],
  },
];

export const HEADER_LINKS = [
  { label: "Museums", to: "/museums" },
  { label: "What's on", to: "/events" },
  { label: "Virtual tours", to: "/virtual-tours" },
  { label: "Membership", to: "/membership" },
  { label: "About", to: "/about" },
];
