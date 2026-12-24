import type { Caption, CaptionSet, GenerateRequest } from "../../shared/options";

type Reply<T extends GenerateRequest> = T["action"] extends "generate" ? CaptionSet : Caption;

export async function askForCaptions<T extends GenerateRequest>(request: T): Promise<Reply<T>> {
  let response: Response;
  try {
    response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
  } catch {
    throw new Error("Couldn't reach the server. Check your connection, then try again.");
  }

  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    throw new Error(data?.error ?? "The server didn't answer properly. Try again.");
  }
  return data as Reply<T>;
}
