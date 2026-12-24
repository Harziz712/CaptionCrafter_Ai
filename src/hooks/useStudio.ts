import { useState } from "react";
import {
  ANGLES,
  type AngleId,
  type Brief,
  type Caption,
  type CaptionSet,
  type RefinementId,
} from "../../shared/options";
import { askForCaptions } from "../lib/api";
import { EXAMPLE_SET, FIRST_BRIEF } from "../lib/examples";

type Busy = "generate" | RefinementId | null;

export function useStudio() {
  const [brief, setBrief] = useState<Brief>(FIRST_BRIEF);
  const [captions, setCaptions] = useState<Partial<CaptionSet>>(EXAMPLE_SET);
  const [angle, setAngle] = useState<AngleId>("question");
  const [isExample, setIsExample] = useState(true);
  const [busy, setBusy] = useState<Busy>(null);
  const [error, setError] = useState<string | null>(null);
  /** The caption as it was before the last rewrite, so it can be undone. */
  const [previous, setPrevious] = useState<{ angle: AngleId; caption: Caption } | null>(null);

  const caption = captions[angle] ?? { text: "", hashtags: [] };

  const setCaption = (next: Caption) => setCaptions((all) => ({ ...all, [angle]: next }));

  const run = async (kind: Exclude<Busy, null>, work: () => Promise<void>) => {
    if (busy) return false;
    setBusy(kind);
    setError(null);
    try {
      await work();
      return true;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong. Try again.");
      return false;
    } finally {
      setBusy(null);
    }
  };

  const generate = () =>
    run("generate", async () => {
      if (!brief.topic.trim()) throw new Error("Describe your post first. One sentence is enough.");
      const next = await askForCaptions({ action: "generate", ...brief });
      setCaptions(next);
      setAngle(ANGLES[0].id);
      setIsExample(false);
      setPrevious(null);
    });

  const refine = (refinement: RefinementId) =>
    run(refinement, async () => {
      const next = await askForCaptions({
        action: "refine",
        refinement,
        caption: caption.text,
        ...brief,
      });
      setPrevious({ angle, caption });
      // Rewriting should not throw away hashtags the person picked.
      setCaption({ text: next.text, hashtags: caption.hashtags });
    });

  const undo = () => {
    if (!previous) return;
    setCaptions((all) => ({ ...all, [previous.angle]: previous.caption }));
    setPrevious(null);
  };

  const open = (savedBrief: Brief, savedCaption: Caption) => {
    setBrief(savedBrief);
    setCaptions({ [ANGLES[0].id]: savedCaption });
    setAngle(ANGLES[0].id);
    setIsExample(false);
    setPrevious(null);
    setError(null);
  };

  return {
    brief,
    updateBrief: (change: Partial<Brief>) => setBrief((current) => ({ ...current, ...change })),
    captions,
    caption,
    setCaption,
    angle,
    setAngle,
    isExample,
    busy,
    error,
    generate,
    refine,
    canUndo: previous?.angle === angle,
    undo,
    open,
  };
}

export type Studio = ReturnType<typeof useStudio>;
