// Content data, kept separate from UI. Shapes mirror future Supabase tables
// (categories, prompts, skills, tools). Swap these arrays for queries later.
import coffeeBefore from "@/assets/before.webp";
import coffeeAfter from "@/assets/after.webp";
import perfumeBefore from "@/assets/perfume-before.webp";
import perfumeAfter from "@/assets/perfume-after.webp";
import sneakerBefore from "@/assets/sneaker-before.webp";
import sneakerAfter from "@/assets/sneaker-after.webp";
import portraitBefore from "@/assets/portrait-before.webp";
import portraitAfter from "@/assets/portrait-after.webp";
import p2 from "@/assets/p2.webp";
import p3 from "@/assets/p3.webp";
import p4 from "@/assets/p4.webp";
import p5 from "@/assets/p5.webp";

export type Lang = "en" | "ar";
export type L = Record<Lang, string>;
export type CategoryKey =
  | "image" | "video" | "design" | "web" | "social"
  | "business" | "writing" | "automation" | "education" | "data";
export type Level = "beginner" | "intermediate" | "advanced";

export interface Category { key: CategoryKey; name: L; description: L }
export interface Transformation {
  before: string; after: string; explanation: L;
  /** The exact instruction given to the image model with the original photo. */
  promptUsed: string;
}
export interface Prompt {
  id: string; title: L; description: L; category: CategoryKey; tool: string;
  level: Level; /** Language the prompt text is written in. */ language: Lang;
  image: string; prompt: string; addedAt: string; featured?: boolean;
  keywords: string[]; skill: string; whatItDoes: L; howTo: L[];
  variations?: { beginner: string; professional: string; advanced: string };
  transformation?: Transformation;
}
export interface Skill {
  id: string; name: L; learn: L; level: Level; minutes: number; steps: L[]; promptIds: string[];
}

export const categories: Category[] = [
  { key: "image", name: { en: "Image Generation", ar: "توليد الصور" }, description: { en: "Photography, portraits and product visuals.", ar: "تصوير وبورتريه وصور منتجات." } },
  { key: "video", name: { en: "Video Creation", ar: "صناعة الفيديو" }, description: { en: "Cinematic shots, motion and storytelling.", ar: "لقطات سينمائية وحركة وسرد بصري." } },
  { key: "design", name: { en: "Design & Branding", ar: "التصميم والهوية" }, description: { en: "Logos, identities and visual systems.", ar: "شعارات وهويات وأنظمة بصرية." } },
  { key: "web", name: { en: "Websites & Apps", ar: "المواقع والتطبيقات" }, description: { en: "Landing pages, interfaces and product copy.", ar: "صفحات هبوط وواجهات ونصوص المنتجات." } },
  { key: "social", name: { en: "Social Media & Content", ar: "التواصل والمحتوى" }, description: { en: "Posts, captions and content calendars.", ar: "منشورات وتعليقات وخطط محتوى." } },
  { key: "business", name: { en: "Business & Entrepreneurship", ar: "الأعمال والريادة" }, description: { en: "Plans, pitches and market thinking.", ar: "خطط وعروض وتحليل للسوق." } },
  { key: "writing", name: { en: "Writing & Research", ar: "الكتابة والبحث" }, description: { en: "Articles, summaries and deep research.", ar: "مقالات وملخصات وبحث معمّق." } },
  { key: "automation", name: { en: "Automation & Productivity", ar: "الأتمتة والإنتاجية" }, description: { en: "Workflows, routines and smart systems.", ar: "سير عمل وروتين وأنظمة ذكية." } },
  { key: "education", name: { en: "Education & Learning", ar: "التعليم والتعلّم" }, description: { en: "Lessons, study plans and explanations.", ar: "دروس وخطط مذاكرة وشروحات." } },
  { key: "data", name: { en: "Data & Analysis", ar: "البيانات والتحليل" }, description: { en: "Insights, reports and spreadsheets.", ar: "رؤى وتقارير وجداول بيانات." } },
];

const photoHowTo: L[] = [
  { en: "Take a clear photo of your subject — any phone camera works.", ar: "التقط صورة واضحة للعنصر، أي كاميرا هاتف تكفي." },
  { en: "Upload it to an image tool that supports editing with a reference image.", ar: "ارفعها إلى أداة صور تدعم التعديل باستخدام صورة مرجعية." },
  { en: "Paste the prompt and replace the words in [BRACKETS].", ar: "الصق البرومبت واستبدل الكلمات بين [الأقواس]." },
  { en: "Generate, compare, then adjust light or background words and try again.", ar: "أنشئ النتيجة وقارنها، ثم عدّل كلمات الإضاءة أو الخلفية وأعد المحاولة." },
];
const textHowTo: L[] = [
  { en: "Copy the prompt into the AI chat tool.", ar: "انسخ البرومبت إلى أداة المحادثة." },
  { en: "Replace everything in [BRACKETS] with your own details.", ar: "استبدل كل ما بين [الأقواس] بتفاصيلك." },
  { en: "Read the answer, then ask follow-up questions to refine it.", ar: "اقرأ الإجابة ثم اطرح أسئلة متابعة لتحسينها." },
];

export const prompts: Prompt[] = [
  {
    id: "editorial-product-still-life", featured: true, category: "image", tool: "Gemini", level: "beginner", language: "en",
    image: perfumeAfter, addedAt: "2026-12-11", skill: "product-photography",
    keywords: ["product", "perfume", "studio", "still life", "e-commerce", "منتج", "عطر"],
    title: { en: "Editorial Product Still Life", ar: "صورة منتج بأسلوب المجلات" },
    description: { en: "Turn a casual desk photo of a product into a calm, magazine-ready studio still life.", ar: "حوّل صورة عادية لمنتج على المكتب إلى صورة استوديو هادئة تليق بالمجلات." },
    whatItDoes: { en: "Keeps your real product exactly as it is, removes the distracting background and rebuilds the scene with soft studio light, a stone surface and generous negative space.", ar: "يحافظ على منتجك الحقيقي كما هو، ويزيل الخلفية المشتتة، ويعيد بناء المشهد بإضاءة استوديو ناعمة وسطح حجري ومساحة فارغة مريحة." },
    howTo: photoHowTo,
    prompt: "Editorial still life photograph of this exact same [PRODUCT], keep its shape, cap and material identical, resting on pale sage stone, soft diffused studio light from the left, gentle shadow, minimal composition with negative space, premium magazine aesthetic",
    variations: {
      beginner: "Make this [PRODUCT] look like a professional studio photo on a clean stone surface with soft light.",
      professional: "Editorial still life of this exact [PRODUCT], identical shape and material, on pale sage stone, soft diffused key light from camera left, subtle fill, gentle contact shadow, 85mm, f/5.6, negative space on the right for copy.",
      advanced: "Editorial still life of this exact [PRODUCT] (preserve silhouette, label placement, glass refraction). Surface: honed sage limestone, slight texture. Light: large softbox camera-left at 45°, white bounce right, faint rim from behind. Lens 100mm macro, f/8, eye-level. Palette: ivory, sage, warm neutrals. Leave 40% negative space right. No props, no reflections of the studio.",
    },
    transformation: {
      before: perfumeBefore, after: perfumeAfter,
      explanation: { en: "Same bottle, same cap and liquid colour — only the setting, light and composition changed.", ar: "نفس الزجاجة ونفس الغطاء ولون السائل؛ تغيّر فقط المكان والإضاءة والتكوين." },
      promptUsed: "Editorial still life photograph of this exact same perfume bottle, keep its shape, cap and glass identical, resting on pale sage stone, soft diffused studio light from the left, gentle shadow, minimal composition with negative space, premium magazine aesthetic",
    },
  },
  {
    id: "ecommerce-hero-shot", featured: true, category: "image", tool: "Gemini", level: "intermediate", language: "en",
    image: sneakerAfter, addedAt: "2026-12-10", skill: "product-photography",
    keywords: ["sneaker", "shoe", "catalog", "e-commerce", "floating", "حذاء", "متجر"],
    title: { en: "Floating E-commerce Hero Shot", ar: "صورة منتج عائمة للمتاجر" },
    description: { en: "Lift a product out of a cluttered room and place it on a clean catalog background.", ar: "أخرج المنتج من غرفة مزدحمة وضعه على خلفية كتالوج نظيفة." },
    whatItDoes: { en: "Isolates the product, keeps its design identical and stages it as a floating hero image with a soft shadow — ready for a store page or ad.", ar: "يعزل المنتج مع الحفاظ على تصميمه، ويعرضه عائمًا مع ظل ناعم، جاهزًا لصفحة متجر أو إعلان." },
    howTo: photoHowTo,
    prompt: "Professional e-commerce hero shot of this exact same [PRODUCT], identical design and colors, floating on a clean warm ivory background with a soft teal shadow, crisp studio lighting, sharp detail, premium catalog photography",
    variations: {
      beginner: "Put this [PRODUCT] on a clean light background like an online store photo.",
      professional: "E-commerce hero of this exact [PRODUCT], identical design, floating 10cm above a warm ivory seamless background, soft elliptical shadow, even high-key lighting, tack-sharp texture, 3/4 angle.",
      advanced: "Catalog hero of this exact [PRODUCT] — preserve stitching, logos and proportions. 3/4 front angle, 15° tilt, floating. Background #F4F0E7 seamless. Shadow: soft, slightly teal-tinted, 60% opacity. Lighting: two strip boxes at 45°, overhead diffuser. 4:3, centered, 15% margin.",
    },
    transformation: {
      before: sneakerBefore, after: sneakerAfter,
      explanation: { en: "The original shoe from a dim bedroom photo, now isolated and lit like a catalog image.", ar: "الحذاء نفسه من صورة غرفة معتمة، أصبح معزولًا ومضاءً كصورة كتالوج." },
      promptUsed: "Professional e-commerce hero shot of this exact same sneaker, identical design and colors, floating on a clean warm ivory background with a soft teal shadow, crisp studio lighting, sharp detail, premium catalog photography",
    },
  },
  {
    id: "natural-light-portrait", featured: true, category: "image", tool: "Gemini", level: "intermediate", language: "en",
    image: portraitAfter, addedAt: "2026-12-09", skill: "product-photography",
    keywords: ["portrait", "selfie", "profile photo", "natural light", "صورة شخصية"],
    title: { en: "Selfie to Natural-Light Portrait", ar: "من صورة سيلفي إلى بورتريه بإضاءة طبيعية" },
    description: { en: "Relight a casual selfie as a soft, honest window-light portrait — same person, better light.", ar: "أعد إضاءة صورة سيلفي عادية لتصبح بورتريه ناعمًا بإضاءة النافذة، بنفس الشخص." },
    whatItDoes: { en: "Replaces harsh mixed lighting and clutter with soft window light and a neutral backdrop while keeping the face, hair and clothing unchanged.", ar: "يستبدل الإضاءة المختلطة والفوضى بإضاءة نافذة ناعمة وخلفية محايدة، مع الحفاظ على الوجه والشعر والملابس." },
    howTo: photoHowTo,
    prompt: "Natural-light editorial portrait of this exact same person, same face, hair and clothing, by a large window, soft north light, neutral linen backdrop, shallow depth of field, 50mm documentary realism, no heavy retouching",
    transformation: {
      before: portraitBefore, after: portraitAfter,
      explanation: { en: "Same person and outfit; the light, background and depth of field were rebuilt.", ar: "نفس الشخص والملابس؛ أُعيد بناء الإضاءة والخلفية وعمق المجال." },
      promptUsed: "Natural-light editorial portrait of this exact same woman, same face, hair and clothing, by a large window, soft north light, neutral linen backdrop, shallow depth of field, 50mm documentary realism, no heavy retouching",
    },
  },
  {
    id: "cafe-product-photo", category: "image", tool: "Gemini", level: "beginner", language: "en",
    image: coffeeAfter, addedAt: "2026-12-08", skill: "product-photography",
    keywords: ["coffee", "cafe", "menu", "food", "قهوة", "مقهى"],
    title: { en: "Café Menu Photo Upgrade", ar: "تحسين صور قائمة المقهى" },
    description: { en: "Make an everyday cup or dish photo look warm and inviting for your menu.", ar: "اجعل صورة الكوب أو الطبق العادية دافئة وجذابة لقائمتك." },
    whatItDoes: { en: "Keeps the real cup and drink, adds warm window light, linen and a shallow depth of field.", ar: "يحافظ على الكوب والمشروب الحقيقيين، ويضيف إضاءة نافذة دافئة وقماش كتان وعمق مجال ضحل." },
    howTo: photoHowTo,
    prompt: "Professional editorial product photo of this exact same [ITEM], keep shape and color identical, clean warm linen backdrop, soft directional window light, shallow depth of field, gentle steam, premium magazine quality",
    transformation: {
      before: coffeeBefore, after: coffeeAfter,
      explanation: { en: "The same patterned cup, moved from a dim counter to warm morning light.", ar: "الكوب المزخرف نفسه، من سطح مطبخ معتم إلى ضوء صباحي دافئ." },
      promptUsed: "Professional editorial product photo of this exact same ceramic coffee cup, keep cup shape and color identical, clean warm linen backdrop, soft directional window light, shallow depth of field, gentle steam, premium magazine quality",
    },
  },
  {
    id: "cinematic-dawn-shot", featured: true, category: "video", tool: "Veo", level: "intermediate", language: "en",
    image: p2, addedAt: "2026-12-07", skill: "cinematic-video",
    keywords: ["video", "cinematic", "aerial", "landscape", "intro", "فيديو", "سينمائي"],
    title: { en: "Cinematic Dawn Establishing Shot", ar: "لقطة افتتاحية سينمائية عند الفجر" },
    description: { en: "A slow, atmospheric opening shot for films and brand stories.", ar: "لقطة افتتاحية بطيئة مليئة بالأجواء للأفلام وقصص العلامات." },
    whatItDoes: { en: "Describes camera motion, light, palette, lens and sound so the video model produces a calm, film-like opener.", ar: "يصف حركة الكاميرا والإضاءة والألوان والعدسة والصوت ليُنتج النموذج افتتاحية هادئة بطابع سينمائي." },
    howTo: [
      { en: "Open a text-to-video tool such as Veo or Google Flow.", ar: "افتح أداة تحويل النص إلى فيديو مثل Veo أو Google Flow." },
      { en: "Paste the prompt and change the location if you like.", ar: "الصق البرومبت وغيّر المكان إن أردت." },
      { en: "Generate several takes and keep the steadiest one.", ar: "أنشئ عدة لقطات واحتفظ بأكثرها ثباتًا." },
    ],
    prompt: "Slow aerial dolly forward over a misty mountain lake at dawn. Cool teal palette, soft volumetric light breaking over the ridge, mirror-still water, subtle film grain, 24fps, anamorphic lens, 8 seconds, calm ambient soundscape with distant birds.",
    variations: {
      beginner: "A calm drone shot flying slowly over a misty lake at sunrise, cinematic.",
      professional: "Slow aerial dolly forward over a misty mountain lake at dawn, soft volumetric light, mirror-still water, anamorphic, 24fps, 8s, ambient birds.",
      advanced: "Shot 1/1 — Aerial dolly-in, 2 m/s, altitude 30m descending to 12m over 8s. Misty alpine lake, blue hour turning golden; sun crests ridge at 5s. Anamorphic 2.39:1, 40mm, light halation, Kodak 250D grain. Audio: low wind bed, two distant bird calls at 3s and 6s. No people, no text.",
    },
  },
  {
    id: "brand-identity-brief", featured: true, category: "design", tool: "ChatGPT", level: "intermediate", language: "en",
    image: p3, addedAt: "2026-12-06", skill: "logo-design",
    keywords: ["brand", "logo", "identity", "palette", "typography", "هوية", "شعار"],
    title: { en: "Complete Brand Identity Brief", ar: "موجز هوية بصرية متكامل" },
    description: { en: "A full identity direction: positioning, names, palette and typography.", ar: "توجه هوية كامل: تموضع وأسماء وألوان وخطوط." },
    whatItDoes: { en: "Gives you a strategist-level starting point for a new brand, so you can brief a designer or an image tool with confidence.", ar: "يمنحك نقطة انطلاق بمستوى خبير استراتيجي لعلامة جديدة، لتوجيه مصمم أو أداة صور بثقة." },
    howTo: textHowTo,
    prompt: "Act as a senior brand strategist. For a [BUSINESS TYPE] targeting [AUDIENCE], propose: 1) three brand positioning statements, 2) five name ideas with rationale, 3) a 5-colour palette with hex codes and usage, 4) a typography pairing, 5) tone-of-voice principles with do/don't examples. Keep it concise and actionable.",
  },
  {
    id: "landing-page-copy", category: "web", tool: "ChatGPT", level: "beginner", language: "en",
    image: p4, addedAt: "2026-12-05", skill: "website-planning",
    keywords: ["landing page", "website", "copywriting", "conversion", "موقع", "صفحة هبوط"],
    title: { en: "High-Converting Landing Page Copy", ar: "نصوص صفحة هبوط عالية التحويل" },
    description: { en: "Structured copy for every section of a product landing page.", ar: "نصوص منظمة لكل قسم في صفحة هبوط المنتج." },
    whatItDoes: { en: "Produces a complete page outline with headline, benefits, steps, objections and a call to action.", ar: "يُنتج مخططًا كاملًا للصفحة: عنوان وفوائد وخطوات واعتراضات ودعوة لاتخاذ إجراء." },
    howTo: textHowTo,
    prompt: "Write landing page copy for [PRODUCT], which helps [AUDIENCE] achieve [OUTCOME]. Include: a headline under 10 words, a supporting line, three benefit blocks, a how-it-works section in 3 steps, two objections with answers, and a closing call to action. Tone: clear, confident, human.",
  },
  {
    id: "content-calendar-30", category: "social", tool: "ChatGPT", level: "beginner", language: "en",
    image: p5, addedAt: "2026-12-04", skill: "social-content",
    keywords: ["instagram", "tiktok", "posts", "calendar", "captions", "محتوى", "منشورات"],
    title: { en: "30-Day Content Calendar", ar: "خطة محتوى لمدة 30 يومًا" },
    description: { en: "A month of post ideas with hooks, formats and captions.", ar: "شهر كامل من أفكار المنشورات مع افتتاحيات وصيغ وتعليقات." },
    whatItDoes: { en: "Plans a balanced month of content so you never start from a blank page.", ar: "يخطط لشهر متوازن من المحتوى حتى لا تبدأ من صفحة فارغة." },
    howTo: textHowTo,
    prompt: "Create a 30-day content calendar for [BRAND] on [PLATFORM]. For each day give: content pillar, format (carousel, reel, story, post), a scroll-stopping hook, a short caption and a call to action. Balance education, inspiration and promotion 4:4:2.",
  },
  {
    id: "research-brief", category: "writing", tool: "Gemini", level: "advanced", language: "en",
    image: p5, addedAt: "2026-12-03", skill: "social-content",
    keywords: ["research", "sources", "analysis", "report", "بحث", "مصادر"],
    title: { en: "Deep Research Brief", ar: "موجز بحث معمّق" },
    description: { en: "A rigorous research plan with sources, questions and synthesis.", ar: "خطة بحث دقيقة مع مصادر وأسئلة وتلخيص." },
    whatItDoes: { en: "Structures a research task so the model shows its sources and marks uncertainty instead of guessing.", ar: "ينظّم مهمة البحث ليعرض النموذج مصادره ويوضح مواضع عدم اليقين بدل التخمين." },
    howTo: textHowTo,
    prompt: "You are a research analyst. Topic: [TOPIC]. Produce: 1) the 5 key questions to answer, 2) the types of credible sources for each, 3) a summary of current consensus and open debates, 4) a one-page synthesis with clearly marked uncertainties. Cite sources and flag anything you are not sure about.",
  },
  {
    id: "weekly-review-system", category: "automation", tool: "Gemini", level: "intermediate", language: "en",
    image: p4, addedAt: "2026-12-02", skill: "workflow-automation",
    keywords: ["planning", "productivity", "tasks", "weekly", "تخطيط", "إنتاجية"],
    title: { en: "Weekly Review System", ar: "نظام المراجعة الأسبوعية" },
    description: { en: "Turn scattered notes into a clear weekly plan and priorities.", ar: "حوّل ملاحظاتك المتفرقة إلى خطة أسبوعية وأولويات واضحة." },
    whatItDoes: { en: "Groups your tasks, finds the three that matter most and builds a day-by-day plan.", ar: "يجمع مهامك ويحدد أهم ثلاث منها ويبني خطة يومية." },
    howTo: textHowTo,
    prompt: "Here are my notes, tasks and calendar for the week: [PASTE]. Group them into themes, identify the 3 highest-impact priorities, flag anything I can delegate or drop, and produce a day-by-day plan with time blocks. End with 3 reflection questions.",
  },
];

export const skills: Skill[] = [
  { id: "product-photography", level: "beginner", minutes: 10, promptIds: ["editorial-product-still-life", "ecommerce-hero-shot", "cafe-product-photo"],
    name: { en: "Product Photography with AI", ar: "تصوير المنتجات بالذكاء الاصطناعي" },
    learn: { en: "Turn phone snapshots into clean, studio-quality product images without changing the product.", ar: "حوّل صور الهاتف إلى صور منتجات احترافية دون تغيير المنتج نفسه." },
    steps: [
      { en: "Shoot a sharp reference photo", ar: "التقط صورة مرجعية واضحة" },
      { en: "Tell the model what must stay identical", ar: "أخبر النموذج بما يجب أن يبقى كما هو" },
      { en: "Describe surface, light and space", ar: "صف السطح والإضاءة والمساحة" },
    ] },
  { id: "cinematic-video", level: "intermediate", minutes: 15, promptIds: ["cinematic-dawn-shot"],
    name: { en: "Cinematic Video Creation", ar: "صناعة فيديو سينمائي" },
    learn: { en: "Write shot descriptions with camera motion, lens, light and sound.", ar: "اكتب وصف اللقطات مع حركة الكاميرا والعدسة والإضاءة والصوت." },
    steps: [
      { en: "Break the story into shots", ar: "قسّم القصة إلى لقطات" },
      { en: "Set camera motion and timing", ar: "حدّد حركة الكاميرا والتوقيت" },
      { en: "Add light, grain and sound", ar: "أضف الإضاءة والحبيبات والصوت" },
    ] },
  { id: "logo-design", level: "intermediate", minutes: 12, promptIds: ["brand-identity-brief"],
    name: { en: "Professional Logo Design", ar: "تصميم شعار احترافي" },
    learn: { en: "Start from strategy, then brief an image tool for marks that fit the brand.", ar: "ابدأ بالاستراتيجية ثم وجّه أداة الصور لتصميم شعارات تناسب العلامة." },
    steps: [
      { en: "Define positioning and audience", ar: "حدّد التموضع والجمهور" },
      { en: "Choose a palette and type", ar: "اختر الألوان والخطوط" },
      { en: "Generate and refine marks", ar: "أنشئ الشعارات وحسّنها" },
    ] },
  { id: "website-planning", level: "beginner", minutes: 8, promptIds: ["landing-page-copy"],
    name: { en: "AI Website Planning", ar: "تخطيط المواقع بالذكاء الاصطناعي" },
    learn: { en: "Plan the structure and copy of a page before you design it.", ar: "خطّط لهيكل الصفحة ونصوصها قبل تصميمها." },
    steps: [
      { en: "State the visitor's goal", ar: "حدّد هدف الزائر" },
      { en: "Outline sections in order", ar: "رتّب أقسام الصفحة" },
      { en: "Write and tighten the copy", ar: "اكتب النصوص واختصرها" },
    ] },
  { id: "social-content", level: "beginner", minutes: 9, promptIds: ["content-calendar-30", "research-brief"],
    name: { en: "Social Media Content Creation", ar: "صناعة محتوى التواصل الاجتماعي" },
    learn: { en: "Build a month of posts with clear pillars, hooks and captions.", ar: "ابنِ شهرًا من المنشورات بمحاور واضحة وافتتاحيات وتعليقات." },
    steps: [
      { en: "Pick three content pillars", ar: "اختر ثلاثة محاور للمحتوى" },
      { en: "Write hooks before captions", ar: "اكتب الافتتاحية قبل التعليق" },
      { en: "Batch and schedule", ar: "جهّز المنشورات دفعة واحدة وجدولها" },
    ] },
  { id: "workflow-automation", level: "intermediate", minutes: 11, promptIds: ["weekly-review-system"],
    name: { en: "Workflow Automation", ar: "أتمتة سير العمل" },
    learn: { en: "Use AI to sort, prioritise and plan recurring work.", ar: "استخدم الذكاء الاصطناعي لفرز الأعمال المتكررة وترتيبها وتخطيطها." },
    steps: [
      { en: "Collect inputs in one place", ar: "اجمع المدخلات في مكان واحد" },
      { en: "Ask for themes and priorities", ar: "اطلب المحاور والأولويات" },
      { en: "Turn it into a repeatable routine", ar: "حوّلها إلى روتين متكرر" },
    ] },
];

export const tools: { name: string; maker: string; use: L }[] = [
  { name: "ChatGPT", maker: "OpenAI", use: { en: "Writing & reasoning", ar: "الكتابة والتفكير" } },
  { name: "Gemini", maker: "Google", use: { en: "Research & image editing", ar: "البحث وتعديل الصور" } },
  { name: "Midjourney", maker: "Midjourney", use: { en: "Artistic images", ar: "صور فنية" } },
  { name: "Google Flow", maker: "Google", use: { en: "AI filmmaking", ar: "صناعة الأفلام" } },
  { name: "Veo", maker: "Google DeepMind", use: { en: "Video generation", ar: "توليد الفيديو" } },
  { name: "Runway", maker: "Runway", use: { en: "Video editing & motion", ar: "تحرير الفيديو والحركة" } },
  { name: "Kling", maker: "Kuaishou", use: { en: "Realistic video", ar: "فيديو واقعي" } },
  { name: "Flux", maker: "Black Forest Labs", use: { en: "Photoreal images", ar: "صور واقعية" } },
];

// ---- Queries (replace with Supabase calls later) ----
export const getPrompt = (id: string) => prompts.find((p) => p.id === id);
export const getCategory = (k: CategoryKey) => categories.find((c) => c.key === k);
export const getSkill = (id: string) => skills.find((s) => s.id === id);
export const latestPrompts = () => [...prompts].sort((a, b) => b.addedAt.localeCompare(a.addedAt));
export const countByCategory = (k: CategoryKey) => prompts.filter((p) => p.category === k).length;
export const countByTool = (t: string) => prompts.filter((p) => p.tool === t).length;

export interface PromptFilter { q?: string; category?: string; tool?: string; skill?: string }
export function searchPrompts(f: PromptFilter) {
  const s = f.q?.trim().toLowerCase() ?? "";
  return latestPrompts().filter((p) => {
    if (f.category && p.category !== f.category) return false;
    if (f.tool && p.tool !== f.tool) return false;
    if (f.skill && p.skill !== f.skill) return false;
    if (!s) return true;
    const cat = getCategory(p.category);
    const sk = getSkill(p.skill);
    const hay = [p.title.en, p.title.ar, p.description.en, p.description.ar, p.tool, p.prompt, ...p.keywords,
      cat?.name.en ?? "", cat?.name.ar ?? "", sk?.name.en ?? "", sk?.name.ar ?? ""].join(" ").toLowerCase();
    return hay.includes(s);
  });
}
