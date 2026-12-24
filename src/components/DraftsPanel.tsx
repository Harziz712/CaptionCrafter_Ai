import { useState } from "react";
import { Trash2 } from "lucide-react";
import type { Draft } from "../hooks/useDrafts";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

interface DraftsPanelProps {
  drafts: Draft[];
  onOpen: (draft: Draft) => void;
  onRemove: (draft: Draft) => void;
}

const formatDate = (time: number) =>
  new Date(time).toLocaleDateString(undefined, { day: "numeric", month: "short" });

export function DraftsPanel({ drafts, onOpen, onRemove }: DraftsPanelProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="min-h-11 rounded-full px-4 font-semibold hover:bg-sheet/60">
        Drafts{drafts.length > 0 && ` (${drafts.length})`}
      </SheetTrigger>
      <SheetContent className="w-[90%] gap-0 overflow-y-auto border-none bg-sheet p-6 sm:max-w-md">
        <SheetHeader className="p-0">
          <SheetTitle className="font-display text-2xl font-semibold text-ink">Drafts</SheetTitle>
          <SheetDescription className="text-base text-soft">
            {drafts.length > 0
              ? "Saved in this browser only."
              : "Nothing saved yet. Press “Save draft” under a caption to keep it here."}
          </SheetDescription>
        </SheetHeader>
        <ul className="mt-6 divide-y-2 divide-page">
          {drafts.map((draft) => (
            <li key={draft.id} className="flex items-start gap-2 py-4">
              <button
                type="button"
                onClick={() => {
                  onOpen(draft);
                  setOpen(false);
                }}
                className="min-w-0 flex-1 text-left hover:text-brand"
              >
                <span className="line-clamp-3">{draft.caption.text}</span>
                <span className="mt-1 block text-soft">
                  {draft.brief.platform}, {formatDate(draft.savedAt)}
                </span>
              </button>
              <button
                type="button"
                aria-label="Delete draft"
                onClick={() => onRemove(draft)}
                className="grid size-11 shrink-0 place-items-center rounded-full text-soft hover:bg-page hover:text-danger"
              >
                <Trash2 aria-hidden="true" className="size-5" />
              </button>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  );
}
