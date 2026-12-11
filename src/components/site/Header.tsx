import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useI18n, type Key } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const navItems: { href: string; key: Key }[] = [
  { href: "#featured", key: "explore" },
  { href: "#categories", key: "categories" },
  { href: "#latest", key: "latest" },
  { href: "#skills", key: "skills" },
  { href: "#favorites", key: "favorites" },
];

export function Logo() {
  return (
    <a href="#top" dir="ltr" className="flex items-baseline gap-1.5 text-foreground" aria-label="Prompt Library">
      <span className="font-display text-lg tracking-[0.18em]">PROMPT</span>
      <span className="text-[11px] font-medium tracking-[0.32em] text-muted-foreground">LIBRARY</span>
    </a>
  );
}

export function LangSwitch() {
  const { lang, setLang } = useI18n();
  return (
    <div role="group" aria-label="Language" className="flex rounded-full border border-border bg-card p-0.5 text-xs font-medium">
      {(["en", "ar"] as const).map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
          className={cn("rounded-full px-3 py-1.5 transition-colors", lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
          {l === "en" ? "EN" : "عربي"}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navItems.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{t(n.key)}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitch />
          <button className="grid size-9 place-items-center rounded-full border border-border lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t("menu")}>
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-border bg-background px-5 py-3 lg:hidden">
          {navItems.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-border/60 py-3 text-base text-foreground last:border-0">{t(n.key)}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
