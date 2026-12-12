import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bookmark, Check, Copy, ArrowUpRight } from "lucide-react";
import { categories, type Prompt } from "@/data/content";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function useCopy() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setError(false);
      setTimeout(() => setDone(false), 1800);
    } catch {
      setError(true);
    }
  };
  return { done, copy, error };
}

export function CopyButton({ text, className }: { text: string; className?: string }) {
  const { t } = useI18n();
  const { done, copy, error } = useCopy();
  return (
    <div className="min-w-0">
      <button
        onClick={() => copy(text)}
        className={cn("btn-outline w-full gap-2 text-xs", className)}
        aria-label={t("copyPrompt")}
      >
        {done ? <Check className="size-4" /> : <Copy className="size-4" />}
        <span aria-live="polite">{done ? t("copied") : t("copy")}</span>
      </button>
      {error && (
        <p role="alert" className="mt-2 text-xs text-destructive">
          {t("copyFailed")}
        </p>
      )}
    </div>
  );
}

export function PromptCard({
  p,
  fav,
  onFav,
  compact,
}: {
  p: Prompt;
  fav: boolean;
  onFav: () => void;
  compact?: boolean;
}) {
  const { t, pick } = useI18n();
  const cat = categories.find((category) => category.key === p.category);
  const excerpt = p.prompt.slice(0, compact ? 132 : 188).trim();
  return (
    <article className="prompt-card group flex min-w-0 flex-col" data-category={p.category}>
      <div className="prompt-card-art relative overflow-hidden">
        <Link to="/prompts/$id" params={{ id: p.id }} tabIndex={-1} aria-hidden="true">
          <img
            src={p.image}
            alt={pick(p.title)}
            loading="lazy"
            decoding="async"
            width={960}
            height={720}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.045]"
          />
        </Link>
        <div className="prompt-art-topline">
          {cat && (
            <span className="category-pill" data-category={p.category}>
              {pick(cat.name)}
            </span>
          )}
          <button
            onClick={onFav}
            aria-pressed={fav}
            aria-label={fav ? t("saved") : t("save")}
            className="prompt-favorite-button"
          >
            <Bookmark className={cn("size-[17px]", fav && "fill-current")} />
          </button>
        </div>
        <div className="prompt-art-footer">
          <span className="prompt-tool-badge" dir="ltr">
            {p.tool}
          </span>
          <span className="prompt-preview-badge">
            {t(p.transformation ? "demonstration" : "samplePreview")}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-[10px]">
          <span className="prompt-level-pill">{t(p.level)}</span>
          <span className="text-muted-foreground">
            {t(p.language === "en" ? "english" : "arabic")}
          </span>
        </div>
        <h3 className="font-display text-xl leading-snug text-deep">
          <Link to="/prompts/$id" params={{ id: p.id }}>
            {pick(p.title)}
          </Link>
        </h3>
        <p className="mt-2 min-h-12 text-xs leading-6 text-muted-foreground">
          {pick(p.description)}
        </p>
        <div className="prompt-card-excerpt mt-5" dir="ltr">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span>{t("promptPreview")}</span>
            <span className="prompt-code-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
          <p>
            {excerpt}
            {p.prompt.length > excerpt.length ? "…" : ""}
          </p>
        </div>
        <div className="mt-5 grid grid-cols-[1fr_auto] items-center gap-3 border-t border-border/70 pt-4">
          <Link to="/prompts/$id" params={{ id: p.id }} className="text-link py-2">
            {t("view")}
            <ArrowUpRight className="size-4 rtl:-scale-x-100" />
          </Link>
          <CopyButton text={p.prompt} className="prompt-copy-button" />
        </div>
      </div>
    </article>
  );
}
