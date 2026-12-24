import { useState, type Ref } from "react";
import { Bookmark, Check, Copy, LoaderCircle, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { ANGLES, REFINEMENTS, getPlatform } from "../../shared/options";
import type { Studio } from "../hooks/useStudio";
import { countCharacters, fullText } from "../lib/caption";
import { cn } from "../lib/utils";
import { CaptionEditor } from "./CaptionEditor";
import { FeedPreview } from "./FeedPreview";
import { Hashtags } from "./Hashtags";

interface CaptionSheetProps {
  studio: Studio;
  onSave: () => void;
  ref?: Ref<HTMLElement>;
}

export function CaptionSheet({ studio, onSave, ref }: CaptionSheetProps) {
  const { brief, captions, caption, setCaption, angle, setAngle, isExample, busy } = studio;
  const [view, setView] = useState<"edit" | "feed">("edit");
  const [copied, setCopied] = useState(false);

  const platform = getPlatform(brief.platform);
  const used = countCharacters(fullText(caption), platform.id);
  const over = used - platform.limit;
  const loading = busy === "generate";
  const empty = !caption.text.trim();
  const available = ANGLES.filter((item) => captions[item.id]);

  let hint = `Highlighted: what ${platform.id} shows before “more”.`;
  if (platform.fold === null) hint = `${platform.id} shows the whole caption.`;
  else if (view === "feed") hint = `How it first appears on ${platform.id}.`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(fullText(caption));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Your browser blocked copying. Select the text and copy it yourself.");
    }
  };

  return (
    <section ref={ref} aria-label="Your captions" className="scroll-mt-4">
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <div role="group" aria-label="Opening style" className="flex gap-1">
          {available.length > 1 &&
            available.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={angle === item.id}
                onClick={() => setAngle(item.id)}
                className={cn(
                  "min-h-12 rounded-t-xl px-4 font-display font-medium sm:px-5 sm:text-lg",
                  angle === item.id ? "bg-sheet" : "text-soft hover:bg-sheet/50 hover:text-ink",
                )}
              >
                {item.label}
              </button>
            ))}
        </div>
      </div>

      <div
        className={cn("rounded-2xl bg-sheet p-5 sm:p-8", available.length > 1 && "rounded-tl-none")}
        aria-busy={loading}
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-soft">
          <p>
            {isExample && "Example. "}
            {hint}
          </p>
          <button
            type="button"
            aria-pressed={view === "feed"}
            onClick={() => setView(view === "edit" ? "feed" : "edit")}
            className="min-h-9 font-semibold text-brand underline decoration-2 underline-offset-4"
          >
            {view === "edit" ? "See it in the feed" : "Back to editing"}
          </button>
        </div>

        {loading ? (
          <div className="min-h-44 space-y-4 pt-1" role="status">
            <span className="sr-only">Writing captions</span>
            {["w-full", "w-11/12", "w-2/3"].map((width, index) => (
              <div
                key={width}
                style={{ animationDelay: `${index * 160}ms` }}
                className={cn("h-6 animate-pulse rounded bg-marker", width)}
              />
            ))}
            <div className="h-6 w-4/5 animate-pulse rounded bg-page" />
          </div>
        ) : view === "edit" ? (
          <>
            <CaptionEditor
              text={caption.text}
              fold={platform.fold}
              onChange={(text) => setCaption({ ...caption, text })}
            />
            <Hashtags tags={caption.hashtags} onChange={(hashtags) => setCaption({ ...caption, hashtags })} />
          </>
        ) : (
          <FeedPreview key={`${angle}-${platform.id}`} caption={caption} platform={platform} />
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-2 border-page pt-5">
          <p className={cn("tabular-nums", over > 0 ? "font-semibold text-danger" : "text-soft")}>
            {over > 0
              ? `${over.toLocaleString()} characters too long for ${platform.id}`
              : `${used.toLocaleString()} of ${platform.limit.toLocaleString()} characters`}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onSave}
              disabled={loading || empty}
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-semibold hover:bg-page disabled:opacity-50"
            >
              <Bookmark aria-hidden="true" className="size-4" />
              Save draft
            </button>
            <button
              type="button"
              onClick={copy}
              disabled={loading || empty}
              className="inline-flex min-h-11 min-w-28 items-center justify-center gap-2 rounded-full bg-ink px-5 font-semibold text-sheet disabled:opacity-50"
            >
              {copied ? <Check aria-hidden="true" className="size-4" /> : <Copy aria-hidden="true" className="size-4" />}
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 px-2">
        <span className="mr-1 text-soft">Rewrite it:</span>
        {REFINEMENTS.map((item) => (
          <button
            key={item.id}
            type="button"
            disabled={busy !== null || empty}
            onClick={() => studio.refine(item.id)}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border-2 border-line px-4 font-semibold hover:border-brand disabled:opacity-50"
          >
            {busy === item.id && <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />}
            {item.label}
          </button>
        ))}
        {studio.canUndo && (
          <button
            type="button"
            onClick={studio.undo}
            className="inline-flex min-h-10 items-center gap-2 px-2 font-semibold text-brand"
          >
            <Undo2 aria-hidden="true" className="size-4" />
            Undo
          </button>
        )}
      </div>
    </section>
  );
}
