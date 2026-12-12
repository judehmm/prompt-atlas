import { createFileRoute } from "@tanstack/react-router";
import { skills } from "@/data/content";
import { useI18n } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { SkillCard } from "@/components/site/Sections";
export const Route=createFileRoute("/skills/")({head:()=>pageMeta("Practical AI Skills & Tutorials","Learn product photography, cinematic video, branding, website planning and more with free practical guides."),component:Skills});
function Skills(){const{t}=useI18n();return <main id="main" className="page-width section-space"><p className="eyebrow mb-4">{t("skillsEyebrow")}</p><h1 className="font-display text-4xl text-deep sm:text-5xl">{t("skillsTitle")}</h1><p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">{t("skillsSub")}</p><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{skills.map(skill=><SkillCard key={skill.id} skill={skill}/>)}</div></main>;}
