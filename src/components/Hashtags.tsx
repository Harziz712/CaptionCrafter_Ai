import { useState } from "react";
import { X } from "lucide-react";
import { parseHashtags } from "../lib/caption";

interface HashtagsProps {
  tags: string[];
  onChange: (tags: string[]) => void;
}

export function Hashtags({ tags, onChange }: HashtagsProps) {
  const [entry, setEntry] = useState("");

  const add = () => {
    const added = parseHashtags(entry);
    if (added.length) onChange([...new Set([...tags, ...added])]);
    setEntry("");
  };

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2">
      {tags.map((tag) => (
        <button
          key={tag}
          type="button"
          aria-label={`Remove hashtag ${tag}`}
          onClick={() => onChange(tags.filter((other) => other !== tag))}
          className="group inline-flex min-h-9 items-center gap-1 rounded-full bg-page pr-2 pl-3 hover:line-through"
        >
          #{tag}
          <X aria-hidden="true" className="size-4 text-soft group-hover:text-ink" />
        </button>
      ))}
      <input
        value={entry}
        aria-label="Add a hashtag"
        placeholder="Add hashtag"
        onChange={(event) => setEntry(event.target.value)}
        onBlur={add}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            add();
          }
        }}
        className="min-h-9 w-32 rounded-full border-2 border-dashed border-line bg-transparent px-3 placeholder:text-soft"
      />
    </div>
  );
}
