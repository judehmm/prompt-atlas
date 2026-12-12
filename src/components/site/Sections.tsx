import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { categories, countByCategory, type Skill } from "@/data/content";
import { useI18n } from "@/lib/i18n";
import { CategoryIcon } from "./icons";
import type { ReactNode } from "react";
export function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="eyebrow mb-3">{eyebrow}</p><h2 className="font-display max-w-2xl text-3xl leading-tight text-deep md:text-[36px]">{title}</h2></div>{children}</div>;
}
export function CategoryGrid() {
  const { pick, t } = useI18n();
  return <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{categories.map((c,i) => <Link key={c.key} to="/explore" search={{ category: c.key }} className="group flex min-w-0 flex-col rounded-md border border-deep/10 bg-card p-5 transition-colors hover:border-primary hover:bg-secondary/50">
    <div className="mb-5 flex items-start justify-between"><CategoryIcon k={c.key} className={i===2 ? "size-8 text-accent" : "size-8 text-primary"}/><ArrowUpRight className="size-4 text-muted-foreground/60 transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100"/></div><h3 className="min-h-10 text-[13px] font-semibold leading-5 text-deep">{pick(c.name)}</h3><p className="mt-2 flex-1 text-[11px] leading-5 text-muted-foreground">{pick(c.description)}</p><p className="mt-4 text-[10px] font-medium text-primary">{countByCategory(c.key)} {t("promptCount")}</p>
  </Link>)}</div>;
}
export function SkillCard({ skill }: { skill: Skill }) {
  const { pick, t } = useI18n();
  return <article className="flex flex-col rounded-lg border border-deep/10 bg-card p-6"><div className="mb-6 flex items-center justify-between gap-3 text-[10px] text-muted-foreground"><span className="rounded bg-secondary px-2.5 py-1.5 text-deep">{t(skill.level)}</span><span className="flex items-center gap-1"><Clock className="size-3"/>{skill.minutes} {t("min")}</span></div><h3 className="font-display text-xl leading-snug text-deep">{pick(skill.name)}</h3><p className="mt-3 text-xs leading-6 text-muted-foreground">{pick(skill.learn)}</p><ol className="my-6 flex-1 space-y-3">{skill.steps.map((step,i)=><li key={i} className="flex gap-3 text-xs leading-5"><span className="font-mono text-primary">0{i+1}</span>{pick(step)}</li>)}</ol><Link to="/skills/$id" params={{id:skill.id}} className="text-link border-t border-border pt-4">{t("startLearning")}<ArrowRight className="size-4 rtl:-scale-x-100"/></Link></article>;
}
