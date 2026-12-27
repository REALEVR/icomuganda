/** Museums of the world. The game picks ROUND_LENGTH of these and shuffles the options. */
export interface WorldQuestion {
  question: string;
  options: string[];
  correct: string;
  fact: string;
}

export const WORLD_ROUND = 10;

export const WORLD_QUIZ: WorldQuestion[] = [
  {
    question: "Which museum is home to the Mona Lisa?",
    options: ["The Louvre", "The Prado", "The Uffizi Gallery", "The British Museum"],
    correct: "The Louvre",
    fact: "The building was a royal palace before it opened as a museum in 1793.",
  },
  {
    question: "Where can you see the Rosetta Stone?",
    options: ["The Egyptian Museum in Cairo", "The British Museum", "The Louvre", "The Vatican Museums"],
    correct: "The British Museum",
    fact: "It carries one decree in three scripts, which helped scholars read Egyptian hieroglyphs.",
  },
  {
    question: "Which museum stands beside the pyramids of Giza?",
    options: ["The Luxor Museum", "The Coptic Museum", "The Grand Egyptian Museum", "The Nubian Museum"],
    correct: "The Grand Egyptian Museum",
    fact: "Treasures from the tomb of Tutankhamun are on show there.",
  },
  {
    question: "Which is the oldest museum in East Africa?",
    options: ["Nairobi National Museum", "The Uganda Museum", "The National Museum of Tanzania", "Fort Jesus in Mombasa"],
    correct: "The Uganda Museum",
    fact: "It dates from 1908, and has been on Kira Road in Kampala since 1954.",
  },
  {
    question: "Which country's museums look after the Turkana Boy skeleton?",
    options: ["Ethiopia", "South Africa", "Tanzania", "Kenya"],
    correct: "Kenya",
    fact: "He lived about 1.5 million years ago and was found near Lake Turkana in 1984.",
  },
  {
    question: "The Zeitz Museum of Contemporary Art Africa was carved out of what?",
    options: ["A railway station", "A grain silo", "A gold mine", "A lighthouse"],
    correct: "A grain silo",
    fact: "Its galleries were cut through the concrete tubes that once held the grain.",
  },
  {
    question: "Which museum shows Rembrandt's painting The Night Watch?",
    options: ["The Rijksmuseum", "The Hermitage", "The Van Gogh Museum", "The National Gallery"],
    correct: "The Rijksmuseum",
    fact: "Rembrandt finished it in 1642. The people in it are a company of city guards.",
  },
  {
    question: "What would you go to Xi'an to see?",
    options: ["The Terracotta Army", "The Crown Jewels", "The Elgin Marbles", "The Bayeux Tapestry"],
    correct: "The Terracotta Army",
    fact: "Farmers digging a well came across the clay soldiers in 1974.",
  },
  {
    question: "Which museum has a famous building of curving titanium in Bilbao?",
    options: ["The Prado", "The Guggenheim", "The Picasso Museum", "Tate Modern"],
    correct: "The Guggenheim",
    fact: "The architect Frank Gehry designed it. It opened in 1997.",
  },
  {
    question: "Which museums do you walk through to see the Sistine Chapel?",
    options: ["The Capitoline Museums", "The Uffizi Gallery", "The Vatican Museums", "The Accademia Gallery"],
    correct: "The Vatican Museums",
    fact: "Michelangelo painted the ceiling between 1508 and 1512.",
  },
  {
    question: "In which city is the State Hermitage Museum?",
    options: ["Moscow", "Warsaw", "Helsinki", "St Petersburg"],
    correct: "St Petersburg",
    fact: "Part of it fills the Winter Palace, once home to Russia's emperors.",
  },
  {
    question: "When is International Museum Day?",
    options: ["1 January", "18 May", "21 September", "10 December"],
    correct: "18 May",
    fact: "ICOM started it in 1977. Uganda's Museum Fair is held in the days before it.",
  },
];
