import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { Search, X } from "lucide-react";
import { categories, tools, skills, searchPrompts } from "@/data/content";
import { useI18n } from "@/lib/i18n";
import { useFavorites } from "@/lib/favorites";
import { pageMeta } from "@/lib/seo";
import { PromptCard } from "@/components/site/PromptCard";

export const Route = createFileRoute("/explore")({
  validateSearch: z.object({ q: z.string().optional(), category: z.string().optional(), tool: z.string().optional(), skill: z.string().optional() }),
  head: () => pageMeta("Explore Free AI Prompts", "Search free AI prompts by title, category, tool and skill in English and Arabic."),
  component: Explore,
});
function Explore() {
  const f=Route.useSearch(); const navigate=Route.useNavigate(); const { t,pick }=useI18n(); const fav=useFavorites(); const results=searchPrompts(f);
  const set=(key:"q"|"category"|"tool"|"skill",value:string)=>navigate({to:".",search:prev=>({...prev,[key]:value||undefined}),replace:true});
  return <main id="main" className="page-width section-space min-h-[70vh]"><p className="eyebrow mb-4">{t("exploreLib")}</p><h1 className="font-display text-4xl leading-tight text-deep sm:text-5xl">{t("libraryTitle")}</h1><p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">{t("librarySub")}</p>
    <form role="search" onSubmit={e=>e.preventDefault()} className="mt-8 flex items-center gap-3 rounded-md border border-deep/20 bg-card p-4"><Search className="size-5 shrink-0 text-primary"/><label htmlFor="library-q" className="sr-only">{t("search")}</label><input id="library-q" value={f.q??""} onChange={e=>set("q",e.target.value)} placeholder={t("searchPh")} className="min-w-0 flex-1 bg-transparent text-sm outline-hidden"/>{f.q&&<button type="button" aria-label={t("clear")} onClick={()=>set("q","")}><X className="size-5"/></button>}</form>
    <div className="mt-4 grid gap-3 sm:grid-cols-3">{([{key:"category",label:"allCategories",items:categories.map(c=>({value:c.key,label:pick(c.name)}))},{key:"tool",label:"allTools",items:tools.map(t=>({value:t.name,label:t.name}))},{key:"skill",label:"allSkillFilter",items:skills.map(s=>({value:s.id,label:pick(s.name)}))}] as const).map(filter=><label key={filter.key} className="min-w-0"><span className="sr-only">{t(filter.label)}</span><select value={f[filter.key]??""} onChange={e=>set(filter.key,e.target.value)} className="min-h-12 w-full rounded-md border border-deep/15 bg-card px-4 text-xs text-foreground"><option value="">{t(filter.label)}</option>{filter.items.map(item=><option key={item.value} value={item.value}>{item.label}</option>)}</select></label>)}</div>
    <div className="my-7 flex items-center justify-between gap-3"><p aria-live="polite" className="text-xs text-muted-foreground">{results.length} {t("promptCount")}</p>{Object.values(f).some(Boolean)&&<Link to="/explore" search={{}} className="text-link"><X className="size-3"/>{t("clear")}</Link>}</div>
    {results.length?<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{results.map(p=><PromptCard key={p.id} p={p} fav={fav.has(p.id)} onFav={()=>fav.toggle(p.id)}/>)}</div>:<div className="rounded-md border border-dashed border-deep/20 p-12 text-center"><Search className="mx-auto mb-5 size-7 text-primary"/><p className="text-sm text-muted-foreground">{t("noResults")}</p><Link to="/explore" search={{}} className="text-link mt-6">{t("clear")}</Link></div>}
  </main>;
}
