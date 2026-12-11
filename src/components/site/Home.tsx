import { useMemo, useState, type ReactNode } from "react";
import { ArrowRight, Clock, Search, Sparkles, X } from "lucide-react";
import { categories, prompts, showcasePrompt, tools, tutorials, type CategoryKey } from "@/data/content";
import { useI18n } from "@/lib/i18n";
import { useFavorites } from "@/lib/favorites";
import { cn } from "@/lib/utils";
import { Header, Logo, navItems } from "./Header";
import { CategoryIcon } from "./icons";
import { PromptCard, useCopy } from "./PromptCard";
import { CompareSlider } from "./BeforeAfter";

function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="mb-3 text-xs font-medium tracking-[0.2em] text-primary uppercase">{eyebrow}</p>
        <h2 className="font-display text-3xl leading-tight text-foreground md:text-[2.6rem]">{title}</h2>
      </div>
      {children}
    </div>
  );
}

export function Home() {
  const { t, pick } = useI18n();
  const fav = useFavorites();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<CategoryKey | null>(null);
  const { done, copy } = useCopy();

  const latest = useMemo(() => {
    const s = q.trim().toLowerCase();
    return [...prompts]
      .sort((a, b) => b.addedAt.localeCompare(a.addedAt))
      .filter((p) => !cat || p.category === cat)
      .filter((p) => !s || [p.title.en, p.title.ar, p.description.en, p.description.ar, p.tool, p.prompt].some((x) => x.toLowerCase().includes(s)));
  }, [q, cat]);

  const goLatest = () => document.getElementById("latest")?.scrollIntoView({ behavior: "smooth" });
  const favorites = prompts.filter((p) => fav.has(p.id));

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-background">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-3">Skip</a>
      <Header />
      <main id="main">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="hero-wash pointer-events-none absolute inset-0" />
          <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pt-16 pb-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:px-8 lg:pt-24 lg:pb-28">
            <div>
              <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs text-muted-foreground">
                <Sparkles className="size-3.5 text-primary" /> {t("free")}
              </p>
              <h1 className="font-display text-[2.6rem] leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-[4.2rem]">{t("heroTitle")}</h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{t("heroSub")}</p>
              <form role="search" onSubmit={(e) => { e.preventDefault(); goLatest(); }}
                className="mt-9 flex max-w-xl items-center gap-2 rounded-full border border-border bg-card p-1.5 shadow-soft focus-within:ring-3 focus-within:ring-ring/40">
                <Search className="ms-3 size-5 shrink-0 text-muted-foreground" />
                <label htmlFor="q" className="sr-only">{t("search")}</label>
                <input id="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("searchPh")}
                  className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] text-foreground outline-hidden placeholder:text-muted-foreground" />
                <button type="submit" className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90">{t("search")}</button>
              </form>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a href="#featured" className="inline-flex items-center gap-2 rounded-full border border-foreground/80 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-background">
                  {t("exploreLib")} <ArrowRight className="size-4 rtl:-scale-x-100" />
                </a>
                <span className="text-sm text-muted-foreground">{t("freeShort")} · EN / عربي</span>
              </div>
            </div>
            <figure className="relative">
              <CompareSlider eager />
              <figcaption className="mt-4 flex items-start gap-3 rounded-xl border border-border bg-card/80 p-4 text-sm text-muted-foreground backdrop-blur-sm">
                <span className="mt-0.5 shrink-0 text-xs font-medium tracking-widest text-primary uppercase">{t("promptUsed")}</span>
                <span dir="ltr" className="line-clamp-2 text-start font-mono text-xs">{showcasePrompt}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Categories */}
        <section id="categories" className="scroll-mt-20 border-t border-border/70 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHead eyebrow={t("catEyebrow")} title={t("catTitle")} />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {categories.map((c, i) => (
                <button key={c.key} onClick={() => { setCat(c.key); goLatest(); }}
                  className="group flex flex-col items-start rounded-2xl border border-border bg-card p-6 text-start shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift">
                  <span className={cn("mb-6 grid size-12 place-items-center rounded-xl", i % 2 ? "bg-ice text-ice-foreground" : "bg-accent text-accent-foreground")}>
                    <CategoryIcon k={c.key} className="size-6" />
                  </span>
                  <span className="font-display text-lg leading-snug text-foreground">{pick(c.name)}</span>
                  <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{pick(c.description)}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured */}
        <section id="featured" className="scroll-mt-20 bg-secondary/60 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHead eyebrow={t("featEyebrow")} title={t("featTitle")} />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {prompts.filter((p) => p.featured).map((p) => (
                <PromptCard key={p.id} p={p} fav={fav.has(p.id)} onFav={() => fav.toggle(p.id)} />
              ))}
            </div>
          </div>
        </section>

        {/* Before & After */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:px-8">
            <div>
              <p className="mb-3 text-xs font-medium tracking-[0.2em] text-primary uppercase">{t("baEyebrow")}</p>
              <h2 className="font-display text-3xl leading-tight text-foreground md:text-[2.6rem]">{t("baTitle")}</h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">{t("baText")}</p>
              <div className="mt-8 rounded-2xl border border-border bg-card p-5 shadow-soft">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-medium tracking-widest text-muted-foreground uppercase">{t("promptUsed")}</span>
                  <button onClick={() => copy(showcasePrompt)} className="rounded-full border border-border px-3 py-1 text-xs hover:bg-secondary">{done ? t("copied") : t("copy")}</button>
                </div>
                <p dir="ltr" className="text-start font-mono text-[13px] leading-relaxed text-foreground">{showcasePrompt}</p>
              </div>
            </div>
            <CompareSlider />
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-20 border-t border-border/70 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHead eyebrow={t("skillsEyebrow")} title={t("skillsTitle")} />
            <div className="grid gap-6 md:grid-cols-3">
              {tutorials.map((tu) => (
                <article key={tu.id} className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-soft">
                  <div className="mb-6 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="rounded-full bg-ice px-2.5 py-1 font-medium text-ice-foreground">{t(tu.level)}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock className="size-3.5" />{tu.minutes} {t("min")}</span>
                  </div>
                  <h3 className="font-display text-2xl leading-snug text-foreground">{pick(tu.title)}</h3>
                  <ol className="mt-6 space-y-4">
                    {tu.steps.map((s, i) => (
                      <li key={i} className="flex items-center gap-4 text-sm text-foreground">
                        <span className="grid size-7 shrink-0 place-items-center rounded-full border border-border font-display text-sm text-primary">{i + 1}</span>
                        {pick(s)}
                      </li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Latest */}
        <section id="latest" className="scroll-mt-20 bg-secondary/60 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHead eyebrow={t("latestEyebrow")} title={q ? `${t("results")} “${q}”` : t("latest")}>
              {(q || cat) && (
                <button onClick={() => { setQ(""); setCat(null); }} className="inline-flex items-center gap-1.5 self-start rounded-full border border-border bg-card px-4 py-2 text-sm hover:bg-secondary">
                  <X className="size-4" />{t("clear")}
                </button>
              )}
            </SectionHead>
            <div className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1" role="tablist" aria-label={t("categories")}>
              {[null, ...categories.map((c) => c.key)].map((k) => {
                const c = categories.find((x) => x.key === k);
                return (
                  <button key={k ?? "all"} role="tab" aria-selected={cat === k} onClick={() => setCat(k)}
                    className={cn("shrink-0 rounded-full border px-4 py-2 text-sm transition-colors", cat === k ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground")}>
                    {c ? pick(c.name) : t("all")}
                  </button>
                );
              })}
            </div>
            {latest.length ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {latest.map((p) => <PromptCard key={p.id} p={p} compact fav={fav.has(p.id)} onFav={() => fav.toggle(p.id)} />)}
              </div>
            ) : (
              <p className="rounded-2xl border border-dashed border-border bg-card p-10 text-center text-muted-foreground">{t("noResults")}</p>
            )}
          </div>
        </section>

        {/* Favorites */}
        <section id="favorites" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHead eyebrow={t("favorites")} title={t("favorites")} />
            {favorites.length ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {favorites.map((p) => <PromptCard key={p.id} p={p} compact fav onFav={() => fav.toggle(p.id)} />)}
              </div>
            ) : (
              <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">{t("favEmpty")}</p>
            )}
          </div>
        </section>

        {/* Tools */}
        <section className="border-t border-border/70 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <SectionHead eyebrow={t("toolsEyebrow")} title={t("toolsTitle")} />
            <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
              {tools.map((tl) => (
                <li key={tl.name} className="bg-card p-6">
                  <p className="font-display text-2xl text-foreground">{tl.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{tl.maker}</p>
                  <p className="mt-4 text-sm text-foreground/80">{pick(tl.use)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.4fr_1fr_1.4fr_1fr] lg:px-8">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{t("footerText")}</p>
            <p className="mt-5 inline-flex rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">{t("free")}</p>
          </div>
          <FooterCol title={t("navigate")}>{navItems.map((n) => <a key={n.href} href={n.href}>{t(n.key)}</a>)}</FooterCol>
          <FooterCol title={t("categories")} grid>{categories.map((c) => <button key={c.key} className="text-start" onClick={() => { setCat(c.key); goLatest(); }}>{pick(c.name)}</button>)}</FooterCol>
          <FooterCol title="Prompt Library"><a href="#top">{t("about")}</a><a href="mailto:hello@promptlibrary.example">{t("contact")}</a></FooterCol>
        </div>
        <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">© 2026 Prompt Library · {t("freeShort")}</div>
      </footer>
    </div>
  );
}

function FooterCol({ title, children, grid }: { title: string; children: ReactNode; grid?: boolean }) {
  return (
    <div>
      <p className="mb-4 text-xs font-medium tracking-widest text-foreground uppercase">{title}</p>
      <div className={cn("flex flex-col gap-2.5 text-sm text-muted-foreground [&>*:hover]:text-foreground", grid && "grid grid-cols-1")}>{children}</div>
    </div>
  );
}
