import { describe, expect, it } from "vitest";
import { countCharacters, fullText, parseHashtags, splitAtFold } from "../src/lib/caption";

describe("splitAtFold", () => {
  it("cuts at the fold and loses nothing", () => {
    expect(splitAtFold("abcdef", 4)).toEqual(["abcd", "ef"]);
  });
  it("keeps everything when the platform has no fold", () => {
    expect(splitAtFold("abcdef", null)).toEqual(["abcdef", ""]);
  });
  it("does not cut an emoji in half", () => {
    const [shown, hidden] = splitAtFold("abc👩‍🍳de", 4);
    expect([shown, hidden]).toEqual(["abc", "👩‍🍳de"]);
  });
});

describe("countCharacters", () => {
  it("uses X's own weights for links and emoji", () => {
    expect(countCharacters("hi https://example.com/a/very/long/path", "X")).toBe(26);
    expect(countCharacters("👩‍🍳", "X")).toBe(2);
    expect(countCharacters("日本", "X")).toBe(4);
  });
  it("counts plainly elsewhere", () => {
    expect(countCharacters("Ẹ káàárọ̀".normalize("NFC"), "Instagram")).toBe([..."Ẹ káàárọ̀".normalize("NFC")].length);
  });
});

describe("hashtags", () => {
  it("cleans up what people type", () => {
    expect(parseHashtags("#one two, #three!")).toEqual(["one", "two", "three"]);
    expect(parseHashtags("ọjà")).toEqual(["ọjà"]);
  });
  it("adds them after the caption", () => {
    expect(fullText({ text: "Hi", hashtags: ["a", "b"] })).toBe("Hi\n\n#a #b");
    expect(fullText({ text: "Hi", hashtags: [] })).toBe("Hi");
  });
});
