import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
export function InfoPage({ contact=false }: { contact?: boolean }){const{t}=useI18n();return <main id="main" className="page-width section-space min-h-[65vh]"><p className="eyebrow mb-4">{t(contact?"contact":"about")}</p><h1 className="font-display max-w-3xl text-4xl leading-tight text-deep sm:text-5xl">{t(contact?"contactTitle":"aboutTitle")}</h1><p className="mt-7 max-w-2xl text-base leading-9 text-muted-foreground">{t(contact?"contactPending":"aboutBody")}</p><p className="mt-7 text-sm text-primary">{t("free")}</p><Link to="/explore" className="btn-primary mt-8">{t("exploreLib")}<ArrowRight className="size-4 rtl:-scale-x-100"/></Link></main>;}
