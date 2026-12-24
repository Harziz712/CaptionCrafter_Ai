import type { Caption } from "../../shared/options";

const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

/** The caption exactly as it will be pasted. */
export function fullText({ text, hashtags }: Caption): string {
  const tags = hashtags.map((tag) => `#${tag}`).join(" ");
  return tags ? `${text.trimEnd()}\n\n${tags}` : text;
}

/**
 * Counts characters the way the platform does. X counts every link as 23 and
 * emoji and most non-Latin characters as 2.
 */
export function countCharacters(text: string, platform: string): number {
  if (platform !== "X") return [...text].length;

  let links = 0;
  const rest = text.replace(/https?:\/\/\S+/g, () => {
    links += 1;
    return "";
  });
  let total = links * 23;
  for (const { segment } of segmenter.segment(rest)) {
    if (/\p{Extended_Pictographic}|\p{Regional_Indicator}/u.test(segment)) {
      total += 2;
      continue;
    }
    for (const character of segment) {
      const code = character.codePointAt(0)!;
      const light =
        code <= 0x10ff ||
        (code >= 0x2000 && code <= 0x200d) ||
        (code >= 0x2010 && code <= 0x201f) ||
        (code >= 0x2032 && code <= 0x2037);
      total += light ? 1 : 2;
    }
  }
  return total;
}

/** Splits text where the feed cuts it, never through the middle of an emoji. */
export function splitAtFold(text: string, fold: number | null): [string, string] {
  if (fold === null) return [text, ""];
  let end = 0;
  let count = 0;
  for (const { segment, index } of segmenter.segment(text)) {
    count += [...segment].length;
    if (count > fold) break;
    end = index + segment.length;
  }
  return [text.slice(0, end), text.slice(end)];
}

/** Accepts "#two words, another" and returns clean tags. */
export function parseHashtags(input: string): string[] {
  return input
    .split(/[\s,#]+/)
    .map((tag) => tag.replace(/[^\p{L}\p{M}\p{N}_]/gu, ""))
    .filter(Boolean);
}
