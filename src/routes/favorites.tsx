import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, ArrowRight } from "lucide-react";
import { prompts } from "@/data/content";
import { useI18n } from "@/lib/i18n";
import { useFavorites } from "@/lib/favorites";
import { pageMeta } from "@/lib/seo";
import { PromptCard } from "@/components/site/PromptCard";
export const Route=createFileRoute("/favorites")({head:()=>pageMeta("Your Favorites","Keep your favorite free AI prompts in one place, without signing up."),component:Favorites});
function Favorites(){const {t}=useI18n();const fav=useFavorites();const saved=prompts.filter(p=>fav.has(p.id));return <main id="main" className="page-width section-space min-h-[70vh]"><p className="eyebrow mb-4">{t("favorites")}</p><h1 className="font-display text-4xl text-deep sm:text-5xl">{t("favoritesTitle")}</h1><p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground">{t("favoritesSub")}</p>{saved.length?<div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{saved.map(p=><PromptCard key={p.id} p={p} fav onFav={()=>fav.toggle(p.id)}/>)}</div>:<div className="mt-10 rounded-lg border border-dashed border-deep/20 bg-secondary/40 p-10 text-center"><Bookmark className="mx-auto mb-4 size-7 text-primary"/><p className="text-sm text-muted-foreground">{t("favEmpty")}</p><Link to="/explore" className="btn-primary mt-6">{t("exploreLib")}<ArrowRight className="size-4 rtl:-scale-x-100"/></Link></div>}</main>;}
