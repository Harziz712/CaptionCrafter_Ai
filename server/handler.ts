import { runGemini } from "./gemini.js";
import { RequestError, parseRequest } from "./validate.js";

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 12;
const MAX_BODY = 10_000;

// Held in memory, so each server instance counts separately. This stops casual
// abuse; use a shared store such as Redis if the app gets real traffic.
const visits = new Map<string, { count: number; resetAt: number }>();

function checkRate(client: string, now = Date.now()) {
  for (const [key, visit] of visits) if (visit.resetAt <= now) visits.delete(key);
  const visit = visits.get(client) ?? { count: 0, resetAt: now + WINDOW_MS };
  visit.count += 1;
  visits.set(client, visit);
  if (visit.count > MAX_PER_WINDOW) {
    throw new RequestError(429, "That's a lot of captions at once. Wait a minute, then try again.");
  }
}

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

export async function handleGenerate(
  request: Request,
  env: Record<string, string | undefined>,
): Promise<Response> {
  try {
    if (request.method !== "POST") throw new RequestError(405, "Use POST.");
    if (request.headers.get("sec-fetch-site") === "cross-site") {
      throw new RequestError(403, "Requests from other sites are not allowed.");
    }

    checkRate(request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local");

    const raw = await request.text();
    if (raw.length > MAX_BODY) throw new RequestError(413, "That request is too long.");
    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      throw new RequestError(400, "The request was not valid JSON.");
    }

    return json(200, await runGemini(parseRequest(body), env));
  } catch (error) {
    if (error instanceof RequestError) return json(error.status, { error: error.message });
    console.error(error);
    return json(500, { error: "Something broke on the server. Try again." });
  }
}
