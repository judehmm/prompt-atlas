import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang, L } from "@/data/content";

const dict = {
  heroEyebrow: {
    en: "Your next idea is one good prompt away",
    ar: "فكرتك التالية تبدأ ببرومبت واحد",
  },
  heroFirst: { en: "Find your prompt.", ar: "اعثر على برومبتك." },
  heroSecond: { en: "Make something vivid.", ar: "واصنع شيئًا مميزًا." },
  exploreSkills: { en: "Explore Skills", ar: "استكشف المهارات" },
  promptOfMoment: { en: "A prompt to try now", ar: "برومبت يستحق التجربة" },
  promptPreview: { en: "PROMPT PREVIEW", ar: "لمحة من البرومبت" },
  discover: { en: "Discover", ar: "اكتشف" },
  learn: { en: "Learn", ar: "تعلّم" },
  apply: { en: "Apply", ar: "طبّق" },
  transform: { en: "Transform", ar: "حوّل" },
  idea: { en: "The starting point", ar: "نقطة البداية" },
  result: { en: "The possibility", ar: "النتيجة الممكنة" },
  demonstration: {
    en: "AI-edited demonstration \u00b7 results vary",
    ar: "مثال توضيحي معدّل بالذكاء الاصطناعي · النتائج تختلف",
  },
  promptCount: { en: "prompts", ar: "برومبتات" },
  seeAll: { en: "See all prompts", ar: "عرض كل البرومبتات" },
  allSkills: { en: "All skills", ar: "كل المهارات" },
  startLearning: { en: "Start Learning", ar: "ابدأ التعلّم" },
  language: { en: "Prompt language", ar: "لغة البرومبت" },
  english: { en: "English", ar: "الإنجليزية" },
  arabic: { en: "Arabic", ar: "العربية" },
  whatDoes: { en: "What this prompt does", ar: "ماذا يفعل هذا البرومبت" },
  skill: { en: "Skill demonstrated", ar: "المهارة المستخدمة" },
  howTo: { en: "How to use it", ar: "كيفية الاستخدام" },
  fullPrompt: { en: "The complete prompt", ar: "البرومبت الكامل" },
  variations: { en: "Make it your own", ar: "اجعله مناسبًا لك" },
  professional: { en: "Professional", ar: "احترافي" },
  related: { en: "Keep exploring", ar: "واصل الاستكشاف" },
  backLibrary: { en: "Back to the library", ar: "العودة إلى المكتبة" },
  libraryTitle: { en: "Your next idea starts here.", ar: "فكرتك القادمة تبدأ هنا." },
  librarySub: {
    en: "Explore the free collection. Find the right prompt for your next project.",
    ar: "استكشف المجموعة المجانية واعثر على البرومبت المناسب لمشروعك القادم.",
  },
  allTools: { en: "All tools", ar: "كل الأدوات" },
  allCategories: { en: "All categories", ar: "كل التصنيفات" },
  allSkillFilter: { en: "All skills", ar: "كل المهارات" },
  saved: { en: "Saved to favorites", ar: "تم الحفظ في المفضلة" },
  favoritesTitle: { en: "Good ideas, kept close.", ar: "أفكار رائعة، تبقى قريبة." },
  favoritesSub: {
    en: "Your saved prompts, ready when inspiration strikes. Stored on this device, no account needed.",
    ar: "برومبتاتك المحفوظة، جاهزة حين يأتي الإلهام. تُحفظ على هذا الجهاز دون حساب.",
  },
  skillsSub: {
    en: "Less guesswork. More know-how. Practical guides to help you turn a prompt into a skill.",
    ar: "تخمين أقل، ومعرفة أكثر. أدلة عملية لتحويل البرومبت إلى مهارة.",
  },
  relatedPrompts: { en: "Put this skill into practice", ar: "طبّق هذه المهارة" },
  step: { en: "Step", ar: "الخطوة" },
  samplePreview: { en: "Illustrative preview", ar: "معاينة توضيحية" },
  noComparison: {
    en: "This prompt has no verified before-and-after images. Its preview is illustrative, not evidence of output.",
    ar: "لا تتوفر صور مقارنة موثّقة لهذا البرومبت. المعاينة توضيحية وليست دليلًا على النتيجة.",
  },
  toolsNote: {
    en: "Independent library. No official partnerships or endorsements.",
    ar: "مكتبة مستقلة، دون شراكات أو توصيات رسمية.",
  },
  aboutTitle: { en: "A better starting point for everyone.", ar: "بداية أفضل للجميع." },
  aboutBody: {
    en: "Prompt Atlas is a free, bilingual collection of practical prompts and learning guides. Discover an idea, understand the skill behind it, then apply it in your own AI tool. We do not generate images or run prompts for you.",
    ar: "برومبت أطلس مجموعة مجانية ثنائية اللغة من البرومبتات العملية وأدلة التعلّم. اكتشف فكرة وافهم المهارة وراءها ثم طبّقها في أداة الذكاء الاصطناعي الخاصة بك. لا نُنشئ الصور ولا ننفّذ البرومبتات نيابةً عنك.",
  },
  contactTitle: { en: "Let\u2019s keep the conversation open.", ar: "لنُبقِ باب الحوار مفتوحًا." },
  contactPending: {
    en: "A public contact address has not been added yet. In the meantime, explore the library and learning guides freely.",
    ar: "لم تتم إضافة عنوان تواصل عام بعد. يمكنك في هذه الأثناء تصفّح المكتبة وأدلة التعلّم مجانًا.",
  },
  skip: { en: "Skip to content", ar: "انتقل إلى المحتوى" },
  mainNav: { en: "Main navigation", ar: "التنقل الرئيسي" },
  footerNav: { en: "Footer navigation", ar: "روابط التذييل" },
  copyFailed: {
    en: "Could not copy. Select the prompt and copy it manually.",
    ar: "تعذّر النسخ. حدّد البرومبت وانسخه يدويًا.",
  },
  notFound: { en: "Page not found", ar: "الصفحة غير موجودة" },
  notFoundText: {
    en: "We couldn\u2019t find that page. Explore the library instead.",
    ar: "لم نعثر على هذه الصفحة. استكشف المكتبة بدلًا منها.",
  },
  home: { en: "Go home", ar: "العودة للرئيسية" },
  errorTitle: { en: "This page didn\u2019t load", ar: "تعذّر تحميل الصفحة" },
  errorText: {
    en: "Try again, or head back to the library.",
    ar: "أعد المحاولة، أو عُد إلى المكتبة.",
  },
  retry: { en: "Try again", ar: "أعد المحاولة" },
  sampleContent: {
    en: "Sample collection \u00b7 free to use and adapt",
    ar: "مجموعة أمثلة · مجانية للاستخدام والتعديل",
  },
  copyPrompt: { en: "Copy Prompt", ar: "انسخ البرومبت" },
  drag: { en: "Drag to see the difference", ar: "اسحب لرؤية الفرق" },
  footerTag: {
    en: "A better idea begins with a better prompt.",
    ar: "تبدأ الفكرة الأفضل ببرومبت أفضل.",
  },
  explore: { en: "Explore", ar: "استكشف" },
  categories: { en: "Categories", ar: "التصنيفات" },
  latest: { en: "Latest Prompts", ar: "أحدث البرومبتات" },
  skills: { en: "Skills & Tutorials", ar: "المهارات والدروس" },
  favorites: { en: "Favorites", ar: "المفضلة" },
  heroTitle: {
    en: "Better Prompts. Better Possibilities.",
    ar: "برومبتات أفضل، وإمكانيات بلا حدود.",
  },
  heroSub: {
    en: "Copy-ready prompts for images, video, design, work and wild ideas. Pick a starting point, make it yours, and see where it takes you.",
    ar: "برومبتات جاهزة للصور والفيديو والتصميم والعمل وأفكارك المجنونة. اختر نقطة البداية، أضف لمستك، وانطلق.",
  },
  searchPh: {
    en: "Search prompts, e.g. product photo, landing page…",
    ar: "ابحث عن برومبت، مثل: صورة منتج، صفحة هبوط…",
  },
  search: { en: "Search", ar: "بحث" },
  exploreLib: { en: "Explore Library", ar: "تصفّح المكتبة" },
  free: {
    en: "The entire library is free — no subscriptions, no paywalls.",
    ar: "المكتبة كاملة مجانية — بلا اشتراكات ولا قيود.",
  },
  freeShort: { en: "100% free", ar: "مجاني بالكامل" },
  initial: { en: "Initial", ar: "الأصل" },
  improved: { en: "Improved", ar: "بعد التحسين" },
  catEyebrow: { en: "Choose your creative lane", ar: "اختر مسارك الإبداعي" },
  catTitle: {
    en: "One library. Many ways to make something great.",
    ar: "مكتبة واحدة، ومسارات كثيرة لصنع شيء رائع.",
  },
  featEyebrow: { en: "The prompt shelf", ar: "رفّ البرومبتات" },
  featTitle: { en: "Less scrolling. More making.", ar: "تصفّح أقل، وابدأ بصنع المزيد." },
  view: { en: "View Prompt", ar: "عرض البرومبت" },
  copy: { en: "Copy", ar: "نسخ" },
  copied: { en: "Copied", ar: "تم النسخ" },
  baEyebrow: { en: "Before & After", ar: "قبل وبعد" },
  baTitle: {
    en: "One prompt, one photo, a different result",
    ar: "برومبت واحد، صورة واحدة، نتيجة مختلفة",
  },
  baText: {
    en: "The same everyday snapshot was given to an image model with the prompt below. Drag the handle to compare.",
    ar: "أُعطيت الصورة العادية نفسها لنموذج صور مع البرومبت أدناه. اسحب المقبض للمقارنة.",
  },
  promptUsed: { en: "Prompt used", ar: "البرومبت المستخدم" },
  skillsEyebrow: { en: "Learn", ar: "تعلّم" },
  skillsTitle: { en: "Practical skills, step by step", ar: "مهارات عملية خطوة بخطوة" },
  min: { en: "min read", ar: "دقائق قراءة" },
  latestEyebrow: { en: "Freshly added to the shelf", ar: "وصلت حديثًا إلى المكتبة" },
  results: { en: "Results for", ar: "نتائج البحث عن" },
  noResults: {
    en: "No prompts match yet. Try another word or category.",
    ar: "لا توجد نتائج بعد. جرّب كلمة أو تصنيفًا آخر.",
  },
  all: { en: "All", ar: "الكل" },
  clear: { en: "Clear", ar: "مسح" },
  toolsEyebrow: { en: "Popular AI tools", ar: "أدوات ذكاء اصطناعي شائعة" },
  toolsTitle: {
    en: "Prompts written for the tools you use",
    ar: "برومبتات مكتوبة للأدوات التي تستخدمها",
  },
  favEmpty: {
    en: "Tap the bookmark on any prompt to save it here.",
    ar: "اضغط على علامة الحفظ في أي برومبت ليظهر هنا.",
  },
  about: { en: "About", ar: "من نحن" },
  contact: { en: "Contact", ar: "تواصل معنا" },
  footerText: {
    en: "A free, bilingual library of AI prompts and practical skills for everyone — beginners and professionals alike.",
    ar: "مكتبة مجانية ثنائية اللغة للبرومبتات ومهارات الذكاء الاصطناعي للجميع، من المبتدئين إلى المحترفين.",
  },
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
interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: Key) => string;
  pick: (v: L) => string;
  dir: "rtl" | "ltr";
}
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
  const value: Ctx = {
    lang,
    setLang,
    t: (k) => dict[k][lang],
    pick: (v) => v[lang],
    dir: lang === "ar" ? "rtl" : "ltr",
  };
  return <I18n.Provider value={value}>{children}</I18n.Provider>;
}

export function useI18n() {
  const c = useContext(I18n);
  if (!c) throw new Error("useI18n outside provider");
  return c;
}
