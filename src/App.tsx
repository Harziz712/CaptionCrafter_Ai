import { useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { Toaster, toast } from "sonner";
import { CaptionSheet } from "./components/CaptionSheet";
import { Composer } from "./components/Composer";
import { DraftsPanel } from "./components/DraftsPanel";
import { useDrafts, type Draft } from "./hooks/useDrafts";
import { useStudio } from "./hooks/useStudio";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const studio = useStudio();
  const { drafts, add, remove, replaceAll } = useDrafts();
  const { dark, toggle } = useTheme();
  const sheetRef = useRef<HTMLElement>(null);

  const generate = async () => {
    const worked = await studio.generate();
    // On a phone the captions are below the form, so bring them into view.
    if (worked && window.matchMedia("(max-width: 1023px)").matches) {
      sheetRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const saveDraft = () => {
    if (add(studio.brief, studio.caption)) toast.success("Draft saved");
    else toast.error("Your browser is blocking storage, so this draft will be lost when you close the page.");
  };

  const removeDraft = (draft: Draft) => {
    const before = drafts;
    remove(draft.id);
    toast("Draft deleted", { action: { label: "Undo", onClick: () => replaceAll(before) } });
  };

  return (
    <div className="mx-auto flex min-h-dvh max-w-7xl flex-col px-5 sm:px-8">
      <header className="flex items-center justify-between py-5">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="" width={44} height={44} className="rounded-xl" />
          <span className="font-display text-xl font-semibold">CaptionCrafter</span>
        </div>
        <div className="flex items-center">
          <DraftsPanel
            drafts={drafts}
            onOpen={(draft) => studio.open(draft.brief, draft.caption)}
            onRemove={removeDraft}
          />
          <button
            type="button"
            onClick={toggle}
            aria-label={dark ? "Use light theme" : "Use dark theme"}
            className="grid size-11 place-items-center rounded-full hover:bg-sheet/60"
          >
            {dark ? <Sun aria-hidden="true" className="size-5" /> : <Moon aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </header>

      <main className="grid flex-1 gap-12 pt-6 pb-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16 lg:pt-10">
        <div>
          <h1 className="mb-8 max-w-[14ch] font-display text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl xl:text-7xl">
            Most people only read your first line
          </h1>
          <Composer studio={studio} onGenerate={generate} />
        </div>
        <CaptionSheet ref={sheetRef} studio={studio} onSave={saveDraft} />
      </main>

      <footer className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t-2 border-line py-6 text-soft">
        <p>AI can get facts wrong. Read your caption before you post it.</p>
        <a href="https://github.com/Harziz712" className="font-semibold underline underline-offset-4 hover:text-ink">
          Made by HarziizDev
        </a>
      </footer>

      <Toaster position="bottom-center" theme={dark ? "dark" : "light"} />
    </div>
  );
}
