import sizes from "./photos.json"; // [width, height] of public/gallery/001.webp, 002.webp and so on

export const TOPICS = { guests: "Guests", fair: "The fair", display: "On display" } as const;
export type Topic = keyof typeof TOPICS;

export interface GalleryPhoto {
  id: number; // also the file name, and the ?photo= address people share
  year: number;
  topic: Topic;
  caption: string;
  width: number;
  height: number;
}

/*
  To add photographs: save a 560px-wide NNN.webp and a 1400px NNN-lg.webp in
  public/gallery, add the small picture's size to photos.json, then list the
  number here under its year. Photographs appear in the order they are listed.
*/
const ALBUMS: Record<number, [Topic, string, number[]][]> = {
  2026: [
    ["fair", "Curators, members and guests after the Curator's Talk", [199]],
    ["guests", "A guest looks up at a virtual reality tour from a floor cushion", [200]],
    ["guests", "Police officers and a guest read an old record book", [201]],
    ["guests", "Young visitors try virtual reality headsets", [202]],
    ["fair", "The Curator's Talk on the terrace", [203]],
    ["guests", "At the ICOM Uganda banner", [204]],
  ],
  2025: [
    ["guests", "Trying on a virtual reality headset", [143, 168]],
    ["fair", "The ICOM Uganda team at their stand", [205]],
    ["guests", "Around the phones and cameras table", [152]],
    ["display", "Spices around an enamel cup", [150]],
    ["fair", "A talk on the terrace", [193, 196]],
    ["guests", "Fun with a vintage television", [132]],
    ["guests", "Hearing about an Ateker Museum exhibit", [179]],
    ["display", "A brass horn, with a gourd behind it", [145]],
    ["guests", "Guests in their sashes", [183, 182]],
    ["fair", "One visitor, alone with the wall of stamps", [191]],
    ["guests", "Around the gourd display", [157, 43]],
    ["display", "A green portable typewriter", [148]],
    ["guests", "Families explore old cameras and lamps", [161, 162]],
    ["fair", "Putting up the panels", [155, 138, 139]],
    ["guests", "Looking through binoculars", [55, 51, 52, 53, 181]],
    ["display", "Old coins in a visitor's hands", [127, 126, 125]],
    ["guests", "At the coffee and spice table", [154, 69, 74, 192]],
    ["display", "An old rotary telephone", [122, 121]],
    ["fair", "Guests on the terrace for a talk", [194, 195]],
    ["guests", "Trying a virtual reality headset", [166]],
    ["display", "A cup and saucer on a bed of coffee beans", [15]],
    ["guests", "Around the old cameras", [184, 185, 171]],
    ["display", "Uganda in stamps", [172]],
    ["guests", "Signing the visitors' book", [96, 98]],
    ["display", "Phones, cameras and a laptop from earlier decades", [149, 28, 31, 29, 30, 26, 27]],
    ["guests", "Passing an old object round", [190, 187]],
    ["fair", "The exhibition hall", [153, 79, 104]],
    ["guests", "Smiles beside the old televisions", [101, 100, 102, 140, 141, 142, 129, 130, 131]],
    ["display", "Museum displays at the fair", [164, 163, 173, 133, 175, 174, 135]],
    ["guests", "Meeting at the exhibits", [160, 156, 158, 167, 169, 165, 180, 188]],
    ["display", "Film cameras", [39, 123, 40]],
    ["guests", "Taking pictures of the fair", [134, 115, 114, 93, 94, 151, 60, 124]],
    ["display", "Old coins", [33, 34, 35, 36]],
    ["guests", "Phones and cameras, old and new", [1, 63, 64, 65, 66, 68, 76, 178]],
    ["display", "Old banknotes, a passport and other documents", [37, 38]],
    ["guests", "Trying out the old phones and radios", [48, 49, 50, 54, 57, 47, 58, 61, 83, 84]],
    ["display", "Vintage televisions", [146, 197, 198, 108, 109, 110, 106]],
    ["guests", "Talking with the gourd display's host", [85, 86, 87, 88, 77, 78]],
    ["display", "Cups for the coffee table", [16, 41]],
    ["guests", "At the front desk", [12, 13, 14]],
    ["display", "Air yams, dried for display", [107]],
    ["guests", "Conversation at the fair", [3, 4, 5, 6, 7, 10, 11, 44, 45, 46, 59, 103, 118, 119, 116, 117]],
    ["display", "Cinemas remembered in photographs", [176]],
    ["fair", "Reading the Page 4 Cinema Diary panel", [137]],
    ["guests", "Comparing notes", [80, 81, 95, 97, 91, 92, 99]],
    ["display", "Hands on: the typewriter", [128]],
    ["guests", "Around the spice table", [112, 120, 113, 111, 89, 90, 82, 8, 9, 17, 62, 70, 71, 72, 73, 75]],
    ["display", "Binoculars, a phone and other finds", [177]],
    ["fair", "The terrace, ready for the talks", [159]],
    ["display", "The typewriter in its case", [147, 24]],
    ["display", "The brass horn and the gourd", [144, 2]],
    ["display", "Dried spices, laid out like a clock", [170]],
  ],
};

export const GALLERY_YEARS = Object.keys(ALBUMS).map(Number).sort((a, b) => b - a);

export const GALLERY: GalleryPhoto[] = GALLERY_YEARS.flatMap((year) =>
  ALBUMS[year].flatMap(([topic, caption, ids]) => ids.map((id) => ({ id, year, topic, caption, width: sizes[id - 1][0], height: sizes[id - 1][1] }))),
);

export const photoFile = (id: number, large = false) => `/gallery/${String(id).padStart(3, "0")}${large ? "-lg" : ""}.webp`;
