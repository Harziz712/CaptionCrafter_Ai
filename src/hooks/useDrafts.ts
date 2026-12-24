import { useState } from "react";
import type { Brief, Caption } from "../../shared/options";
import { load, save } from "../lib/storage";

export interface Draft {
  id: string;
  savedAt: number;
  brief: Brief;
  caption: Caption;
}

const MAX_DRAFTS = 50;

export function useDrafts() {
  const [drafts, setDrafts] = useState<Draft[]>(() => {
    const saved = load<unknown>("drafts", []);
    return Array.isArray(saved) ? (saved as Draft[]) : [];
  });

  /** Returns false when the browser could not store the change. */
  const store = (next: Draft[]) => {
    setDrafts(next);
    return save("drafts", next);
  };

  return {
    drafts,
    add: (brief: Brief, caption: Caption) =>
      store(
        [{ id: crypto.randomUUID(), savedAt: Date.now(), brief, caption }, ...drafts].slice(0, MAX_DRAFTS),
      ),
    remove: (id: string) => store(drafts.filter((draft) => draft.id !== id)),
    replaceAll: store,
  };
}
