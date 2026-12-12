import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/site/InfoPage";
import { pageMeta } from "@/lib/seo";
export const Route=createFileRoute("/about")({head:()=>pageMeta("About","A free bilingual AI prompt library and practical learning platform for everyone."),component:()=> <InfoPage/>});
