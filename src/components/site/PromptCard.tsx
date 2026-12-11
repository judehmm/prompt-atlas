import { useState } from "react";
import { Bookmark, Check, Copy, ArrowUpRight } from "lucide-react";
import { categories, type Prompt } from "@/data/content";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export function useCopy() {
  const [done, setDone] = useState(false);
  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  };
  return { done, copy };
}

export function PromptCard({ p, fav, onFav, compact }: { p: Prompt; fav: boolean; onFav: () => void; compact?: boolean }) {
  const { t, pick } = useI18n();
  const { done, copy } = useCopy();
  const [open, setOpen] = useState(false);
  const cat = categories.find((c) => c.key === p.category);
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow duration-300 hover:shadow-lift">
      <div className={cn("relative overflow-hidden bg-muted", compact ? "aspect-[16/10]" : "aspect-[4/3]")}>
        <img src={p.image} alt={pick(p.title)} loading="lazy" decoding="async" width={960} height={720}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        <button onClick={onFav} aria-pressed={fav} aria-label={t("save")}
          className="absolute end-3 top-3 grid size-9 place-items-center rounded-full bg-card/90 text-foreground backdrop-blur-sm transition-colors hover:bg-card">
          <Bookmark className={cn("size-4", fav && "fill-primary text-primary")} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-accent px-2.5 py-1 font-medium text-accent-foreground">{cat && pick(cat.name)}</span>
          <span className="rounded-full border border-border px-2.5 py-1 text-muted-foreground">{p.tool}</span>
          <span className="text-muted-foreground">· {t(p.level)}</span>
        </div>
        <h3 className="font-display text-xl leading-snug text-foreground">{pick(p.title)}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{pick(p.description)}</p>
        <div className="mt-5 flex items-center gap-2">
          <button onClick={() => setOpen(true)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            {t("view")} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
          </button>
          <button onClick={() => copy(p.prompt)} aria-label={t("copy")}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary">
            {done ? <Check className="size-4" /> : <Copy className="size-4" />}
            <span>{done ? t("copied") : t("copy")}</span>
          </button>
        </div>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg rounded-2xl">
          <DialogTitle className="font-display text-2xl font-normal">{pick(p.title)}</DialogTitle>
          <DialogDescription>{pick(p.description)}</DialogDescription>
          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
            <span>{t("tool")}: {p.tool}</span><span>· {t(p.level)}</span>
          </div>
          <pre dir="ltr" className="whitespace-pre-wrap rounded-xl bg-secondary p-4 text-start font-mono text-[13px] leading-relaxed text-foreground">{p.prompt}</pre>
          <button onClick={() => copy(p.prompt)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            {done ? <Check className="size-4" /> : <Copy className="size-4" />}{done ? t("copied") : t("copy")}
          </button>
        </DialogContent>
      </Dialog>
    </article>
  );
}
