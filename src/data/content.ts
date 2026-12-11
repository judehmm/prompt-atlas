// Content data, kept separate from UI. Shapes mirror future Supabase tables.
import before from "@/assets/before.webp";
import after from "@/assets/after.webp";
import p1 from "@/assets/p1.webp";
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
export interface Prompt {
  id: string; title: L; description: L; category: CategoryKey; tool: string;
  level: Level; image: string; prompt: string; addedAt: string; featured?: boolean;
}
export interface Tutorial { id: string; title: L; level: Level; minutes: number; steps: L[] }

export const images = { before, after };

export const categories: Category[] = [
  { key: "image", name: { en: "Image Generation", ar: "توليد الصور" }, description: { en: "Photography, illustration and product visuals.", ar: "تصوير ورسوم توضيحية وصور منتجات." } },
  { key: "video", name: { en: "Video Creation", ar: "صناعة الفيديو" }, description: { en: "Cinematic shots, motion and storytelling.", ar: "لقطات سينمائية وحركة وسرد بصري." } },
  { key: "design", name: { en: "Design & Branding", ar: "التصميم والهوية" }, description: { en: "Logos, identities and visual systems.", ar: "شعارات وهويات وأنظمة بصرية." } },
  { key: "web", name: { en: "Websites & Apps", ar: "المواقع والتطبيقات" }, description: { en: "Landing pages, interfaces and product copy.", ar: "صفحات هبوط وواجهات ونصوص المنتجات." } },
  { key: "social", name: { en: "Social Media & Content", ar: "التواصل والمحتوى" }, description: { en: "Posts, captions and content calendars.", ar: "منشورات وتعليقات وخطط محتوى." } },
  { key: "business", name: { en: "Business & Entrepreneurship", ar: "الأعمال وريادة الأعمال" }, description: { en: "Plans, pitches and market thinking.", ar: "خطط وعروض وتحليل للسوق." } },
  { key: "writing", name: { en: "Writing & Research", ar: "الكتابة والبحث" }, description: { en: "Articles, summaries and deep research.", ar: "مقالات وملخصات وبحث معمّق." } },
  { key: "automation", name: { en: "Automation & Productivity", ar: "الأتمتة والإنتاجية" }, description: { en: "Workflows, routines and smart systems.", ar: "سير عمل وروتين وأنظمة ذكية." } },
  { key: "education", name: { en: "Education & Learning", ar: "التعليم والتعلّم" }, description: { en: "Lessons, study plans and explanations.", ar: "دروس وخطط مذاكرة وشروحات." } },
  { key: "data", name: { en: "Data & Analysis", ar: "البيانات والتحليل" }, description: { en: "Insights, reports and spreadsheets.", ar: "رؤى وتقارير وجداول بيانات." } },
];

export const prompts: Prompt[] = [
  { id: "editorial-product", featured: true, category: "image", tool: "Midjourney", level: "beginner", image: p1, addedAt: "2026-12-09",
    title: { en: "Editorial Product Still Life", ar: "صورة منتج بأسلوب مجلات" },
    description: { en: "Turn any product into a calm, magazine-ready studio photograph.", ar: "حوّل أي منتج إلى صورة استوديو هادئة تليق بالمجلات." },
    prompt: "Editorial still life photograph of [PRODUCT] resting on pale lavender stone, soft diffused studio light from the left, gentle shadow, minimal composition with generous negative space, premium magazine aesthetic, 85mm lens, f/4 --ar 4:5 --style raw" },
  { id: "dawn-lake", featured: true, category: "video", tool: "Veo", level: "intermediate", image: p2, addedAt: "2026-12-08",
    title: { en: "Cinematic Dawn Establishing Shot", ar: "لقطة افتتاحية سينمائية عند الفجر" },
    description: { en: "A slow, atmospheric opening shot for films and brand stories.", ar: "لقطة افتتاحية بطيئة ومليئة بالأجواء للأفلام وقصص العلامات." },
    prompt: "Slow aerial dolly forward over a misty mountain lake at dawn. Cool icy-blue palette, soft volumetric light breaking over the ridge, mirror-still water, subtle film grain, 24fps, anamorphic lens, 8 seconds, calm ambient soundscape with distant birds." },
  { id: "brand-identity", featured: true, category: "design", tool: "ChatGPT", level: "intermediate", image: p3, addedAt: "2026-12-06",
    title: { en: "Complete Brand Identity Brief", ar: "موجز هوية بصرية متكامل" },
    description: { en: "Generate a full identity direction: name ideas, palette and typography.", ar: "احصل على توجه هوية كامل: أسماء وألوان وخطوط." },
    prompt: "Act as a senior brand strategist. For a [BUSINESS TYPE] targeting [AUDIENCE], propose: 1) three brand positioning statements, 2) five name ideas with rationale, 3) a 5-colour palette with hex codes and usage, 4) a typography pairing, 5) tone-of-voice principles with do/don't examples. Keep it concise and actionable." },
  { id: "landing-page", category: "web", tool: "ChatGPT", level: "beginner", image: p4, addedAt: "2026-12-10",
    title: { en: "High-Converting Landing Page Copy", ar: "نصوص صفحة هبوط عالية التحويل" },
    description: { en: "Structured copy for every section of a product landing page.", ar: "نصوص منظمة لكل قسم في صفحة هبوط المنتج." },
    prompt: "Write landing page copy for [PRODUCT], which helps [AUDIENCE] achieve [OUTCOME]. Include: a headline under 10 words, a supporting line, three benefit blocks, a how-it-works section in 3 steps, two objections with answers, and a closing call to action. Tone: clear, confident, human." },
  { id: "research-brief", category: "writing", tool: "Gemini", level: "advanced", image: p5, addedAt: "2026-12-07",
    title: { en: "Deep Research Brief", ar: "موجز بحث معمّق" },
    description: { en: "A rigorous research plan with sources, questions and synthesis.", ar: "خطة بحث دقيقة مع مصادر وأسئلة وتلخيص." },
    prompt: "You are a research analyst. Topic: [TOPIC]. Produce: 1) the 5 key questions to answer, 2) the types of credible sources for each, 3) a summary of current consensus and open debates, 4) a one-page synthesis with clearly marked uncertainties. Cite sources and flag anything you are not sure about." },
  { id: "content-calendar", featured: true, category: "social", tool: "ChatGPT", level: "beginner", image: p5, addedAt: "2026-12-05",
    title: { en: "30-Day Content Calendar", ar: "خطة محتوى لمدة 30 يومًا" },
    description: { en: "A month of post ideas with hooks, formats and captions.", ar: "شهر كامل من أفكار المنشورات مع افتتاحيات وصيغ وتعليقات." },
    prompt: "Create a 30-day content calendar for [BRAND] on [PLATFORM]. For each day give: content pillar, format (carousel, reel, story, post), a scroll-stopping hook, a short caption and a call to action. Balance education, inspiration and promotion 4:4:2." },
  { id: "flux-portrait", category: "image", tool: "Flux", level: "advanced", image: p1, addedAt: "2026-12-04",
    title: { en: "Natural-Light Portrait", ar: "بورتريه بإضاءة طبيعية" },
    description: { en: "Realistic portraits with controlled light and true skin texture.", ar: "صور شخصية واقعية بإضاءة مدروسة وملمس بشرة حقيقي." },
    prompt: "Close-up portrait of [SUBJECT] by a large north-facing window, soft natural light, true skin texture, neutral linen backdrop, shot on 50mm at f/2, muted pearl and lavender tones, documentary realism, no retouching look." },
  { id: "weekly-automation", category: "automation", tool: "Gemini", level: "intermediate", image: p4, addedAt: "2026-12-03",
    title: { en: "Weekly Review System", ar: "نظام مراجعة أسبوعية" },
    description: { en: "Turn scattered notes into a clear weekly plan and priorities.", ar: "حوّل ملاحظاتك المتفرقة إلى خطة أسبوعية وأولويات واضحة." },
    prompt: "Here are my notes, tasks and calendar for the week: [PASTE]. Group them into themes, identify the 3 highest-impact priorities, flag anything I can delegate or drop, and produce a day-by-day plan with time blocks. End with 3 reflection questions." },
];

export const tutorials: Tutorial[] = [
  { id: "anatomy", level: "beginner", minutes: 8,
    title: { en: "The Anatomy of a Great Prompt", ar: "تشريح البرومبت الناجح" },
    steps: [
      { en: "Define the role and the goal", ar: "حدّد الدور والهدف" },
      { en: "Add context and constraints", ar: "أضف السياق والقيود" },
      { en: "Specify the output format", ar: "حدّد شكل النتيجة" },
    ] },
  { id: "image-style", level: "intermediate", minutes: 12,
    title: { en: "Directing Light & Style in Images", ar: "التحكم في الإضاءة والأسلوب في الصور" },
    steps: [
      { en: "Describe subject and setting", ar: "صف الموضوع والمكان" },
      { en: "Choose light, lens and mood", ar: "اختر الإضاءة والعدسة والمزاج" },
      { en: "Refine with parameters", ar: "حسّن النتيجة بالمعاملات" },
    ] },
  { id: "video-shots", level: "advanced", minutes: 15,
    title: { en: "Writing Shot Lists for AI Video", ar: "كتابة قوائم اللقطات لفيديو الذكاء الاصطناعي" },
    steps: [
      { en: "Break the story into shots", ar: "قسّم القصة إلى لقطات" },
      { en: "Set camera motion and timing", ar: "حدّد حركة الكاميرا والتوقيت" },
      { en: "Keep characters consistent", ar: "حافظ على ثبات الشخصيات" },
    ] },
];

export const tools: { name: string; maker: string; use: L }[] = [
  { name: "ChatGPT", maker: "OpenAI", use: { en: "Writing & reasoning", ar: "الكتابة والتفكير" } },
  { name: "Gemini", maker: "Google", use: { en: "Research & multimodal", ar: "البحث والوسائط المتعددة" } },
  { name: "Midjourney", maker: "Midjourney", use: { en: "Artistic images", ar: "صور فنية" } },
  { name: "Google Flow", maker: "Google", use: { en: "AI filmmaking", ar: "صناعة الأفلام" } },
  { name: "Veo", maker: "Google DeepMind", use: { en: "Video generation", ar: "توليد الفيديو" } },
  { name: "Runway", maker: "Runway", use: { en: "Video editing & motion", ar: "تحرير الفيديو والحركة" } },
  { name: "Kling", maker: "Kuaishou", use: { en: "Realistic video", ar: "فيديو واقعي" } },
  { name: "Flux", maker: "Black Forest Labs", use: { en: "Photoreal images", ar: "صور واقعية" } },
];

export const showcasePrompt =
  "Professional editorial product photo of this exact same ceramic coffee cup, keep cup shape and color identical, clean warm linen backdrop, soft directional window light, shallow depth of field, gentle steam, premium magazine quality";
