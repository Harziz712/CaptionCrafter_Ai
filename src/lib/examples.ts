import type { Brief, CaptionSet } from "../../shared/options";

export const FIRST_BRIEF: Brief = {
  topic: "",
  tone: "Witty",
  platform: "Instagram",
  language: "English",
};

/** Shown until the first real result, so the page explains itself. */
export const EXAMPLE_SET: CaptionSet = {
  question: {
    text: "How many times can you say “just one more” before the bakery learns your name? We're on a first-name basis with half the street.\n\nThe second shop opens Saturday. Same sourdough, same early mornings, twice the counter to lean on. Come and be a regular somewhere new.",
    hashtags: ["SourdoughSaturday", "NeighbourhoodBakery", "FreshBread"],
  },
  story: {
    text: "4:12am. The first loaf came out of the new oven, and nobody said a word. We just stood there and tore it apart with our hands.\n\nThat's how the second shop started. On Saturday it's your turn. Come hungry, and bring someone who takes the crust.",
    hashtags: ["BakeryLife", "FreshBread", "OpeningDay"],
  },
  bold: {
    text: "The best seat in the neighbourhood is about to be next to our oven. We said we'd never open a second shop. Then you kept selling us out by nine.\n\nSo this is your fault, really. Doors open Saturday.",
    hashtags: ["NowOpen", "NeighbourhoodBakery", "FreshBread"],
  },
};

export const STARTERS = [
  "Launching my portfolio site after months of late nights",
  "Behind the scenes of packing our first 100 orders",
  "I failed my first driving test and finally passed today",
  "A five-minute jollof rice tip that my aunt taught me",
  "We're hiring a junior designer who loves type",
  "Sunset run along the beach before the city woke up",
  "Why I stopped checking email before 10am",
  "Our café is testing a new iced hibiscus drink this week",
];
