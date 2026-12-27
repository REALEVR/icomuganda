/** Every answer can be read on the object, or on the exhibit label beside it. */
export interface QuizQuestion {
  photo: string;
  alt: string;
  question: string;
  options: string[];
  correct: string;
  fact: string;
}

export const QUIZ: QuizQuestion[] = [
  {
    photo: "gourd",
    alt: "A polished red-brown gourd on a white plinth",
    question: "What is this isaanda gourd used for?",
    options: ["Carrying a baby", "Serving food, storing seed and curdling milk", "Calling cattle home", "Measuring rainfall"],
    correct: "Serving food, storing seed and curdling milk",
    fact: "It is also revered in the passage from boyhood to manhood in Bamasaaba culture.",
  },
  {
    photo: "airyam",
    alt: "Six knobbly brown growths with green shoots",
    question: "What are these?",
    options: ["Coffee pods", "Cocoa beans", "Air yams", "River stones"],
    correct: "Air yams",
    fact: "Most yams grow underground. These form in the air, on the vine.",
  },
  {
    photo: "telephone",
    alt: "A black rotary-dial telephone",
    question: "Which museum brought this telephone to the fair?",
    options: ["Uganda Railway Museum", "URA Museum", "Page 4 Cinema Diary", "Uganda Police Museum"],
    correct: "Uganda Police Museum",
    fact: "Look at the centre of the dial and you can read “Kampala”.",
  },
  {
    photo: "coin-food",
    alt: "A hand holds up two silver coins, one showing a long-horned animal",
    question: "What does the larger coin ask people to do?",
    options: ["Produce more food", "Save for tomorrow", "Plant more trees", "Pay your taxes"],
    correct: "Produce more food",
    fact: "It was struck for the F.A.O. Coin Plan, run by the United Nations food agency.",
  },
  {
    photo: "stamps",
    alt: "A wall panel of colourful postage stamps",
    question: "What did this exhibit call Uganda's stamps?",
    options: ["Tiny travellers", "Cultural ambassadors", "Paper birds", "Letters home"],
    correct: "Cultural ambassadors",
    fact: "The panel shows birds, flowers, fish, sport and railways.",
  },
  {
    photo: "television",
    alt: "A wood-cased television beside a tiny portable set on a video recorder",
    question: "Which company's name is on the big television?",
    options: ["NEC", "Philips", "Sony", "Grundig"],
    correct: "NEC",
    fact: "The little portable set beside it sits on a video cassette recorder.",
  },
];
