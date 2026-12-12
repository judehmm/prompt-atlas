import { MoveHorizontal } from "lucide-react";
import { useState } from "react";
import { prompts, type Transformation } from "@/data/content";
import { useI18n } from "@/lib/i18n";

export function CompareSlider({ eager = false, transformation }: { eager?: boolean; transformation?: Transformation }) {
  const { t } = useI18n(); const [pos, setPos] = useState(50);
  const pair = transformation ?? prompts.find(p => p.transformation)?.transformation;
  if (!pair) return null;
  return <div dir="ltr" className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-lg border border-border bg-muted focus-within:ring-3 focus-within:ring-primary/50">
    <img src={pair.after} alt={t("improved")} width={960} height={720} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} className="absolute inset-0 size-full object-cover"/>
    <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100-pos}% 0 0)` }}><img src={pair.before} alt={t("initial")} width={960} height={720} loading={eager ? "eager" : "lazy"} className="size-full object-cover"/></div>
    <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-card" style={{ left: `${pos}%` }}><span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-card text-deep shadow-soft"><MoveHorizontal className="size-5"/></span></div>
    <span className="absolute bottom-4 left-4 rounded bg-card/95 px-3 py-1.5 text-[11px] font-medium text-deep">{t("initial")}</span><span className="absolute right-4 bottom-4 rounded bg-deep px-3 py-1.5 text-[11px] font-medium text-deep-foreground">{t("improved")}</span>
    <input type="range" min={0} max={100} value={pos} onChange={e => setPos(Number(e.target.value))} aria-label={`${t("initial")} / ${t("improved")}`} className="absolute inset-0 size-full cursor-ew-resize opacity-0"/>
  </div>;
}
