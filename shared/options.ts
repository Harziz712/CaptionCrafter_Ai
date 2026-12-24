/** Everything the browser and the server must agree on. */

export interface Platform {
  id: string;
  /** Most characters a caption can have. */
  limit: number;
  /** Roughly where the feed cuts the caption off, or null if it shows it all. */
  fold: number | null;
  /** Most hashtags worth suggesting. */
  hashtags: number;
}

// Fold points vary by device and change over time, so treat them as estimates.
export const PLATFORMS: Platform[] = [
  { id: "Instagram", limit: 2200, fold: 125, hashtags: 5 },
  { id: "LinkedIn", limit: 3000, fold: 140, hashtags: 3 },
  { id: "X", limit: 280, fold: null, hashtags: 2 },
  { id: "Facebook", limit: 63206, fold: 280, hashtags: 3 },
  { id: "TikTok", limit: 2200, fold: 100, hashtags: 5 },
  { id: "YouTube", limit: 5000, fold: 100, hashtags: 3 },
  { id: "Snapchat", limit: 250, fold: null, hashtags: 2 },
  { id: "Pinterest", limit: 500, fold: null, hashtags: 3 },
  { id: "Reddit", limit: 40000, fold: 150, hashtags: 0 },
  { id: "WhatsApp", limit: 700, fold: null, hashtags: 0 },
];

export const TONES = [
  "Witty",
  "Funny",
  "Playful",
  "Casual",
  "Conversational",
  "Inspirational",
  "Motivational",
  "Informative",
  "Professional",
  "Serious",
];

export const LANGUAGES = [
  "English",
  "Nigerian Pidgin",
  "Yoruba",
  "Hausa",
  "Igbo",
  "French",
  "Spanish",
  "Portuguese",
  "Arabic",
  "Swahili",
];

export const ANGLES = [
  { id: "question", label: "Question", brief: "opens with a question the reader wants answered" },
  { id: "story", label: "Story", brief: "opens in the middle of a small, concrete moment" },
  { id: "bold", label: "Bold claim", brief: "opens with a confident statement that makes people stop" },
] as const;

export type AngleId = (typeof ANGLES)[number]["id"];

export const REFINEMENTS = [
  { id: "shorter", label: "Shorter", brief: "Cut it to about half the length. Keep the strongest line." },
  { id: "opening", label: "Stronger opening", brief: "Rewrite the first sentence so it is harder to scroll past. Keep the rest close to the original." },
  { id: "ask", label: "End with a question", brief: "End with one easy question that invites replies." },
  { id: "plain", label: "Less salesy", brief: "Make it sound like a person talking, not an advert." },
] as const;

export type RefinementId = (typeof REFINEMENTS)[number]["id"];

export const TOPIC_MAX = 500;
export const CAPTION_MAX = 3000;

export interface Caption {
  text: string;
  /** Without the leading #. */
  hashtags: string[];
}

export type CaptionSet = Record<AngleId, Caption>;

export interface Brief {
  topic: string;
  tone: string;
  platform: string;
  language: string;
}

export type GenerateRequest =
  | ({ action: "generate" } & Brief)
  | ({ action: "refine"; refinement: RefinementId; caption: string } & Brief);

export const getPlatform = (id: string): Platform =>
  PLATFORMS.find((platform) => platform.id === id) ?? PLATFORMS[0];
