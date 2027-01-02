import rwMuseumImg from "../assets/images/regenerated_image_1779527214803.webp";
import ugandaMuseumLogo from "../assets/images/uganda-museum-logo.webp";
import atekerLogo from "../assets/images/ateker-logo.webp";
import brimsLogo from "../assets/images/brims-logo.webp";
import bamasabaLogo from "../assets/images/bamasaba-logo.webp";
import emotImg from "../assets/images/regenerated_image_1779527212893.png";

export interface MuseumContact {
  note?: string; // whose line it is, when the museum has none of its own
  phones?: string[]; // as people write them, e.g. "+256 200 999 880"
  whatsapp?: string;
  email?: string;
  address?: string; // only when it adds to "location"
  social?: { label: string; href: string }[];
}

export interface Museum {
  id: number | string;
  name: string;
  region: string;
  country: string;
  culture: string;
  type: string;
  img: string;
  logo?: string;
  gallery: string[];
  photos?: { name: string; alt: string }[]; // from src/assets/photos
  tags: string[];
  description: string;
  detailedDescription: string;
  operatingHours: { day: string; hours: string }[];
  mapEmbed: string;
  location: string;
  admission: string;
  website?: string;
  contact?: MuseumContact;
  foundingMember?: boolean;
  notice?: string; // shown instead of opening times, e.g. a long closure
}

// Seed / founding members. New institutions join the network through the
// "Register Your Museum" application, are reviewed by ICOM Uganda admins,
// and — once approved — are published here alongside these founding members,
// filterable by country, region, and culture across East Africa.
export const MUSEUMS_DATA: Museum[] = [
  // The national museum leads every list.
  {
    id: 10,
    name: "Uganda Museum",
    region: "Kampala",
    country: "Uganda",
    culture: "Ethnographic & Indigenous Culture",
    type: "National",
    img: ugandaMuseumLogo,
    logo: ugandaMuseumLogo,
    gallery: [],
    photos: [
      { name: "stamps", alt: "The Uganda Museum's wall of postage stamps at Museum Fair 2025" },
      { name: "visitor", alt: "A visitor reads the Uganda Museum's wall of stamps at Museum Fair 2025" },
    ],
    tags: ["National museum", "Ethnography", "Archaeology", "Natural history", "Music", "Stamps"],
    description: "Uganda's national museum, founded in 1908 and on Kira Road since 1954.",
    detailedDescription: "The national collection holds more than 200,000 artefacts, specimens and records, from archaeology and natural history to everyday life and musical instruments. At Museum Fair 2025 it showed 104 Ugandan stamps from 1963 to 1976, given by Mihir K. Patel, whose family left when Indians were expelled from Uganda.",
    operatingHours: [],
    notice: "Closed for renovation",
    mapEmbed: "",
    location: "Plot 5, Kira Road, Kampala",
    admission: "",
    // Source: museums.tourism.go.ug. Checked January 2027.
    contact: {
      phones: ["+256 200 999 880"],
      email: "ugandamuseums@tourism.go.ug",
    },
    website: "https://museums.tourism.go.ug/"
  },
  {
    id: 1,
    name: "URA Museum",
    region: "Kampala",
    country: "Uganda",
    culture: "Economic & Fiscal Heritage",
    type: "National",
    img: "/ura-museum.jpg?v=2",
    gallery: ["/ura-museum.jpg?v=2"],
    photos: [{ name: "ura-sign", alt: "Welcome sign at the entrance to the URA Museum" }],
    tags: ["History", "Taxation", "National"],
    description: "The URA Museum explores Uganda's history of revenue collection, showcasing the evolution of taxation and its role in national development.",
    detailedDescription: "Located at the Uganda Revenue Authority headquarters, this museum presents an educational journey through Uganda's economic history, exhibiting historical currencies, old tax collection tools, and archives detailing the nation's financial evolution.",
    operatingHours: [{ day: "Monday - Friday", hours: "8:00 AM - 5:00 PM" }],
    mapEmbed: "",
    location: "URA Tower, Nakawa, Kampala",
    admission: "Free",
    website: "https://ura.go.ug",
    // Source: ura.go.ug. Checked January 2027.
    contact: {
      note: "URA's contact centre. Ask for the museum.",
      phones: ["0800 117 000", "0800 217 000"],
      whatsapp: "+256 772 140 000",
      email: "services@ura.go.ug",
    },
    foundingMember: true
  },
  {
    id: 2,
    name: "UPPC",
    region: "Entebbe",
    country: "Uganda",
    culture: "Print & Media Heritage",
    type: "Corporate",
    img: "/uppc.jpg?v=2",
    gallery: ["/uppc.jpg?v=2"],
    tags: ["Publishing", "History", "Archive"],
    description: "The Uganda Printing and Publishing Corporation archives the historic printing press and national gazettes spanning over a century.",
    detailedDescription: "UPPC holds a rich repository of Uganda's printed history, showcasing vintage printing machinery and historical documents published since colonial times.",
    operatingHours: [{ day: "Weekdays", hours: "9:00 AM - 4:00 PM" }],
    mapEmbed: "",
    location: "Entebbe, Uganda",
    admission: "Free",
    website: "https://uppc.go.ug",
    // Source: uppc.go.ug, company profile, August 2026. Checked January 2027.
    contact: {
      note: "UPPC head office. Ask for the museum.",
      phones: ["+256 326 520 250", "0800 205 520"],
      email: "info@uppc.go.ug",
      address: "Plot 8-12, Airport Road, Entebbe",
    },
    foundingMember: true
  },
  {
    id: 3,
    name: "Keepers XR",
    region: "Virtual",
    country: "Uganda",
    culture: "Digital & Contemporary Heritage",
    type: "Technology",
    img: "/regenerated_image_1779520019250.png",
    logo: "/regenerated_image_1779520026822.png",
    gallery: ["/regenerated_image_1779520019250.png"],
    tags: ["VR/AR", "Innovation", "Digital"],
    description: "Keepers XR merges cultural heritage with immersive technology, bringing history to life through Virtual and Augmented Reality.",
    detailedDescription: "A cutting-edge digital initiative preserving and showcasing African heritage through interactive XR experiences, making museum collections globally accessible.",
    operatingHours: [{ day: "Online", hours: "24/7" }],
    mapEmbed: "",
    location: "Digital Platform",
    admission: "Free",
    // Source: its X account. Checked January 2027.
    contact: {
      social: [{ label: "Keepers XR on X", href: "https://x.com/KeepersXR" }],
    },
    foundingMember: true
  },
  {
    id: 4,
    name: "Page 4 Cinema Diary",
    region: "Kampala",
    country: "Uganda",
    culture: "Film & Visual Arts",
    type: "Media",
    img: "/page-4.jpg?v=2",
    gallery: ["/page-4.jpg?v=2"],
    photos: [{ name: "page4-display", alt: "Page 4 Cinema Diary's photographs hung in the gallery windows at Museum Fair 2025" }],
    tags: ["Cinema", "Archival", "Film"],
    description: "A specialized archive documenting Uganda's cinematic journey and visual storytelling history.",
    detailedDescription: "Page 4 Cinema Diary preserves the photographic and cinematic memory of Uganda, featuring classic film reels, vintage camera equipment, and photographic archives.",
    operatingHours: [{ day: "Weekdays", hours: "10:00 AM - 5:00 PM" }],
    mapEmbed: "",
    location: "Kampala, Uganda",
    admission: "Standard: UGX 5,000",
    // Source: ticahealth.org project page. Checked January 2027.
    contact: {
      social: [{ label: "Page 4 on Instagram", href: "https://www.instagram.com/page_4.org_/" }],
    },
    foundingMember: true
  },
  {
    id: 5,
    name: "Uganda Police Museum",
    region: "Kampala",
    country: "Uganda",
    culture: "Law & Governance Heritage",
    type: "National",
    img: "/uganda-police.jpg?v=2",
    gallery: ["/uganda-police.jpg?v=2"],
    photos: [{ name: "police-display", alt: "The Uganda Police Museum's display at Museum Fair 2025: a searchlight, telephone and cameras" }, { name: "telephone", alt: "A black rotary telephone from the Uganda Police Museum's display" }, { name: "cameras", alt: "Three film cameras from the Uganda Police Museum's display" }],
    tags: ["Law", "History", "Archive"],
    description: "Chronicles the history and evolution of law enforcement in Uganda.",
    detailedDescription: "The Uganda Police Museum displays historical uniforms, old investigation tools, archival photographs, and documents tracing the development of the national police force.",
    operatingHours: [{ day: "Monday - Friday", hours: "9:00 AM - 4:00 PM" }],
    mapEmbed: "",
    location: "Kampala, Uganda",
    admission: "Free",
    website: "https://upf.go.ug",
    // Source: upf.go.ug/contact-us. Checked January 2027.
    contact: {
      note: "Police headquarters. Ask for the museum. In an emergency call 999 or 112.",
      phones: ["+256 414 233 814", "+256 414 250 613"],
      email: "info@upf.go.ug",
      address: "Katalima Road, Naguru, Kampala",
    },
    foundingMember: true
  },
  {
    id: 6,
    name: "RealVR African Heritage Tours",
    region: "Virtual",
    country: "Uganda",
    culture: "Digital & Contemporary Heritage",
    type: "Technology",
    img: "/regenerated_image_1779520020344.png",
    logo: "/regenerated_image_1779520029728.png",
    gallery: ["/regenerated_image_1779520020344.png"],
    tags: ["VR", "Tours", "Digital"],
    description: "Interactive virtual reality tours of major African heritage sites and monuments.",
    detailedDescription: "RealVR provides state-of-the-art 360-degree immersive virtual tours of Uganda’s and Africa's most significant cultural landmarks and museum exhibits.",
    operatingHours: [{ day: "Online", hours: "24/7" }],
    mapEmbed: "",
    location: "Digital Platform",
    admission: "Free",
    // Source: RealEVR support contacts. Checked January 2027.
    contact: {
      phones: ["+256 771 891 323", "+256 702 742 333"],
      email: "realevrug@gmail.com",
    },
    foundingMember: true
  },
  {
    id: 7,
    name: "Uganda Railway Museum",
    region: "Jinja",
    country: "Uganda",
    culture: "Industrial & Transport Heritage",
    type: "History",
    img: rwMuseumImg,
    logo: "/regenerated_image_1779520031117.webp",
    gallery: [rwMuseumImg],
    tags: ["Transport", "History", "Industrial"],
    description: "Preserving the legacy of the historic East African Railways.",
    detailedDescription: "Located at the historic Jinja Railway Station, this museum features restored vintage locomotives, passenger carriages, and railway artifacts that shaped the region's transport history.",
    operatingHours: [{ day: "Tuesday - Sunday", hours: "9:00 AM - 6:00 PM" }],
    mapEmbed: "",
    location: "Jinja Railway Station, Uganda",
    admission: "Standard: UGX 5,000",
    website: "https://crossculturalfoundation.or.ug/railway-museum/",
    // Source: crossculturalfoundation.or.ug contact page. Checked January 2027.
    contact: {
      note: "The second number and the email belong to the Cross-Cultural Foundation of Uganda, which runs the museum.",
      phones: ["+256 760 036 597", "+256 393 294 675"],
      email: "ccfu@crossculturalfoundation.or.ug",
    },
    foundingMember: true
  },
  {
    id: 8,
    name: "ICOM Uganda",
    region: "National",
    country: "Uganda",
    culture: "Museum Network & Advocacy",
    type: "Organization",
    img: "/icom-logo.png?v=2",
    gallery: ["/icom-logo.png?v=2", "/imd-poster.jpg?v=2"],
    tags: ["Organization", "Global"],
    description: "The digital platform and network representing museums across Uganda.",
    detailedDescription: "ICOM Uganda represents a global network of museum professionals dedicated to the promotion and protection of cultural heritage in Uganda and beyond.",
    operatingHours: [{ day: "Monday - Friday", hours: "9:00 AM - 5:00 PM" }],
    mapEmbed: "",
    location: "Kampala, Uganda",
    admission: "Members Only",
    // Source: the contact page of this site. Checked January 2027.
    contact: {
      phones: ["+256 704 879 520", "+256 752 499 606"],
      whatsapp: "+256 704 879 520",
      email: "icomuganda@gmail.com",
    },
    foundingMember: true
  },
  {
    id: 9,
    name: "eMoT Museum of Technology",
    region: "Kampala",
    country: "Uganda",
    culture: "Digital & Contemporary Heritage",
    type: "Technology",
    img: emotImg,
    gallery: [emotImg],
    tags: ["Technology", "Computing"],
    description: "A valuable learning center devoted to Collecting, Documenting, and Archiving computer technology artifacts.",
    detailedDescription: "The eMoT Museum of Technology is dedicated to preserving the history of computing and technology in Uganda and globally. The museum archives technological artifacts.",
    operatingHours: [{ day: "Monday - Saturday", hours: "9:00 AM - 5:00 PM" }],
    mapEmbed: "",
    location: "Kampala, Uganda",
    admission: "Students: UGX 2,000 / Adults: UGX 10,000",
    website: "https://emotmuseum.org",
    // Source: emotmuseum.org. Checked January 2027.
    contact: {
      phones: ["+256 393 991 557"],
      email: "emotmuseum@gmail.com",
      address: "Office: National ICT Innovation Hub, Nakawa",
    },
    foundingMember: true
  },
  // Shown at the Museum Fairs. Descriptions follow each museum's own panel in the
  // virtual tours. Hours, prices and places are left empty where none are published.
  {
    id: 11,
    name: "Ateker Museum",
    region: "Soroti",
    country: "Uganda",
    culture: "Ethnographic & Indigenous Culture",
    type: "Community",
    img: atekerLogo,
    logo: atekerLogo,
    gallery: [],
    photos: [
      { name: "ateker-pot", alt: "A person in a white cap reaches into a large clay drinking pot" },
      { name: "string-art", alt: "A colourful figure of a woman carrying a pot, made from wound thread, above a carved wooden mortar" },
      { name: "ateker-visit", alt: "Three visitors examine a carved wooden mortar at the Ateker Museum display" },
    ],
    tags: ["Ateker", "Iteso", "Karimojong", "Langi", "Turkana", "Community"],
    description: "The heritage of the Ateker peoples: Nyangatom, Topotha, Turkana, Iteso, Jie, Karimojong and Langi.",
    detailedDescription: "The museum collects and exhibits both objects and living traditions. Its Youth Heritage Hub trains young people and women in skills rooted in their culture. At Museum Fair 2026 it showed the amoti na ajon, a drinking pot, and the adere, a calabash that people in conflict share after making peace.",
    operatingHours: [{ day: "Tuesday - Sunday", hours: "9:00 AM - 6:00 PM" }],
    mapEmbed: "",
    location: "Kichinjaji, Nyerere Road, Soroti",
    admission: "",
    // Source: atekermuseum.org; WhatsApp from ucoma.or.ug. Checked January 2027.
    contact: {
      phones: ["+256 771 926 793", "+256 787 578 570"],
      whatsapp: "+256 787 578 570",
      email: "info@atekermuseum.org",
    },
    website: "https://atekermuseum.org"
  },
  {
    id: 12,
    name: "Koogere Museum",
    region: "Fort Portal",
    country: "Uganda",
    culture: "Ethnographic & Indigenous Culture",
    type: "Community",
    img: "",
    gallery: [],
    photos: [
      { name: "koogere-curator", alt: "A person in a barkcloth crown holds a black milk pot beside baskets and gourds" },
      { name: "koogere-pot", alt: "A black endembezi pot with a woven lid, resting in a raffia ring" },
    ],
    tags: ["Tooro", "Batooro", "Banyoro", "Community"],
    description: "The cultural heritage of the Tooro Kingdom, kept by the Koogere Foundation.",
    detailedDescription: "Alice Basemera Adyeri founded the Koogere Foundation in 2016. It began as a youth cultural troupe and now safeguards the culture of Tooro. At Museum Fair 2026 it showed objects of peace: the endembezi, used when someone returns home after a conflict, and the akati kakaramura, a stick that marks a boundary.",
    operatingHours: [],
    mapEmbed: "",
    location: "Beside the Kabarole District headquarters, Fort Portal",
    admission: "",
    // Source: explorerwenzoriregion.com listing, 2025. Checked January 2027.
    contact: {
      phones: ["+256 775 400 283", "+256 703 666 053"],
      email: "koogerefoundation2010@gmail.com",
    }
  },
  {
    id: 13,
    name: "BRIMS Heritage Resource Centre",
    region: "Wakiso",
    country: "Uganda",
    culture: "Digital & Contemporary Heritage",
    type: "Community",
    img: brimsLogo,
    logo: brimsLogo,
    gallery: [],
    photos: [{ name: "brims-telephone", alt: "A red one-piece telephone standing upright on its dial" }],
    tags: ["Technology", "Telephones", "Audiovisual", "Mobile museum", "Community"],
    description: "Vintage technology in Namugongo, with a van that takes the museum to schools and communities.",
    detailedDescription: "BRIMS keeps vintage and digital objects, and traces how people have communicated over time. Its Mobile Van Museum is a travelling exhibition for communities, schools and cultural institutions that can't easily reach the centre.",
    operatingHours: [],
    mapEmbed: "",
    location: "Jjanda, Namugongo, Wakiso",
    admission: "",
    // Source: its X account; email also on ucoma.or.ug. Checked January 2027.
    contact: {
      phones: ["+256 772 446 323"],
      email: "brimsheritage@gmail.com",
      social: [{ label: "BRIMS on X", href: "https://x.com/BRIMSHERITAGE" }],
    }
  },
  {
    id: 14,
    name: "Museum of Environmental Heritage and Bamasaba Culture",
    region: "",
    country: "Uganda",
    culture: "Natural History & Environment",
    type: "Community",
    img: bamasabaLogo,
    logo: bamasabaLogo,
    gallery: [],
    photos: [
      { name: "gourd", alt: "A polished red-brown isaanda gourd on a white plinth beside a carved wooden tray" },
      { name: "gourd-talk", alt: "Two visitors talk with a curator over a gourd and a carved tray" },
    ],
    tags: ["Bamasaaba", "Bagisu", "Environment", "Trees", "Coffee", "Community"],
    description: "How Bamasaaba culture and the natural world shape each other. Rooted in nature, inspired by culture.",
    detailedDescription: "The museum's heritage garden has more than 100 tree species, organic coffee and livestock, and many of its objects are made from what grows there. With Makerere University and Inzu Ya Masaba, it records traditional ecological knowledge and has mapped more than 100 historic water springs.",
    operatingHours: [],
    mapEmbed: "",
    location: "",
    admission: ""
  }
];

// East African countries the network is open to. Used to populate the
// registration form and directory filters — the seed data above is all
// Uganda, but approved network members can come from anywhere in the list.
export const EAST_AFRICAN_COUNTRIES = [
  "Uganda",
  "Kenya",
  "Tanzania",
  "Rwanda",
  "Burundi",
  "South Sudan",
  "Ethiopia",
  "Somalia",
  "DR Congo",
];

export const MUSEUM_CULTURES = [
  "National & Political Heritage",
  "Economic & Fiscal Heritage",
  "Print & Media Heritage",
  "Digital & Contemporary Heritage",
  "Film & Visual Arts",
  "Law & Governance Heritage",
  "Industrial & Transport Heritage",
  "Ethnographic & Indigenous Culture",
  "Natural History & Environment",
  "Religious & Spiritual Heritage",
  "Museum Network & Advocacy",
  "Other",
];
