import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Search, Sparkles } from "lucide-react";
import { categories, prompts, skills, tools, getSkill, searchPrompts } from "@/data/content";
import { useI18n } from "@/lib/i18n";
import { useFavorites } from "@/lib/favorites";
import { PromptCard, CopyButton } from "./PromptCard";
import { CompareSlider } from "./BeforeAfter";
import { SectionHead, CategoryGrid, SkillCard } from "./Sections";

export function Home() {
  const { t, pick } = useI18n();
  const fav = useFavorites();
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const spotlight =
    prompts.find((prompt) => prompt.featured && prompt.transformation) ??
    searchPrompts({})[0] ??
    prompts[0];
  if (!spotlight) return <main id="main" className="page-width section-space"><p>{t("noResults")}</p></main>;
  const spotlightCategory = categories.find((category) => category.key === spotlight.category);
  const pair = spotlight.transformation;
  const skill = getSkill(spotlight.skill);
  const featured = prompts
    .filter((prompt) => prompt.featured)
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt))
    .slice(0, 6);
  const latest = searchPrompts({}).slice(0, 3);
  const saved = prompts.filter((prompt) => fav.has(prompt.id));
  const quickCategories = categories.filter((category) =>
    ["image", "video", "design", "business"].includes(category.key),
  );

  return (
    <main id="main">
      <section className="home-hero page-width grid items-center gap-10 py-12 lg:grid-cols-[.95fr_1.05fr] lg:gap-14 lg:py-16">
        <div className="hero-copy relative z-10">
          <p className="eyebrow mb-5 flex items-center gap-2">
            <Sparkles className="size-4" />
            {t("heroEyebrow")}
          </p>
          <h1 className="font-display text-[43px] leading-[1.05] tracking-[-.06em] text-deep sm:text-[58px] xl:text-[68px]">
            <span className="block">{t("heroFirst")}</span>
            <span className="hero-title-accent mt-2 block">{t("heroSecond")}</span>
          </h1>
          <p className="mt-6 max-w-xl text-[15px] leading-7 text-muted-foreground">
            {t("heroSub")}
          </p>
          <form
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              navigate({ to: "/explore", search: q.trim() ? { q: q.trim() } : {} });
            }}
            className="hero-search mt-7 flex max-w-xl items-center gap-3 rounded-xl border border-deep/15 bg-card p-2 focus-within:ring-2 focus-within:ring-primary/25"
          >
            <Search className="ms-2 size-[18px] shrink-0 text-primary" />
            <label className="sr-only" htmlFor="hero-search">
              {t("search")}
            </label>
            <input
              id="hero-search"
              value={q}
              onChange={(event) => setQ(event.target.value)}
              placeholder={t("searchPh")}
              className="min-w-0 flex-1 bg-transparent text-xs outline-hidden placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              aria-label={t("search")}
              className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <ArrowRight className="size-4 rtl:-scale-x-100" />
            </button>
          </form>
          <div className="mt-5 flex flex-wrap gap-3"><Link to="/explore" className="btn-primary">{t("exploreLib")}<ArrowUpRight className="size-4 rtl:-scale-x-100"/></Link><Link to="/skills" className="btn-outline">{t("exploreSkills")}<ArrowRight className="size-4 rtl:-scale-x-100"/></Link></div>
          <div className="mt-5 flex flex-wrap gap-2">
            {quickCategories.map((category) => (
              <Link
                key={category.key}
                to="/explore"
                search={{ category: category.key }}
                className="quick-category"
                data-category={category.key}
              >
                <span className="quick-category-dot" />
                {pick(category.name)}
              </Link>
            ))}
          </div>
          <p className="mt-5 flex items-center gap-2 text-[11px] text-muted-foreground">
            <Check className="size-3.5 text-primary" />
            {t("free")}
          </p>
        </div>

        <article className="hero-spotlight" data-category={spotlight.category}>
          <div className="hero-spotlight-art">
            <Link
              to="/prompts/$id"
              params={{ id: spotlight.id }}
              aria-label={pick(spotlight.title)}
            >
              <img
                src={spotlight.image}
                alt={pick(spotlight.title)}
                width={960}
                height={720}
                fetchPriority="high"
                loading="eager"
              />
            </Link>
            {pair && <figure className="hero-original"><img src={pair.before} alt={t("initial")} width={960} height={720} loading="eager"/><figcaption>{t("initial")}</figcaption></figure>}
            <div className="hero-spotlight-ribbon">
              <span className="hero-spotlight-sparkle">
                <Sparkles className="size-4" />
              </span>
              <span>{t("demonstration")}</span>
              <span className="hero-spotlight-tool" dir="ltr">
                {spotlight.tool}
              </span>
            </div>
          </div>
          <div className="hero-spotlight-body">
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold">
              {spotlightCategory && (
                <span className="category-pill" data-category={spotlight.category}>
                  {pick(spotlightCategory.name)}
                </span>
              )}
              <span className="prompt-level-pill">{t(spotlight.level)}</span>
              <span className="text-muted-foreground">
                {t(spotlight.language === "en" ? "english" : "arabic")}
              </span>
            </div>
            <h2 className="mt-3 font-display text-2xl leading-tight text-deep sm:text-3xl">
              <Link to="/prompts/$id" params={{ id: spotlight.id }}>
                {pick(spotlight.title)}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {pick(spotlight.description)}
            </p>
            <div className="hero-prompt-excerpt" dir="ltr">
              <span>{t("promptPreview")}</span>
              <p>
                {spotlight.prompt.slice(0, 184).trim()}
                {spotlight.prompt.length > 184 ? "…" : ""}
              </p>
            </div>
            <div className="mt-4 grid grid-cols-[1fr_auto] gap-3">
              <CopyButton text={spotlight.prompt} className="hero-copy-button" />
              <Link
                to="/prompts/$id"
                params={{ id: spotlight.id }}
                aria-label={t("view")}
                className="hero-view-button"
              >
                <ArrowUpRight className="size-4 rtl:-scale-x-100" />
              </Link>
            </div>
          </div>
        </article>
      </section>

      <section id="featured" className="prompt-shelf section-space">
        <div className="page-width">
          <SectionHead eyebrow={t("featEyebrow")} title={t("featTitle")}>
            <Link to="/explore" className="text-link shrink-0">
              {t("seeAll")}
              <ArrowUpRight className="size-4 rtl:-scale-x-100" />
            </Link>
          </SectionHead>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {featured.map((prompt) => (
              <PromptCard
                key={prompt.id}
                p={prompt}
                fav={fav.has(prompt.id)}
                onFav={() => fav.toggle(prompt.id)}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="latest" className="page-width section-space">
        <SectionHead eyebrow={t("latestEyebrow")} title={t("latest")}>
          <Link to="/explore" className="text-link">
            {t("seeAll")}
            <ArrowUpRight className="size-4 rtl:-scale-x-100" />
          </Link>
        </SectionHead>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((prompt) => (
            <PromptCard
              key={prompt.id}
              p={prompt}
              fav={fav.has(prompt.id)}
              onFav={() => fav.toggle(prompt.id)}
            />
          ))}
        </div>
      </section>

      <section id="categories" className="page-width section-space">
        <SectionHead eyebrow={t("catEyebrow")} title={t("catTitle")} />
        <CategoryGrid />
      </section>

      {pair && (
        <section className="prompt-in-action section-space">
          <div className="page-width">
            <div className="grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr]">
              <div>
                <p className="eyebrow mb-4">{t("baEyebrow")}</p>
                <h2 className="font-display text-3xl leading-tight text-deep md:text-4xl">
                  {t("baTitle")}
                </h2>
                <h3 className="mt-6 text-sm font-semibold text-deep">{pick(spotlight.title)}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {pick(pair.explanation)}
                </p>
                <div className="mt-5 flex flex-wrap gap-2 text-[10px]">
                  <span className="tool-chip" dir="ltr">
                    {spotlight.tool}
                  </span>
                  {skill && (
                    <Link to="/skills/$id" params={{ id: skill.id }} className="skill-chip">
                      {pick(skill.name)}
                    </Link>
                  )}
                </div>
                <div className="mt-6 rounded-2xl border border-deep/10 bg-card p-4 shadow-soft">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="eyebrow">{t("promptUsed")}</span>
                    <CopyButton text={pair.promptUsed} />
                  </div>
                  <p dir="ltr" className="text-start font-mono text-[11px] leading-6">
                    {pair.promptUsed}
                  </p>
                </div>
                <Link to="/prompts/$id" params={{ id: spotlight.id }} className="text-link mt-5">
                  {t("view")}
                  <ArrowRight className="size-4 rtl:-scale-x-100" />
                </Link>
              </div>
              <figure>
                <CompareSlider transformation={pair} />
                <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-[10px] text-muted-foreground">
                  <span>{t("drag")}</span>
                  <span>{t("demonstration")}</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      )}

      <section id="skills" className="page-width section-space">
        <SectionHead eyebrow={t("skillsEyebrow")} title={t("skillsTitle")}>
          <Link to="/skills" className="text-link">
            {t("allSkills")}
            <ArrowUpRight className="size-4 rtl:-scale-x-100" />
          </Link>
        </SectionHead>
        <div className="grid gap-5 md:grid-cols-3">
          {skills.slice(0, 3).map((item) => (
            <SkillCard key={item.id} skill={item} />
          ))}
        </div>
      </section>

      <section id="favorites" className="page-width pb-14">
        <SectionHead eyebrow={t("favorites")} title={t("favoritesTitle")}>
          <Link to="/favorites" className="text-link">
            {t("favorites")}
            <ArrowRight className="size-4 rtl:-scale-x-100" />
          </Link>
        </SectionHead>
        {saved.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {saved.slice(0, 3).map((prompt) => (
              <PromptCard key={prompt.id} p={prompt} fav onFav={() => fav.toggle(prompt.id)} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-deep/20 bg-card/70 p-6 text-sm text-muted-foreground">
            {t("favEmpty")}
          </p>
        )}
      </section>

      <section className="tool-shelf section-space border-t border-deep/10">
        <div className="page-width">
          <SectionHead eyebrow={t("toolsEyebrow")} title={t("toolsTitle")} />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {tools.map((tool) => (
              <Link
                key={tool.name}
                to="/explore"
                search={{ tool: tool.name }}
                className="tool-tile group flex items-start justify-between gap-2 rounded-2xl border border-deep/10 bg-card p-5"
              >
                <div>
                  <h3 dir="ltr" className="text-start text-base font-semibold text-deep">
                    {tool.name}
                  </h3>
                  <p className="mt-2 text-[11px] text-muted-foreground">{pick(tool.use)}</p>
                </div>
                <ArrowUpRight className="size-4 shrink-0 text-primary transition-transform group-hover:-translate-y-1" />
              </Link>
            ))}
          </div>
          <p className="mt-4 text-[10px] text-muted-foreground">{t("toolsNote")}</p>
        </div>
      </section>
    </main>
  );
}
