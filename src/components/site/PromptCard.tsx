import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bookmark, Check, Copy, ArrowUpRight } from "lucide-react";
import { categories, type Prompt } from "@/data/content";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function useCopy() {
  const [done, setDone] = useState(false); const [error, setError] = useState(false);
  const copy = async (text: string) => {
    try { await navigator.clipboard.writeText(text); setDone(true); setError(false); setTimeout(() => setDone(false), 1800); }
    catch { setError(true); }
  };
  return { done, copy, error };
}
export function CopyButton({ text }: { text: string }) {
  const { t } = useI18n(); const { done, copy, error } = useCopy();
  return <div><button onClick={() => copy(text)} className="btn-outline w-full gap-2 text-xs" aria-label={t("copyPrompt")}>{done ? <Check className="size-4"/> : <Copy className="size-4"/>}<span aria-live="polite">{done ? t("copied") : t("copy")}</span></button>{error && <p role="alert" className="mt-2 text-xs text-destructive">{t("copyFailed")}</p>}</div>;
}
export function PromptCard({ p, fav, onFav, compact }: { p: Prompt; fav: boolean; onFav: () => void; compact?: boolean }) {
  const { t, pick } = useI18n(); const cat = categories.find(c => c.key === p.category);
  return <article className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-deep/10 bg-card transition-colors hover:border-primary/40">
    <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
      <Link to="/prompts/$id" params={{ id: p.id }} tabIndex={-1} aria-hidden="true"><img src={p.image} alt={pick(p.title)} loading="lazy" decoding="async" width={960} height={720} className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"/></Link>
      <span className="absolute start-3 top-3 rounded bg-card/95 px-2.5 py-1.5 text-[10px] font-medium text-deep">{p.tool}</span>
      <button onClick={onFav} aria-pressed={fav} aria-label={fav ? t("saved") : t("save")} className="absolute end-3 top-3 grid size-10 place-items-center rounded-md bg-card/95 text-deep hover:bg-secondary"><Bookmark className={cn("size-[17px]", fav && "fill-primary text-primary")}/></button>
      <span className="absolute start-3 bottom-3 rounded bg-deep/85 px-2 py-1 text-[9px] text-deep-foreground">{t(p.transformation ? "demonstration" : "samplePreview")}</span>
    </div>
    <div className="flex flex-1 flex-col p-5"><div className="mb-3 flex flex-wrap items-center gap-2 text-[10px]"><span className="font-semibold text-primary">{cat && pick(cat.name)}</span><span className="text-muted-foreground">/ {t(p.level)} / {t(p.language === "en" ? "english" : "arabic")}</span></div>
      <h3 className="font-display text-lg leading-snug text-deep"><Link to="/prompts/$id" params={{ id: p.id }}>{pick(p.title)}</Link></h3><p className="mt-2 flex-1 text-xs leading-6 text-muted-foreground">{pick(p.description)}</p>
      <div className="mt-5 grid grid-cols-[1fr_auto] items-center gap-3 border-t border-border pt-4"><Link to="/prompts/$id" params={{ id: p.id }} className="text-link py-2">{t("view")}<ArrowUpRight className="size-4 rtl:-scale-x-100"/></Link><CopyButton text={p.prompt}/></div>
    </div>
  </article>;
}
