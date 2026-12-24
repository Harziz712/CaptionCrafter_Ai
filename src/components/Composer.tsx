import { useState } from "react";
import { LoaderCircle, Shuffle } from "lucide-react";
import { LANGUAGES, PLATFORMS, TONES, TOPIC_MAX } from "../../shared/options";
import type { Studio } from "../hooks/useStudio";
import { STARTERS } from "../lib/examples";
import { InlineSelect } from "./InlineSelect";

interface ComposerProps {
  studio: Studio;
  onGenerate: () => void;
}

export function Composer({ studio, onGenerate }: ComposerProps) {
  const { brief, updateBrief, busy, error } = studio;
  const [starter, setStarter] = useState(0);
  const loading = busy === "generate";
  const article = /^[aeiou]/i.test(brief.tone) ? "an" : "a";

  const suggest = () => {
    updateBrief({ topic: STARTERS[starter] });
    setStarter((starter + 1) % STARTERS.length);
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onGenerate();
      }}
    >
      <p className="font-display text-2xl leading-[1.75] font-medium">
        Write {article}{" "}
        <InlineSelect label="Tone" value={brief.tone} options={TONES} onChange={(tone) => updateBrief({ tone })} />{" "}
        caption for{" "}
        <InlineSelect
          label="Platform"
          value={brief.platform}
          options={PLATFORMS.map((platform) => platform.id)}
          onChange={(platform) => updateBrief({ platform })}
        />{" "}
        in{" "}
        <InlineSelect
          label="Language"
          value={brief.language}
          options={LANGUAGES}
          onChange={(language) => updateBrief({ language })}
        />{" "}
        <label htmlFor="topic">about</label>
      </p>

      <textarea
        id="topic"
        value={brief.topic}
        maxLength={TOPIC_MAX}
        rows={3}
        placeholder="the second shop we're opening on Saturday"
        aria-describedby={error ? "studio-error" : undefined}
        onChange={(event) => updateBrief({ topic: event.target.value })}
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
            event.preventDefault();
            onGenerate();
          }
        }}
        className="mt-3 block w-full resize-y rounded-xl border-2 border-line bg-sheet px-4 py-3 text-lg leading-relaxed placeholder:text-soft focus-visible:border-brand focus-visible:outline-none"
      />

      {error && (
        <p id="studio-error" role="alert" className="mt-3 font-semibold text-danger">
          {error}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          disabled={busy !== null}
          className="inline-flex min-h-13 items-center gap-2 rounded-full bg-brand px-7 font-display text-lg font-semibold text-brand-ink transition-transform active:scale-[0.97] disabled:opacity-70"
        >
          {loading && <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />}
          {loading ? "Writing captions" : "Write 3 captions"}
        </button>
        <button
          type="button"
          onClick={suggest}
          className="inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-brand"
        >
          <Shuffle aria-hidden="true" className="size-4" />
          Give me an idea
        </button>
      </div>
    </form>
  );
}
