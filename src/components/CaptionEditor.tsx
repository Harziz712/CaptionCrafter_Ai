import { splitAtFold } from "../lib/caption";

interface CaptionEditorProps {
  text: string;
  fold: number | null;
  onChange: (text: string) => void;
}

/** A plain textarea with a live highlight over the part the feed shows. */
export function CaptionEditor({ text, fold, onChange }: CaptionEditorProps) {
  const [shown, hidden] = splitAtFold(text, fold);

  return (
    <div className="relative min-h-44 rounded-md has-focus-visible:outline-3 has-focus-visible:outline-offset-8 has-focus-visible:outline-brand">
      <div aria-hidden="true" className="caption-text">
        {fold === null ? shown : <mark className="marker">{shown}</mark>}
        {hidden}
        {/* Keeps the last line tall enough when the text ends in a new line. */}
        {"\u200b"}
      </div>
      <textarea
        aria-label="Caption"
        value={text}
        onChange={(event) => onChange(event.target.value)}
        className="caption-text absolute inset-0 size-full resize-none overflow-hidden bg-transparent text-transparent caret-ink outline-none selection:bg-brand/30 selection:text-transparent"
      />
    </div>
  );
}
