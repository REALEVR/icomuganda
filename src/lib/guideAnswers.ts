import { MUSEUMS_DATA, Museum } from "../data/museums";
import { MUSEUM_DAY_THEMES, currentTheme } from "../data/themes";
import { MUSEUM_DAY_TOURS, MUSEUM_TOURS } from "../data/virtualTours";

/**
 * Prepared answers for the chat assistant, used whenever AI replies are not
 * available (no GEMINI_API_KEY, or the AI service fails). Museum facts come
 * from MUSEUMS_DATA, so they always match the directory pages.
 *
 * Never put bank or mobile money details here; send donors to /donate.
 */

export interface GuideLink {
  label: string;
  href: string; // site path, or an external / mailto: / tel: address
}

export interface GuideAnswer {
  text: string;
  links?: GuideLink[];
  museumId?: Museum["id"]; // lets "what time does it open?" follow on
}

export const GUIDE_SUGGESTIONS = [
  "Which museums can I visit?",
  "What are the opening hours?",
  "How do I become a member?",
  "What events are coming up?",
  "How can I donate?",
  "How do I contact you?",
];

const EMAIL: GuideLink = { label: "Email us", href: "mailto:icomuganda@gmail.com" };
const WHATSAPP: GuideLink = { label: "WhatsApp us", href: "https://wa.me/256704879520" };
const DIRECTORY: GuideLink = { label: "Museum directory", href: "/museums" };

const ICOM_UGANDA_ID = 8; // listed in the directory, but it isn't a museum to visit
const museums = MUSEUMS_DATA.filter((m) => m.id !== ICOM_UGANDA_ID);

// Names visitors are likely to type for each museum, by directory id.
const MUSEUM_NAMES: Record<string, RegExp> = {
  1: /\b(ura|revenue|tax(es|ation)?)\b/,
  2: /\b(uppc|printing|publishing)\b/,
  3: /\bkeepers?\b/,
  4: /\b(page (4|four)|cinema|film)\b/,
  5: /\bpolice\b/,
  6: /\b(realvr|realevr|real vr)\b/,
  7: /\b(railways?|trains?|locomotives?)\b/,
  10: /\b(uganda (national )?museum|national museum)\b/,
  11: /\b(ateker|iteso|teso|karimojong|karamoja)\b/,
  12: /\b(koogere|kogere|tooro|toro)\b/,
  13: /\bbrims\b/,
  14: /\b(bamasa+ba|masa+ba|bagisu|bugisu|environmental heritage)\b/,
  9: /\b(emot|computers?|computing|museum of technology|technology museum|tech museum)\b/,
};

const HOURS = /\b(hours?|open(s|ing)?|clos(e|es|ed|ing)|what time|when can i (visit|come|go))\b/;
const ADMISSION = /\b(admission|entry|entrance|tickets?|fees?|cost|costs|price|prices|how much|free|charge|charges|pay)\b/;

const CONTACT = /\b(contacts?|phone|telephone|number|call|email|e mail|whatsapp|reach)\b/;

const CONFIRM = "Please check with the museum before you travel, as times and prices can change.";

const hoursOf = (m: Museum) => m.notice || m.operatingHours.map((h) => `${h.day}, ${h.hours}`).join("; ") || "ask the museum";
const admissionOf = (m: Museum) => m.admission || "ask the museum";
const placeOf = (m: Museum) => m.location || m.region || "address not published";
const contactOf = (m: Museum) =>
  [
    m.contact?.phones && `Phone: ${m.contact.phones.join(" or ")}`,
    m.contact?.whatsapp && `WhatsApp: ${m.contact.whatsapp}`,
    m.contact?.email && `Email: ${m.contact.email}`,
    ...(m.contact?.social?.map((account) => account.label) ?? []),
    m.contact?.note,
  ].filter(Boolean).join("\n") || "Contact: not published yet, so please email icomuganda@gmail.com";
const museumLink = (m: Museum): GuideLink => ({ label: m.name, href: `/museums/${m.id}` });

function describeMuseum(m: Museum): GuideAnswer {
  return {
    text: `${m.name}\n${m.description}\n\nWhere: ${placeOf(m)}\nHours: ${hoursOf(m)}\nAdmission: ${admissionOf(m)}\n${contactOf(m)}${
      m.region === "Virtual" ? "" : `\n\n${CONFIRM}`
    }`,
    links: [museumLink(m), DIRECTORY],
    museumId: m.id,
  };
}

interface Topic {
  match: RegExp;
  /** Higher wins when a question touches several topics. */
  weight: number;
  answer: (question: string) => GuideAnswer;
}

const TOPICS: Topic[] = [
  {
    match: /\b(donat(e|es|ing) (an? |my |our |some |old )*(artefacts?|artifacts?|objects?|items?|collections?)|traffick\w*|stolen|looted)\b/,
    weight: 6,
    answer: () => ({
      text: "Please email our team about this at icomuganda@gmail.com, with a short description and photos if you have them.",
      links: [EMAIL, { label: "Contact page", href: "/contact" }],
    }),
  },
  {
    match: /\b(donat\w*|pledges?|support (you|us|your|the)|contribut\w*|bank|account number|mobile money|momo|airtel|mtn)\b/,
    weight: 5,
    answer: () => ({
      text: "Thank you for wanting to help. Register your email and contact details on our Donate page and our team will email you about how to give.\n\nI can't give payment details in this chat. Please only use details sent from icomuganda@gmail.com.",
      links: [{ label: "Donate", href: "/donate" }, EMAIL],
    }),
  },
  {
    // A museum joining the network, rather than a person joining ICOM.
    match: /^(?!.*\b(members?|memberships?|professional|student|curator)\b).*\b(register|add|list|submit|join|enrol|enroll)\b.*\b(museums?|network|gallery|institution|directory)\b/,
    weight: 5,
    answer: () => ({
      text: "Any museum in East Africa can apply to join our network:\n1. Fill in the registration form with your museum's details and website.\n2. ICOM Uganda reviews the application.\n3. Once approved, your museum appears in the public directory.",
      links: [{ label: "Register your museum", href: "/join-network" }, DIRECTORY],
    }),
  },
  {
    match: /\b(members?|memberships?|join|icom card|sign up|subscribe)\b/,
    weight: 4,
    answer: () => ({
      text: "ICOM membership is open to working and retired museum professionals, students in heritage studies, and institutions. Members get international networking, training and events, and free or discounted entry to museums worldwide with the ICOM Card.\n\nTo apply, fill in the form on our Membership page and attach your proof of employment, proof of enrolment or CV. The Board reviews each application and then explains the fees.",
      links: [{ label: "Membership", href: "/membership" }, EMAIL],
    }),
  },
  {
    match: /\b(shop|shopping|buy|purchase|merch\w*|souvenirs?|gifts?|t ?shirts?|shirts?|keychains?|key ?rings?|thermoflasks?|flasks?|bottles?|order)\b/,
    weight: 4,
    answer: () => ({
      text: "Our shop has Museum Fair 2026 T-shirts in black and white, wooden and metallic ICOM keychains, and an ICOM Uganda flask. To ask about prices or place an order, message us on WhatsApp.",
      links: [{ label: "Shop", href: "/shop" }, WHATSAPP],
    }),
  },
  {
    match: /\bthemes?\b/,
    weight: 4,
    answer: (question) => {
      const thisYear = /\bthis year\b/.test(question) ? new Date().getFullYear() : 0;
      const asked = MUSEUM_DAY_THEMES.find((t) => t.year === thisYear || question.includes(String(t.year)));
      const theme = asked ?? currentTheme();
      return {
        text: `The International Museum Day ${theme.year} theme is “${theme.theme}”.\n\n${theme.about}`,
        links: [{ label: "All themes", href: "/themes" }, { label: "What's on", href: "/events" }],
      };
    },
  },
  {
    match: /\b(virtual|360|vr|online tours?|tours?)\b/,
    weight: 3,
    answer: () => ({
      text: `You can walk through our Museum Day exhibitions as 360° tours, right in your browser:\n${MUSEUM_DAY_TOURS.map((t) => `• ${t.title}: ${t.theme}`).join("\n")}\n\nYou can also step inside:\n${MUSEUM_TOURS.map((t) => `• ${t.name}`).join("\n")}`,
      links: [{ label: "Virtual tours", href: "/virtual-tours" }],
    }),
  },
  {
    match: /\b(events?|exhibitions?|museum fair|museum day|imd|fairs?|festivals?|workshops?|what s on|whats on|coming up|happening|programmes?|calendar)\b/,
    weight: 3,
    answer: () => ({
      text: "Our What's on page lists the next dates and looks back at past fairs. International Museum Day is celebrated every year on 18 May, and our Museum Fair is held around it.\n\nFor the next confirmed dates, please email us.",
      links: [{ label: "What's on", href: "/events" }, EMAIL],
    }),
  },
  {
    match: /\b(contact|phone|telephone|call|email|e mail|whatsapp|address|reach you|speak to|talk to|office|human|person|partner\w*|sponsor\w*|volunteer\w*|intern\w*|jobs?|careers?|vacanc\w*|complain\w*)\b/,
    weight: 3,
    answer: () => ({
      text: "You can reach ICOM Uganda here:\nEmail: icomuganda@gmail.com\nPhone: +256 704 879 520 or +256 752 499 606\nPost: P.O. Box 16708, Wandegeya, Kampala",
      links: [{ label: "Contact page", href: "/contact" }, WHATSAPP, EMAIL],
    }),
  },
  {
    match: /\b(games?|quiz|quizzes|play|scores?|leaderboard)\b/,
    weight: 3,
    answer: () => ({
      text: "We have two quizzes: one about famous museums around the world, and one about objects from the Museum Fair. Anyone can play. Your scores are saved on your own device, and you don't need an account.",
      links: [{ label: "Museums of the world", href: "/game/world" }, { label: "Object quiz", href: "/game/objects" }],
    }),
  },
  {
    match: /\b(photos?|pictures?|images?|gallery|videos?|media|youtube)\b/,
    weight: 3,
    answer: () => ({
      text: "Our photo gallery shows the guests, talks and displays from the 2025 and 2026 Museum Fairs. You can pick a year, play a slideshow and save your favourites. Recordings are on our YouTube channel.",
      links: [
        { label: "Photo gallery", href: "/media" },
        { label: "YouTube", href: "https://www.youtube.com/@icomuganda2536" },
      ],
    }),
  },
  {
    match: /\b(news|articles?|publications?|stories|updates|newsletter)\b/,
    weight: 3,
    answer: () => ({
      text: "Our latest announcements are on the News page. To get updates by email, use the sign-up box at the bottom of any page.",
      links: [{ label: "News", href: "/news" }],
    }),
  },
  {
    match: HOURS,
    weight: 2,
    answer: () => ({
      text: `Opening hours in our directory:\n${museums.map((m) => `• ${m.name}: ${hoursOf(m)}`).join("\n")}\n\n${CONFIRM}`,
      links: [DIRECTORY],
    }),
  },
  {
    match: ADMISSION,
    weight: 2,
    answer: () => ({
      text: `Admission at museums in our directory:\n${museums.map((m) => `• ${m.name}: ${admissionOf(m)}`).join("\n")}\n\n${CONFIRM}`,
      links: [DIRECTORY],
    }),
  },
  {
    match: /\b(what is icom|who (are|is) (you|icom)|about (you|icom|us)|icom uganda|mission|vision|values|history of icom)\b/,
    weight: 2,
    answer: () => ({
      text: "ICOM Uganda is the National Committee of the International Council of Museums. We bring together museum professionals across Uganda to protect and promote cultural heritage, set standards and support training. We also run the East African Museum Network directory.",
      links: [{ label: "About us", href: "/about" }, DIRECTORY],
    }),
  },
  {
    match: /\b(museums?|visit|places?|directory|see|where|heritage|kampala|jinja|entebbe|soroti|fort portal|wakiso)\b/,
    weight: 1,
    answer: (question) => {
      const town = ["Kampala", "Jinja", "Entebbe", "Soroti", "Fort Portal", "Wakiso"].find((t) => question.includes(t.toLowerCase()));
      const list = town ? museums.filter((m) => m.region === town) : museums;
      const names = list.map((m) => `• ${m.name}${town ? "" : ` (${m.region === "Virtual" ? "online" : m.region || "address not published"})`}`);
      return {
        text: `Museums in our directory${town ? ` in ${town}` : ""}:\n${names.join("\n")}\n\nAsk me about any of them, or see the directory for newer members.`,
        links: [DIRECTORY],
      };
    },
  },
];

const GREETING = /^(hi|hello|hey|hallo|greetings|good (morning|afternoon|evening|day)|jambo|habari|oli otya|osiibye otya|wasuze otya|merry christmas|happy new year)( there| everyone| icom| uganda)*$/;
const THANKS = /^(ok |okay |great |many )*(thanks?|thank you|webale|asante)( you| so| very| much| a lot| nyo| sana)*$/;
const GOODBYE = /^(ok |okay )?(bye|goodbye|good bye|see you|good night)( bye| now| later)*$/;

const normalise = (s: string) =>
  s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

export function answerFromGuide(message: string, lastMuseumId?: Museum["id"]): GuideAnswer {
  const question = normalise(message);

  if (GREETING.test(question)) {
    return { text: "Hello, and welcome! What would you like to know about our museums, events, membership or shop?" };
  }
  if (THANKS.test(question)) return { text: "You're welcome! Is there anything else I can help you find?" };
  if (GOODBYE.test(question)) return { text: "Goodbye, and thank you for visiting ICOM Uganda." };

  const best = TOPICS.filter((t) => t.match.test(question)).sort((a, b) => b.weight - a.weight)[0];

  // Questions about a museum come before general topics, but not before
  // donating, joining or shopping ("can I buy a T-shirt at the police museum?").
  if (!best || best.weight < 4) {
    const named = museums.filter((m) => MUSEUM_NAMES[m.id]?.test(question));
    if (named.length === 1) return describeMuseum(named[0]);
    if (named.length > 1) {
      return {
        text: named.map((m) => `${m.name}: ${placeOf(m)}. Hours: ${hoursOf(m)}. Admission: ${admissionOf(m)}.`).join("\n\n") + `\n\n${CONFIRM}`,
        links: named.map(museumLink),
      };
    }
    const previous = museums.find((m) => m.id === lastMuseumId);
    const refersBack = /\b(it|there|this|that|their|they|them)\b/.test(question) || question.split(" ").length <= 4;
    const asksDetail = HOURS.test(question) || ADMISSION.test(question) || CONTACT.test(question) || /\bwhere\b/.test(question);
    if (previous && refersBack && asksDetail && !/\bmuseums\b/.test(question)) return describeMuseum(previous);
  }

  if (best) return best.answer(question);

  return {
    text: "I don't have an answer for that. I can help with museums, opening hours, admission, events, virtual tours, membership, the shop and donating. For anything else, please email our team.",
    links: [EMAIL, { label: "Contact page", href: "/contact" }],
  };
}
