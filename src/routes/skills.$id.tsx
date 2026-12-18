import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock } from "lucide-react";
import { getSkill, getPrompt } from "@/data/content";
import { useI18n } from "@/lib/i18n";
import { useFavorites } from "@/lib/favorites";
import { pageMeta } from "@/lib/seo";
import { PromptCard } from "@/components/site/PromptCard";
export const Route = createFileRoute("/skills/$id")({
  loader: ({ params }) => {
    const skill = getSkill(params.id);
    if (!skill) throw notFound();
    return skill;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageMeta(loaderData.name.en, loaderData.learn.en)
      : {
          meta: [
            { title: "Skill not found — Prompt Library" },
            { name: "robots", content: "noindex" },
          ],
        },
  notFoundComponent: MissingSkill,
  errorComponent: MissingSkill,
  component: SkillDetail,
});
function MissingSkill() {
  const { t } = useI18n();
  return (
    <main id="main" className="page-width section-space">
      <h1 className="font-display text-3xl text-deep">{t("notFound")}</h1>
      <Link to="/skills" className="btn-primary mt-5">
        {t("allSkills")}
      </Link>
    </main>
  );
}
function SkillDetail() {
  const skill = Route.useLoaderData();
  const { t, pick } = useI18n();
  const fav = useFavorites();
  const related = skill.promptIds.flatMap((id) => {
    const p = getPrompt(id);
    return p ? [p] : [];
  });
  return (
    <main id="main" className="page-width section-space">
      <Link to="/skills" className="text-link mb-8">
        <ArrowLeft className="size-4 rtl:-scale-x-100" />
        {t("allSkills")}
      </Link>
      <p className="eyebrow mb-4">{t("learn")}</p>
      <h1 className="font-display max-w-3xl text-4xl leading-tight text-deep sm:text-5xl">
        {pick(skill.name)}
      </h1>
      <p className="mt-5 max-w-2xl text-sm leading-8 text-muted-foreground">{pick(skill.learn)}</p>
      <div className="mt-5 flex gap-4 text-xs text-primary">
        <span>{t(skill.level)}</span>
        <span className="flex items-center gap-1.5">
          <Clock className="size-3" />
          {skill.minutes} {t("min")}
        </span>
      </div>
      <ol className="my-10 grid gap-5 md:grid-cols-3">
        {skill.steps.map((step, i) => (
          <li key={i} className="rounded-md border border-deep/10 bg-card p-6">
            <p className="eyebrow mb-5">
              {t("step")} 0{i + 1}
            </p>
            <h2 className="font-display text-xl leading-snug text-deep">{pick(step)}</h2>
          </li>
        ))}
      </ol>
      <h2 className="font-display mb-4 text-3xl text-deep">{t("relatedPrompts")}</h2>
      <p className="mb-8 text-sm text-muted-foreground">
        {t("howTo")}: {t("view")}, {t("copyPrompt")}, {t("apply")}.
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((p) => (
          <PromptCard key={p.id} p={p} fav={fav.has(p.id)} onFav={() => fav.toggle(p.id)} />
        ))}
      </div>
    </main>
  );
}
