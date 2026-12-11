import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang, L } from "@/data/content";

const dict = {
  explore: { en: "Explore", ar: "استكشف" },
  categories: { en: "Categories", ar: "التصنيفات" },
  latest: { en: "Latest Prompts", ar: "أحدث البرومبتات" },
  skills: { en: "Skills & Tutorials", ar: "المهارات والدروس" },
  favorites: { en: "Favorites", ar: "المفضلة" },
  heroTitle: { en: "Create Better with the Right Prompt.", ar: "اصنع نتائج أفضل باستخدام البرومبت المناسب." },
  heroSub: { en: "Discover powerful prompts, learn practical AI skills, and turn your ideas into real results.", ar: "اكتشف برومبتات قوية، وتعلّم مهارات عملية في الذكاء الاصطناعي، وحوّل أفكارك إلى نتائج حقيقية." },
  searchPh: { en: "Search prompts, e.g. product photo, landing page…", ar: "ابحث عن برومبت، مثل: صورة منتج، صفحة هبوط…" },
  search: { en: "Search", ar: "بحث" },
  exploreLib: { en: "Explore Library", ar: "تصفّح المكتبة" },
  free: { en: "The entire library is free — no subscriptions, no paywalls.", ar: "المكتبة كاملة مجانية — بلا اشتراكات ولا قيود." },
  freeShort: { en: "100% free", ar: "مجاني بالكامل" },
  initial: { en: "Initial", ar: "الأصل" },
  improved: { en: "Improved", ar: "بعد التحسين" },
  catEyebrow: { en: "Explore categories", ar: "استكشف التصنيفات" },
  catTitle: { en: "Find prompts for what you want to make", ar: "اعثر على البرومبت المناسب لما تريد صنعه" },
  featEyebrow: { en: "Featured", ar: "مختارات" },
  featTitle: { en: "Hand-picked prompts to start with", ar: "برومبتات مختارة لتبدأ بها" },
  view: { en: "View Prompt", ar: "عرض البرومبت" },
  copy: { en: "Copy", ar: "نسخ" },
  copied: { en: "Copied", ar: "تم النسخ" },
  baEyebrow: { en: "Before & After", ar: "قبل وبعد" },
  baTitle: { en: "One prompt, one photo, a different result", ar: "برومبت واحد، صورة واحدة، نتيجة مختلفة" },
  baText: { en: "The same everyday snapshot was given to an image model with the prompt below. Drag the handle to compare.", ar: "أُعطيت الصورة العادية نفسها لنموذج صور مع البرومبت أدناه. اسحب المقبض للمقارنة." },
  promptUsed: { en: "Prompt used", ar: "البرومبت المستخدم" },
  skillsEyebrow: { en: "Learn", ar: "تعلّم" },
  skillsTitle: { en: "Practical skills, step by step", ar: "مهارات عملية خطوة بخطوة" },
  min: { en: "min read", ar: "دقائق قراءة" },
  latestEyebrow: { en: "Recently added", ar: "أضيف حديثًا" },
  results: { en: "Results for", ar: "نتائج البحث عن" },
  noResults: { en: "No prompts match yet. Try another word or category.", ar: "لا توجد نتائج بعد. جرّب كلمة أو تصنيفًا آخر." },
  all: { en: "All", ar: "الكل" },
  clear: { en: "Clear", ar: "مسح" },
  toolsEyebrow: { en: "Popular AI tools", ar: "أدوات ذكاء اصطناعي شائعة" },
  toolsTitle: { en: "Prompts written for the tools you use", ar: "برومبتات مكتوبة للأدوات التي تستخدمها" },
  favEmpty: { en: "Tap the bookmark on any prompt to save it here.", ar: "اضغط على علامة الحفظ في أي برومبت ليظهر هنا." },
  about: { en: "About", ar: "من نحن" },
  contact: { en: "Contact", ar: "تواصل معنا" },
  footerText: { en: "A free, bilingual library of AI prompts and practical skills for everyone — beginners and professionals alike.", ar: "مكتبة مجانية ثنائية اللغة للبرومبتات ومهارات الذكاء الاصطناعي للجميع، من المبتدئين إلى المحترفين." },
  navigate: { en: "Navigate", ar: "التنقل" },
  close: { en: "Close", ar: "إغلاق" },
  menu: { en: "Menu", ar: "القائمة" },
  tool: { en: "Tool", ar: "الأداة" },
  beginner: { en: "Beginner", ar: "مبتدئ" },
  intermediate: { en: "Intermediate", ar: "متوسط" },
  advanced: { en: "Advanced", ar: "متقدم" },
  save: { en: "Save to favorites", ar: "أضف إلى المفضلة" },
} satisfies Record<string, L>;

export type Key = keyof typeof dict;
interface Ctx { lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string; pick: (v: L) => string; dir: "rtl" | "ltr" }
const I18n = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "ar" || saved === "en") setLang(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("lang", lang);
  }, [lang]);
  const value: Ctx = { lang, setLang, t: (k) => dict[k][lang], pick: (v) => v[lang], dir: lang === "ar" ? "rtl" : "ltr" };
  return <I18n.Provider value={value}>{children}</I18n.Provider>;
}

export function useI18n() {
  const c = useContext(I18n);
  if (!c) throw new Error("useI18n outside provider");
  return c;
}
