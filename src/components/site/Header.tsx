import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Search, ArrowUpRight, Compass } from "lucide-react";
import { useI18n, type Key } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const navItems: { href: string; key: Key }[] = [
  { href: "#featured", key: "explore" },
  { href: "#categories", key: "categories" },
  { href: "#skills", key: "skills" },
  { href: "#latest", key: "latest" },
  { href: "#favorites", key: "favorites" },
];
export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      to="/"
      dir="ltr"
      aria-label="Prompt Atlas"
      className={cn(
        "inline-flex items-center gap-2.5",
        inverse ? "text-deep-foreground" : "text-deep",
      )}
    >
      <Compass className="size-[22px] text-primary" strokeWidth={1.7} />
      <span className="font-display text-[22px] font-bold tracking-[-0.06em]">
        prompt<span className="text-accent">.</span>
      </span>
      <span className="border-s border-current/25 ps-2.5 text-[9px] font-semibold tracking-[.18em] uppercase">
        ATLAS
      </span>
    </Link>
  );
}
export function LangSwitch() {
  const { lang, setLang } = useI18n();
  return (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex shrink-0 items-center rounded-md border border-border bg-card p-1 text-[11px] font-semibold text-foreground"
    >
      {(["en", "ar"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "min-h-8 min-w-9 rounded px-2 transition-colors",
            lang === l ? "bg-deep text-deep-foreground" : "hover:bg-secondary",
          )}
        >
          {l === "en" ? "EN" : "عربي"}
        </button>
      ))}
    </div>
  );
}
export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const links = (
    <>
      <Link to="/explore" onClick={() => setOpen(false)}>
        {t("explore")}
      </Link>
      <Link to="/" hash="categories" onClick={() => setOpen(false)}>
        {t("categories")}
      </Link>
      <Link to="/skills" onClick={() => setOpen(false)}>
        {t("skills")}
      </Link>
      <Link to="/" hash="latest" onClick={() => setOpen(false)}>
        {t("latest")}
      </Link>
      <Link to="/favorites" onClick={() => setOpen(false)}>
        {t("favorites")}
      </Link>
    </>
  );
  return (
    <header className="sticky top-0 z-40 border-b border-deep/10 bg-background/95 backdrop-blur-md">
      <div className="page-width flex h-[76px] items-center justify-between gap-3">
        <Logo />
        <nav
          aria-label={t("mainNav")}
          className="hidden items-center gap-6 text-xs font-medium text-foreground/80 [&>a:hover]:text-primary xl:flex"
        >
          {links}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/explore"
            aria-label={t("search")}
            className="hidden size-10 items-center justify-center text-deep sm:flex"
          >
            <Search className="size-[18px]" />
          </Link>
          <LangSwitch />
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={t("menu")}
            className="grid size-10 place-items-center rounded-md border border-border xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label={t("menu")}
          className="page-width grid border-t border-border pb-4 text-sm [&>a]:border-b [&>a]:border-border [&>a]:py-3 xl:hidden"
        >
          {links}
          <Link to="/explore" onClick={() => setOpen(false)}>
            {t("search")}
          </Link>
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  const { t, pick } = useI18n();
  return (
    <footer className="bg-deep text-deep-foreground">
      <div className="page-width grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo inverse />
          <p className="mt-5 max-w-sm text-sm leading-7 text-deep-foreground/75">
            {t("footerText")}
          </p>
          <span className="mt-5 inline-flex items-center gap-2 text-xs text-deep-foreground">
            <span className="size-1.5 rounded-full bg-accent" />
            {t("freeShort")}
          </span>
        </div>
        <nav
          aria-label={t("footerNav")}
          className="grid content-start gap-3 text-sm text-deep-foreground/75"
        >
          <p className="mb-2 text-xs font-semibold text-deep-foreground">{t("navigate")}</p>
          <Link to="/explore">{t("exploreLib")}</Link>
          <Link to="/skills">{t("skills")}</Link>
          <Link to="/favorites">{t("favorites")}</Link>
          <Link to="/about">{t("about")}</Link>
          <Link to="/contact">{t("contact")}</Link>
        </nav>
        <div>
          <p className="mb-5 text-xs font-semibold">{t("footerTag")}</p>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 border-b border-deep-foreground/40 pb-2 text-sm"
          >
            {t("exploreLib")}
            <ArrowUpRight className="size-4 rtl:-scale-x-100" />
          </Link>
          <div className="mt-7">
            <LangSwitch />
          </div>
        </div>
      </div>
      <div className="page-width flex flex-wrap justify-between gap-3 border-t border-deep-foreground/15 py-6 text-[11px] text-deep-foreground/60">
        <span>© 2026 Prompt Atlas</span>
        <span>{t("toolsNote")}</span>
      </div>
    </footer>
  );
}
