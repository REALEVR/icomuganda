import { WHATSAPP } from "./site";

export const SHOP_ITEMS = [
  { photo: "shirt-black", name: "Museum Fair 2026 T-shirt, black", type: "Clothing", description: "The fair's woven strands in teal across a black cotton T-shirt." },
  { photo: "shirt-white", name: "Museum Fair 2026 T-shirt, white", type: "Clothing", description: "The same woven strands on white cotton." },
  { photo: "flask", name: "ICOM Uganda flask", type: "Drinkware", description: "Blue metal water flask with the ICOM Uganda mark." },
  { photo: "keychain-wood", name: "Wooden keychain", type: "Keychains", description: "Engraved wood set in silver metal, with a bottle opener." },
  { photo: "keychain-metal", name: "Metal keychain", type: "Keychains", description: "Plain metal, engraved with the ICOM Uganda letters." },
];

export const orderLink = (name: string) =>
  `${WHATSAPP}?text=${encodeURIComponent(`Hello ICOM Uganda, I would like to buy the ${name}. Is it available, and what does it cost?`)}`;
