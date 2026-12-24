import { useState } from "react";
import type { Caption, Platform } from "../../shared/options";
import { splitAtFold } from "../lib/caption";

/** Shows the caption as a follower meets it: cut off, with a "more" button. */
export function FeedPreview({ caption, platform }: { caption: Caption; platform: Platform }) {
  const [open, setOpen] = useState(false);
  const [shown, hidden] = splitAtFold(caption.text, platform.fold);
  const collapsed = !open && hidden !== "";

  return (
    <div className="min-h-44">
      <div className="mb-3 flex items-center gap-3">
        <span aria-hidden="true" className="size-9 rounded-full bg-brand" />
        <span className="font-semibold">yourname</span>
      </div>
      <p className="caption-text">
        {collapsed ? shown.trimEnd() : caption.text}
        {collapsed && (
          <>
            …{" "}
            <button type="button" onClick={() => setOpen(true)} className="font-semibold text-soft hover:text-ink">
              more
            </button>
          </>
        )}
      </p>
      {!collapsed && caption.hashtags.length > 0 && (
        <p className="mt-4 text-lg text-brand">{caption.hashtags.map((tag) => `#${tag}`).join(" ")}</p>
      )}
    </div>
  );
}
