import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Bookmark } from "lucide-react";
import { getPrompt, getCategory, getSkill, prompts } from "@/data/content";
import { useI18n } from "@/lib/i18n";
import { useFavorites } from "@/lib/favorites";
import { pageMeta } from "@/lib/seo";
import { CopyButton, PromptCard } from "@/components/site/PromptCard";
import { CompareSlider } from "@/components/site/BeforeAfter";
import { cn } from "@/lib/utils";
export const Route = createFileRoute("/prompts/$id")({
  loader: ({ params }) => {
    const p = getPrompt(params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageMeta(loaderData.title.en, loaderData.description.en)
      : {
          meta: [
            { title: "Prompt not found — Prompt Library" },
            { name: "robots", content: "noindex" },
          ],
        },
  notFoundComponent: MissingPrompt,
  errorComponent: ({ error }) => (
    <div className="page-width section-space">
      <p>{error instanceof Error ? error.message : "Unable to load prompt"}</p>
      <Link to="/explore">Prompt Library</Link>
    </div>
  ),
  component: PromptDetail,
});
function MissingPrompt() {
  const { t } = useI18n();
  return (
    <main id="main" className="page-width section-space">
      <h1 className="font-display text-4xl text-deep">{t("notFound")}</h1>
      <Link to="/explore" className="btn-primary mt-6">
        {t("backLibrary")}
      </Link>
    </main>
  );
}
function PromptDetail() {
  const p = Route.useLoaderData();
  const { t, pick } = useI18n();
  const fav = useFavorites();
  const cat = getCategory(p.category);
  const skill = getSkill(p.skill);
  const related = prompts
    .filter((r) => r.id !== p.id && (r.category === p.category || r.skill === p.skill))
    .slice(0, 3);
  return (
    <main id="main" className="page-width section-space">
      <Link to="/explore" className="text-link mb-8">
        <ArrowLeft className="size-4 rtl:-scale-x-100" />
        {t("backLibrary")}
      </Link>
      <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <p className="eyebrow mb-4">{cat && pick(cat.name)}</p>
          <h1 className="font-display text-4xl leading-tight text-deep sm:text-5xl">
            {pick(p.title)}
          </h1>
          <p className="mt-5 text-base leading-8 text-muted-foreground">{pick(p.description)}</p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            <span className="rounded bg-secondary px-3 py-2 text-deep">{p.tool}</span>
            <span className="rounded border border-border px-3 py-2">{t(p.level)}</span>
            <span className="rounded border border-border px-3 py-2">
              {t("language")}: {t(p.language === "en" ? "english" : "arabic")}
            </span>
          </div>
          <button
            onClick={() => fav.toggle(p.id)}
            aria-pressed={fav.has(p.id)}
            className="btn-outline mt-5"
          >
            <Bookmark className={cn("size-4", fav.has(p.id) && "fill-primary text-primary")} />
            {t(fav.has(p.id) ? "saved" : "save")}
          </button>
        </div>
        <figure>
          <img
            src={p.image}
            alt={pick(p.title)}
            width={960}
            height={720}
            loading="eager"
            className="aspect-[4/3] w-full rounded-lg object-cover"
          />
          <figcaption className="mt-3 text-[10px] text-muted-foreground">
            {t(p.transformation ? "demonstration" : "samplePreview")}
          </figcaption>
        </figure>
      </div>
      <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
        <div className="space-y-10">
          <section>
            <h2 className="font-display text-2xl text-deep">{t("whatDoes")}</h2>
            <p className="mt-4 text-sm leading-8 text-muted-foreground">{pick(p.whatItDoes)}</p>
          </section>
          {skill && (
            <section className="rounded-md bg-secondary/60 p-6">
              <p className="eyebrow mb-3">{t("skill")}</p>
              <Link
                to="/skills/$id"
                params={{ id: skill.id }}
                className="font-display text-xl text-deep"
              >
                {pick(skill.name)}
              </Link>
              <p className="mt-3 text-xs leading-7 text-muted-foreground">{pick(skill.learn)}</p>
            </section>
          )}
          <section>
            <h2 className="font-display mb-5 text-2xl text-deep">{t("baEyebrow")}</h2>
            {p.transformation ? (
              <>
                <CompareSlider transformation={p.transformation} />
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {pick(p.transformation.explanation)}
                </p>
                <p className="mt-3 text-[10px] text-muted-foreground">{t("demonstration")}</p>
                <details className="mt-4 rounded border border-border p-4">
                  <summary className="text-xs text-primary">{t("promptUsed")}</summary>
                  <p
                    dir="ltr"
                    className="mt-4 whitespace-pre-wrap text-start font-mono text-xs leading-6"
                  >
                    {p.transformation.promptUsed}
                  </p>
                </details>
              </>
            ) : (
              <p className="rounded-md border border-dashed border-border p-6 text-sm leading-7 text-muted-foreground">
                {t("noComparison")}
              </p>
            )}
          </section>
          <section>
            <h2 className="font-display text-2xl text-deep">{t("howTo")}</h2>
            <ol className="mt-5 space-y-4">
              {p.howTo.map((step, i) => (
                <li key={i} className="flex gap-4 text-sm leading-7">
                  <span className="grid size-8 shrink-0 place-items-center rounded bg-secondary font-mono text-xs text-primary">
                    {i + 1}
                  </span>
                  {pick(step)}
                </li>
              ))}
            </ol>
          </section>
        </div>
        <div className="min-w-0">
          <section className="rounded-lg border border-deep/15 bg-card p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl text-deep">{t("fullPrompt")}</h2>
              <CopyButton text={p.prompt} />
            </div>
            <pre
              dir={p.language === "ar" ? "rtl" : "ltr"}
              className="whitespace-pre-wrap break-words rounded-md bg-background p-5 text-start font-mono text-xs leading-7 text-foreground"
            >
              {p.prompt}
            </pre>
          </section>
          {p.variations && (
            <section className="mt-6">
              <h2 className="font-display mb-5 text-2xl text-deep">{t("variations")}</h2>
              {(["beginner", "professional", "advanced"] as const).map((key) => (
                <details key={key} className="mb-3 rounded-md border border-border bg-card p-5">
                  <summary className="cursor-pointer text-sm font-semibold text-deep">
                    {t(key)}
                  </summary>
                  <p
                    dir="ltr"
                    className="my-4 whitespace-pre-wrap text-start font-mono text-xs leading-7"
                  >
                    {p.variations![key]}
                  </p>
                  <CopyButton text={p.variations![key]} />
                </details>
              ))}
            </section>
          )}
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display mb-8 text-3xl text-deep">{t("related")}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <PromptCard key={p.id} p={p} fav={fav.has(p.id)} onFav={() => fav.toggle(p.id)} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
