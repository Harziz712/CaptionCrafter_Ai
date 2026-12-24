import {
  CAPTION_MAX,
  LANGUAGES,
  PLATFORMS,
  REFINEMENTS,
  TONES,
  TOPIC_MAX,
  type GenerateRequest,
} from "../shared/options.js";

export class RequestError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

function oneOf(value: unknown, allowed: readonly string[], name: string): string {
  if (typeof value !== "string" || !allowed.includes(value)) {
    throw new RequestError(400, `Choose a ${name} from the list.`);
  }
  return value;
}

/** Turns an untrusted request body into a known-good request, or throws. */
export function parseRequest(input: unknown): GenerateRequest {
  if (typeof input !== "object" || input === null) {
    throw new RequestError(400, "The request was not valid JSON.");
  }
  const body = input as Record<string, unknown>;

  const topic = text(body.topic);
  if (topic.length > TOPIC_MAX) {
    throw new RequestError(400, `Keep the description under ${TOPIC_MAX} characters.`);
  }

  const brief = {
    topic,
    tone: oneOf(body.tone, TONES, "tone"),
    platform: oneOf(body.platform, PLATFORMS.map((p) => p.id), "platform"),
    language: oneOf(body.language, LANGUAGES, "language"),
  };

  if (body.action === "refine") {
    const caption = text(body.caption);
    if (!caption) throw new RequestError(400, "There is no caption to change yet.");
    if (caption.length > CAPTION_MAX) {
      throw new RequestError(400, `Only captions under ${CAPTION_MAX} characters can be rewritten.`);
    }
    const refinement = REFINEMENTS.find((r) => r.id === body.refinement);
    if (!refinement) throw new RequestError(400, "Choose a rewrite from the list.");
    return { action: "refine", refinement: refinement.id, caption, ...brief };
  }

  if (body.action !== "generate") throw new RequestError(400, "Unknown action.");
  if (!topic) throw new RequestError(400, "Describe your post first.");
  return { action: "generate", ...brief };
}
