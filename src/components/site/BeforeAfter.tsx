import { MoveHorizontal } from "lucide-react";
import { useState } from "react";
import { images } from "@/data/content";
import { useI18n } from "@/lib/i18n";

export function CompareSlider({ eager }: { eager?: boolean }) {
  const { t } = useI18n();
  const [pos, setPos] = useState(50);
  return (
    <div dir="ltr" className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-2xl border border-border bg-muted shadow-lift">
      <img src={images.after} alt={t("improved")} width={960} height={720} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={images.before} alt={t("initial")} width={960} height={720} loading={eager ? "eager" : "lazy"} className="h-full w-full object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-card" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 left-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-border bg-card text-xs text-foreground shadow-soft"><MoveHorizontal className="size-4" /></div>
      </div>
      <span className="absolute bottom-3 left-3 rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-foreground">{t("initial")}</span>
      <span className="absolute right-3 bottom-3 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">{t("improved")}</span>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`${t("initial")} / ${t("improved")}`} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
    </div>
  );
}
