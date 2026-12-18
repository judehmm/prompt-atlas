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
import cinematicImage from "@/assets/atlas-cinematic-video.webp";
import brandImage from "@/assets/atlas-brand-identity.webp";
import websiteImage from "@/assets/atlas-website-copy.webp";
import calendarImage from "@/assets/atlas-content-calendar.webp";
import researchImage from "@/assets/atlas-research-workflow.webp";

export type Lang = "en" | "ar";
export type L = Record<Lang, string>;
export type CategoryKey =
  | "image"
  | "video"
  | "design"
  | "web"
  | "social"
  | "business"
  | "writing"
  | "automation"
  | "education"
  | "data";
export type Level = "beginner" | "intermediate" | "advanced";

export interface Category {
  key: CategoryKey;
  name: L;
  description: L;
}
export interface Transformation {
  before: string;
  after: string;
  explanation: L;
  /** The exact instruction given to the image model with the original photo. */
  promptUsed: string;
}
export interface Prompt {
  id: string;
  title: L;
  description: L;
  category: CategoryKey;
  tool: string;
  level: Level;
  /** Language the prompt text is written in. */ language: Lang;
  image: string;
  prompt: string;
  addedAt: string;
  featured?: boolean;
  keywords: string[];
  skill: string;
  whatItDoes: L;
  howTo: L[];
  variations?: { beginner: string; professional: string; advanced: string };
  transformation?: Transformation;
}
export interface Skill {
  id: string;
  name: L;
  learn: L;
  level: Level;
  minutes: number;
  steps: L[];
  promptIds: string[];
}

export const categories: Category[] = [
  {
    key: "image",
    name: { en: "Image Generation", ar: "توليد الصور" },
    description: {
      en: "Photography, portraits and product visuals.",
      ar: "تصوير وبورتريه وصور منتجات.",
    },
  },
  {
    key: "video",
    name: { en: "Video Creation", ar: "صناعة الفيديو" },
    description: {
      en: "Cinematic shots, motion and storytelling.",
      ar: "لقطات سينمائية وحركة وسرد بصري.",
    },
  },
  {
    key: "design",
    name: { en: "Design & Branding", ar: "التصميم والهوية" },
    description: { en: "Logos, identities and visual systems.", ar: "شعارات وهويات وأنظمة بصرية." },
  },
  {
    key: "web",
    name: { en: "Websites & Apps", ar: "المواقع والتطبيقات" },
    description: {
      en: "Landing pages, interfaces and product copy.",
      ar: "صفحات هبوط وواجهات ونصوص المنتجات.",
    },
  },
  {
    key: "social",
    name: { en: "Social Media & Content", ar: "التواصل والمحتوى" },
    description: {
      en: "Posts, captions and content calendars.",
      ar: "منشورات وتعليقات وخطط محتوى.",
    },
  },
  {
    key: "business",
    name: { en: "Business & Entrepreneurship", ar: "الأعمال والريادة" },
    description: { en: "Plans, pitches and market thinking.", ar: "خطط وعروض وتحليل للسوق." },
  },
  {
    key: "writing",
    name: { en: "Writing & Research", ar: "الكتابة والبحث" },
    description: { en: "Articles, summaries and deep research.", ar: "مقالات وملخصات وبحث معمّق." },
  },
  {
    key: "automation",
    name: { en: "Automation & Productivity", ar: "الأتمتة والإنتاجية" },
    description: {
      en: "Workflows, routines and smart systems.",
      ar: "سير عمل وروتين وأنظمة ذكية.",
    },
  },
  {
    key: "education",
    name: { en: "Education & Learning", ar: "التعليم والتعلّم" },
    description: { en: "Lessons, study plans and explanations.", ar: "دروس وخطط مذاكرة وشروحات." },
  },
  {
    key: "data",
    name: { en: "Data & Analysis", ar: "البيانات والتحليل" },
    description: { en: "Insights, reports and spreadsheets.", ar: "رؤى وتقارير وجداول بيانات." },
  },
];

const photoHowTo: L[] = [
  {
    en: "Take a clear photo of your subject — any phone camera works.",
    ar: "التقط صورة واضحة للعنصر، أي كاميرا هاتف تكفي.",
  },
  {
    en: "Upload it to an image tool that supports editing with a reference image.",
    ar: "ارفعها إلى أداة صور تدعم التعديل باستخدام صورة مرجعية.",
  },
  {
    en: "Paste the prompt and replace the words in [BRACKETS].",
    ar: "الصق البرومبت واستبدل الكلمات بين [الأقواس].",
  },
  {
    en: "Generate, compare, then adjust light or background words and try again.",
    ar: "أنشئ النتيجة وقارنها، ثم عدّل كلمات الإضاءة أو الخلفية وأعد المحاولة.",
  },
];
const textHowTo: L[] = [
  { en: "Copy the prompt into the AI chat tool.", ar: "انسخ البرومبت إلى أداة المحادثة." },
  {
    en: "Replace everything in [BRACKETS] with your own details.",
    ar: "استبدل كل ما بين [الأقواس] بتفاصيلك.",
  },
  {
    en: "Read the answer, then ask follow-up questions to refine it.",
    ar: "اقرأ الإجابة ثم اطرح أسئلة متابعة لتحسينها.",
  },
];

export const prompts: Prompt[] = [
  {
    id: "editorial-product-still-life",
    featured: true,
    category: "image",
    tool: "Gemini",
    level: "beginner",
    language: "en",
    image: perfumeAfter,
    addedAt: "2026-12-11",
    skill: "product-photography",
    keywords: ["product", "perfume", "studio", "still life", "e-commerce", "منتج", "عطر"],
    title: { en: "Editorial Product Still Life", ar: "صورة منتج بأسلوب المجلات" },
    description: {
      en: "Turn a casual desk photo of a product into a calm, magazine-ready studio still life.",
      ar: "حوّل صورة عادية لمنتج على المكتب إلى صورة استوديو هادئة تليق بالمجلات.",
    },
    whatItDoes: {
      en: "Keeps your real product exactly as it is, removes the distracting background and rebuilds the scene with soft studio light, a stone surface and generous negative space.",
      ar: "يحافظ على منتجك الحقيقي كما هو، ويزيل الخلفية المشتتة، ويعيد بناء المشهد بإضاءة استوديو ناعمة وسطح حجري ومساحة فارغة مريحة.",
    },
    howTo: photoHowTo,
    prompt: `Edit the supplied reference photo into a premium editorial product still life. Treat the reference as the source of truth: preserve the exact product silhouette, proportions, materials, finish, cap, label artwork, spelling, and label placement; do not invent or redesign product details. Replace only the setting and lighting. Place [PRODUCT] on pale sage honed stone with a softly textured ivory background, diffused key light from camera-left, gentle fill, and a realistic contact shadow. Use a clean three-quarter view, crisp product edges, natural reflections, and generous uncluttered negative space on the right. Keep the product fully in frame and visually dominant. Output one photorealistic, polished e-commerce editorial image. Do not add props, extra products, new text, watermark, or graphic overlays.`,
    variations: {
      beginner:
        "Use my photo as the reference. Keep [PRODUCT] exactly the same, including its label and shape. Replace the background with pale stone and add soft studio light and a natural shadow. Keep the whole product visible; do not add anything or change any text.",
      professional:
        "Edit the reference into an editorial still life of [PRODUCT]. Preserve its exact silhouette, material, finish and label. Set it on pale sage stone with a softly textured ivory backdrop; use a large diffused key light from camera-left, subtle fill and a natural contact shadow. Three-quarter view, 85mm product-photo perspective, sharp label, restrained reflections, negative space to the right. No extra props, invented lettering or watermark.",
      advanced:
        "Reference-led product edit: create one photorealistic editorial still life of [PRODUCT]. Hard constraints: preserve the source product’s silhouette, dimensions, cap, materials, finish, exact label artwork/wording/placement and color; do not redraw, retouch away, or add product features. Change only the environment and light. Set on honed pale-sage limestone with subtle texture; seamless warm-ivory background. Large softbox 45° camera-left, white bounce camera-right, faint rear rim, realistic contact shadow and physically plausible glass reflections. Eye-level three-quarter angle, 100mm macro look, f/8 clarity. Product fully visible, occupying about 55% of frame; leave about 35% quiet negative space on the right. Palette: ivory, sage, warm neutrals. No props, extra objects, studio reflections, overlays, new text or watermark.",
    },
    transformation: {
      before: perfumeBefore,
      after: perfumeAfter,
      explanation: {
        en: "Same bottle, same cap and liquid colour — only the setting, light and composition changed.",
        ar: "نفس الزجاجة ونفس الغطاء ولون السائل؛ تغيّر فقط المكان والإضاءة والتكوين.",
      },
      promptUsed:
        "Editorial still life photograph of this exact same perfume bottle, keep its shape, cap and glass identical, resting on pale sage stone, soft diffused studio light from the left, gentle shadow, minimal composition with negative space, premium magazine aesthetic",
    },
  },
  {
    id: "ecommerce-hero-shot",
    featured: true,
    category: "image",
    tool: "Gemini",
    level: "intermediate",
    language: "en",
    image: sneakerAfter,
    addedAt: "2026-12-10",
    skill: "product-photography",
    keywords: ["sneaker", "shoe", "catalog", "e-commerce", "floating", "حذاء", "متجر"],
    title: { en: "Floating E-commerce Hero Shot", ar: "صورة منتج عائمة للمتاجر" },
    description: {
      en: "Lift a product out of a cluttered room and place it on a clean catalog background.",
      ar: "أخرج المنتج من غرفة مزدحمة وضعه على خلفية كتالوج نظيفة.",
    },
    whatItDoes: {
      en: "Isolates the product, keeps its design identical and stages it as a floating hero image with a soft shadow — ready for a store page or ad.",
      ar: "يعزل المنتج مع الحفاظ على تصميمه، ويعرضه عائمًا مع ظل ناعم، جاهزًا لصفحة متجر أو إعلان.",
    },
    howTo: photoHowTo,
    prompt: `Create a polished e-commerce hero image by editing the supplied product reference. Preserve [PRODUCT] exactly: original shape, construction, color, logo, labels, stitching, texture, and proportions must remain unchanged and legible. Isolate it from the original surroundings and position it in a confident three-quarter view, centered with comfortable margins, appearing subtly lifted above a seamless warm-ivory background. Add a soft realistic grounding shadow, balanced high-key studio light, crisp material detail, and natural color. Keep the entire product inside the frame. Do not add accessories, extra products, promotional text, redesigns, or watermarks.`,
    variations: {
      beginner:
        "Make this photo look like a clean online-store product photo. Keep [PRODUCT] exactly as shown, including its colors, logo and details. Use a plain warm-white background, soft light and a natural shadow. Show the whole item; add no text or props.",
      professional:
        "Edit the reference into a catalog hero image of [PRODUCT]. Preserve the design, colors, branding, proportions and surface detail exactly. Three-quarter front view, entire item visible with safe margins, subtly elevated over a seamless warm-ivory background, soft elliptical contact shadow, even high-key lighting and tack-sharp product texture. No props, extra items, added lettering or watermark.",
      advanced:
        "Reference-faithful catalog hero of [PRODUCT]. Preserve exact geometry, construction, stitching, logos, colors, texture and proportions; never invent or alter brand details. Three-quarter front view with a subtle 10–15° dynamic tilt, centered, fully in frame with at least 12% breathing room. Seamless warm-ivory background (#F4F0E7), soft natural elliptical shadow, balanced two-strip-box studio lighting and overhead diffusion. Accurate material response, clean edges, premium commercial finish. 4:3 composition. No props, duplicate product, text, graphic overlay or watermark.",
    },
    transformation: {
      before: sneakerBefore,
      after: sneakerAfter,
      explanation: {
        en: "The original shoe from a dim bedroom photo, now isolated and lit like a catalog image.",
        ar: "الحذاء نفسه من صورة غرفة معتمة، أصبح معزولًا ومضاءً كصورة كتالوج.",
      },
      promptUsed:
        "Professional e-commerce hero shot of this exact same sneaker, identical design and colors, floating on a clean warm ivory background with a soft teal shadow, crisp studio lighting, sharp detail, premium catalog photography",
    },
  },
  {
    id: "natural-light-portrait",
    featured: true,
    category: "image",
    tool: "Gemini",
    level: "intermediate",
    language: "en",
    image: portraitAfter,
    addedAt: "2026-12-09",
    skill: "product-photography",
    keywords: ["portrait", "selfie", "profile photo", "natural light", "صورة شخصية"],
    title: {
      en: "Selfie to Natural-Light Portrait",
      ar: "من صورة سيلفي إلى بورتريه بإضاءة طبيعية",
    },
    description: {
      en: "Relight a casual selfie as a soft, honest window-light portrait — same person, better light.",
      ar: "أعد إضاءة صورة سيلفي عادية لتصبح بورتريه ناعمًا بإضاءة النافذة، بنفس الشخص.",
    },
    whatItDoes: {
      en: "Replaces harsh mixed lighting and clutter with soft window light and a neutral backdrop while keeping the face, hair and clothing unchanged.",
      ar: "يستبدل الإضاءة المختلطة والفوضى بإضاءة نافذة ناعمة وخلفية محايدة، مع الحفاظ على الوجه والشعر والملابس.",
    },
    howTo: photoHowTo,
    prompt: `Edit the supplied portrait into a natural-light editorial photograph. Preserve the person’s identity and recognizable facial features, age, skin tone, expression, hair, body proportions, pose, and clothing exactly; do not beautify, reshape, or change their identity. Replace only the distracting background and harsh lighting with a softly lit neutral linen setting beside a large window. Use gentle north-window light, realistic skin texture, subtle shadow, and a softly blurred background. Keep a natural, honest documentary feel with a 50mm portrait perspective and no heavy retouching. Do not add objects, makeup, text, or watermark.`,
    transformation: {
      before: portraitBefore,
      after: portraitAfter,
      explanation: {
        en: "Same person and outfit; the light, background and depth of field were rebuilt.",
        ar: "نفس الشخص والملابس؛ أُعيد بناء الإضاءة والخلفية وعمق المجال.",
      },
      promptUsed:
        "Natural-light editorial portrait of this exact same woman, same face, hair and clothing, by a large window, soft north light, neutral linen backdrop, shallow depth of field, 50mm documentary realism, no heavy retouching",
    },
  },
  {
    id: "cafe-product-photo",
    category: "image",
    tool: "Gemini",
    level: "beginner",
    language: "en",
    image: coffeeAfter,
    addedAt: "2026-12-08",
    skill: "product-photography",
    keywords: ["coffee", "cafe", "menu", "food", "قهوة", "مقهى"],
    title: { en: "Café Menu Photo Upgrade", ar: "تحسين صور قائمة المقهى" },
    description: {
      en: "Make an everyday cup or dish photo look warm and inviting for your menu.",
      ar: "اجعل صورة الكوب أو الطبق العادية دافئة وجذابة لقائمتك.",
    },
    whatItDoes: {
      en: "Keeps the real cup and drink, adds warm window light, linen and a shallow depth of field.",
      ar: "يحافظ على الكوب والمشروب الحقيقيين، ويضيف إضاءة نافذة دافئة وقماش كتان وعمق مجال ضحل.",
    },
    howTo: photoHowTo,
    prompt: `Edit the supplied café photo into a warm editorial menu image. Preserve the exact [ITEM], vessel, food or drink, garnish, colors, shape, and any visible branding; do not replace, rearrange, or invent ingredients. Change only the setting and light: use a clean warm-ivory linen or pale stone surface, soft directional window light, a natural contact shadow, and gently shallow depth of field while keeping the food itself appetizing and in clear focus. Retain realistic color and texture. Add steam only if it is already present in the reference. No extra props, new lettering, or watermark.`,
    transformation: {
      before: coffeeBefore,
      after: coffeeAfter,
      explanation: {
        en: "The same patterned cup, moved from a dim counter to warm morning light.",
        ar: "الكوب المزخرف نفسه، من سطح مطبخ معتم إلى ضوء صباحي دافئ.",
      },
      promptUsed:
        "Professional editorial product photo of this exact same ceramic coffee cup, keep cup shape and color identical, clean warm linen backdrop, soft directional window light, shallow depth of field, gentle steam, premium magazine quality",
    },
  },
  {
    id: "cinematic-dawn-shot",
    featured: true,
    category: "video",
    tool: "Veo",
    level: "intermediate",
    language: "en",
    image: cinematicImage,
    addedAt: "2026-12-07",
    skill: "cinematic-video",
    keywords: ["video", "cinematic", "aerial", "landscape", "intro", "فيديو", "سينمائي"],
    title: { en: "Cinematic Dawn Establishing Shot", ar: "لقطة افتتاحية سينمائية عند الفجر" },
    description: {
      en: "A slow, atmospheric opening shot for films and brand stories.",
      ar: "لقطة افتتاحية بطيئة مليئة بالأجواء للأفلام وقصص العلامات.",
    },
    whatItDoes: {
      en: "Describes camera motion, light, palette, lens and sound so the video model produces a calm, film-like opener.",
      ar: "يصف حركة الكاميرا والإضاءة والألوان والعدسة والصوت ليُنتج النموذج افتتاحية هادئة بطابع سينمائي.",
    },
    howTo: [
      {
        en: "Open a text-to-video tool such as Veo or Google Flow.",
        ar: "افتح أداة تحويل النص إلى فيديو مثل Veo أو Google Flow.",
      },
      {
        en: "Paste the prompt and change the location if you like.",
        ar: "الصق البرومبت وغيّر المكان إن أردت.",
      },
      {
        en: "Generate several takes and keep the steadiest one.",
        ar: "أنشئ عدة لقطات واحتفظ بأكثرها ثباتًا.",
      },
    ],
    prompt: `Generate one continuous 8-second cinematic establishing shot: a slow, stable aerial dolly forward above a still alpine lake at dawn. Begin in cool blue-hour light; thin mist drifts naturally above the water as the first warm sunlight clears the distant ridge near the final third. Keep the lake, horizon, and mountain silhouettes coherent throughout; subtle ripples only, no abrupt weather or lighting changes. Camera: smooth forward movement with a very gentle descent, wide anamorphic composition, restrained film grain and soft highlight halation. Mood: quiet, spacious, contemplative. If the tool supports audio, use a low natural wind bed and a few distant birds, with no music or speech. Single take, no cuts, no people, no buildings, no text, no logos, no flicker, no warping.`,
    variations: {
      beginner:
        "Create one calm, continuous aerial shot moving slowly over a misty mountain lake at sunrise. Soft natural light, still water, peaceful cinematic mood. No cuts, people, buildings, or text.",
      professional:
        "8-second single-take aerial dolly forward over a mirror-still alpine lake at dawn. Smooth stable movement, thin drifting mist, cool blue shadows and a subtle warm sunbreak over the ridge near the end. Wide anamorphic framing, natural volumetric light, restrained film grain. Optional natural wind and distant birds only; no music or dialogue. Preserve coherent geography and exposure; no cuts, people, structures, text or flicker.",
      advanced:
        "Single continuous 8.0 s shot, no edit points. Camera: stabilized aerial forward dolly at a slow constant pace, starting ~30 m above the lake and descending gently to ~20 m; no yaw, roll, or sudden speed change. Subject: remote alpine lake, coherent mountain ridge, low thin mist and glassy water. Light progression: blue hour at start; a narrow warm sunrise break appears over the ridge around 5 s, with physically consistent reflections. Wide 2.39:1 anamorphic feel, 40 mm equivalent, subtle halation and restrained fine-grain texture. Audio only if supported: quiet wind bed with two distant bird calls, no music or speech. Avoid cuts, people, buildings, invented landscape changes, warped shoreline, exposure flicker, text, and logos.",
    },
  },
  {
    id: "brand-identity-brief",
    featured: true,
    category: "design",
    tool: "ChatGPT",
    level: "intermediate",
    language: "en",
    image: brandImage,
    addedAt: "2026-12-06",
    skill: "logo-design",
    keywords: ["brand", "logo", "identity", "palette", "typography", "هوية", "شعار"],
    title: { en: "Complete Brand Identity Brief", ar: "موجز هوية بصرية متكامل" },
    description: {
      en: "A full identity direction: positioning, names, palette and typography.",
      ar: "توجه هوية كامل: تموضع وأسماء وألوان وخطوط.",
    },
    whatItDoes: {
      en: "Gives you a strategist-level starting point for a new brand, so you can brief a designer or an image tool with confidence.",
      ar: "يمنحك نقطة انطلاق بمستوى خبير استراتيجي لعلامة جديدة، لتوجيه مصمم أو أداة صور بثقة.",
    },
    howTo: textHowTo,
    prompt: `Act as a senior brand strategist. Develop a practical starting brief for [BUSINESS TYPE] serving [TARGET AUDIENCE] in [MARKET/REGION]. Context: [PRODUCT OR SERVICE], [PRICE POSITION], [COMPETITORS OR ALTERNATIVES], [BRAND PERSONALITY], [CONSTRAINTS]. If a missing detail would materially change the recommendation, ask up to 3 focused questions first; otherwise state reasonable assumptions clearly. Deliver: (1) one-sentence strategic diagnosis, (2) three distinct positioning territories with audience tension, promise, proof needed, and trade-off, (3) five name directions with rationale and a note that availability must be checked, (4) a five-color palette with HEX values and accessible usage guidance, (5) a type-pairing direction with licensing/availability caveat, (6) voice principles with one do/don’t example each, and (7) a concise creative brief for a designer. Separate hypotheses from validated facts. Do not claim trademark, domain, or market availability; avoid generic slogans and unsupported claims.`,
  },
  {
    id: "landing-page-copy",
    category: "web",
    tool: "ChatGPT",
    level: "beginner",
    language: "en",
    image: websiteImage,
    addedAt: "2026-12-05",
    skill: "website-planning",
    keywords: ["landing page", "website", "copywriting", "conversion", "موقع", "صفحة هبوط"],
    title: { en: "High-Converting Landing Page Copy", ar: "نصوص صفحة هبوط عالية التحويل" },
    description: {
      en: "Structured copy for every section of a product landing page.",
      ar: "نصوص منظمة لكل قسم في صفحة هبوط المنتج.",
    },
    whatItDoes: {
      en: "Produces a complete page outline with headline, benefits, steps, objections and a call to action.",
      ar: "يُنتج مخططًا كاملًا للصفحة: عنوان وفوائد وخطوات واعتراضات ودعوة لاتخاذ إجراء.",
    },
    howTo: textHowTo,
    prompt: `You are a conversion copywriter. Draft a landing page for [PRODUCT/SERVICE], for [TARGET AUDIENCE], helping them [SPECIFIC OUTCOME]. Context: [HOW IT WORKS], [PRICE OR PLAN], [VERIFIED PROOF], [BRAND VOICE], [PRIMARY CTA], [REGION/LANGUAGE]. If a critical input is missing, ask up to 3 concise questions; otherwise mark assumptions. Return sections in this order: 1) one headline (8 words max) and supporting line, 2) primary CTA, 3) three benefit blocks tied to real capabilities, 4) how it works in three steps, 5) proof section using only supplied evidence (otherwise suggest what evidence to collect), 6) two likely objections with honest answers, 7) concise FAQ with three questions, 8) final CTA. Keep language specific, plain, accessible, and human. Do not invent testimonials, statistics, guarantees, features, or scarcity. Add brief notes where legal or product review is needed.`,
  },
  {
    id: "content-calendar-30",
    category: "social",
    tool: "ChatGPT",
    level: "beginner",
    language: "en",
    image: calendarImage,
    addedAt: "2026-12-04",
    skill: "social-content",
    keywords: ["instagram", "tiktok", "posts", "calendar", "captions", "محتوى", "منشورات"],
    title: { en: "30-Day Content Calendar", ar: "خطة محتوى لمدة 30 يومًا" },
    description: {
      en: "A month of post ideas with hooks, formats and captions.",
      ar: "شهر كامل من أفكار المنشورات مع افتتاحيات وصيغ وتعليقات.",
    },
    whatItDoes: {
      en: "Plans a balanced month of content so you never start from a blank page.",
      ar: "يخطط لشهر متوازن من المحتوى حتى لا تبدأ من صفحة فارغة.",
    },
    howTo: textHowTo,
    prompt: `Act as a social content strategist. Build a 30-day calendar for [BRAND] on [PLATFORM], for [AUDIENCE] in [MARKET]. Brand offer: [OFFER]; voice: [VOICE]; goal: [GOAL]; posting capacity: [DAYS/PER WEEK]; dates/time zone: [OPTIONAL]. Use these three content ratios across the month: 12 educational, 12 inspirational/community, and 6 promotional ideas. For every day provide: date or Day 1–30, pillar, format suited to the platform, hook, concise caption, CTA, and a production note. Vary angles; do not repeat the same hook or offer. Keep claims within supplied facts, label assumptions, and avoid engagement bait. If platform or audience constraints are missing, ask up to 3 questions or state assumptions. Finish with a short batching plan and a checklist for reviewing accuracy, accessibility, and disclosure requirements.`,
  },
  {
    id: "research-brief",
    category: "writing",
    tool: "Gemini",
    level: "advanced",
    language: "en",
    image: researchImage,
    addedAt: "2026-12-03",
    skill: "research-methods",
    keywords: ["research", "sources", "analysis", "report", "بحث", "مصادر"],
    title: { en: "Deep Research Brief", ar: "موجز بحث معمّق" },
    description: {
      en: "A rigorous research plan with sources, questions and synthesis.",
      ar: "خطة بحث دقيقة مع مصادر وأسئلة وتلخيص.",
    },
    whatItDoes: {
      en: "Structures a research task so the model shows its sources and marks uncertainty instead of guessing.",
      ar: "ينظّم مهمة البحث ليعرض النموذج مصادره ويوضح مواضع عدم اليقين بدل التخمين.",
    },
    howTo: textHowTo,
    prompt: `Act as a rigorous research analyst. Investigate [TOPIC] for [AUDIENCE/PURPOSE], focusing on [GEOGRAPHY] and [TIME PERIOD]. First list the 5 decision-relevant questions and the best source types for each. Then synthesize the current evidence, areas of agreement, meaningful disagreement, and what remains unknown. For each factual claim, cite a traceable source with author/organization, title, publication date, and direct URL when available; prioritize primary documents, peer-reviewed research, official statistics, and reputable reporting. Never invent citations or imply you accessed a source you could not inspect. Distinguish evidence from interpretation, note conflicting findings and limitations, and mark uncited or uncertain statements explicitly. End with a concise executive summary, a source list, and 3 useful follow-up questions. If browsing is unavailable, say so and provide a research plan rather than presenting stale knowledge as current.`,
  },
  {
    id: "weekly-review-system",
    category: "automation",
    tool: "Gemini",
    level: "intermediate",
    language: "en",
    image: calendarImage,
    addedAt: "2026-12-02",
    skill: "workflow-automation",
    keywords: ["planning", "productivity", "tasks", "weekly", "تخطيط", "إنتاجية"],
    title: { en: "Weekly Review System", ar: "نظام المراجعة الأسبوعية" },
    description: {
      en: "Turn scattered notes into a clear weekly plan and priorities.",
      ar: "حوّل ملاحظاتك المتفرقة إلى خطة أسبوعية وأولويات واضحة.",
    },
    whatItDoes: {
      en: "Groups your tasks, finds the three that matter most and builds a day-by-day plan.",
      ar: "يجمع مهامك ويحدد أهم ثلاث منها ويبني خطة يومية.",
    },
    howTo: textHowTo,
    prompt: `Act as a practical weekly-planning assistant. Use only the notes, tasks, deadlines, and calendar I provide below; do not invent meetings, durations, dependencies, or commitments. Week of: [DATES/TIME ZONE]. Working hours and fixed commitments: [PASTE]. Tasks, notes, and deadlines: [PASTE]. Energy or personal constraints: [OPTIONAL]. Organize the inputs into themes, flag conflicts and missing information, then recommend the 3 highest-impact priorities with a brief rationale. Identify items to defer, delegate, clarify, or drop, but label each recommendation. Build a realistic day-by-day plan using only available calendar space; use time blocks only when durations are supplied or clearly mark estimates. Leave buffer time and surface overloaded days. End with a short carry-over list and 3 reflection questions.`,
  },
  {
    id: "market-validation-sprint",
    featured: true,
    category: "business",
    tool: "ChatGPT",
    level: "intermediate",
    language: "en",
    image: brandImage,
    addedAt: "2026-12-12",
    skill: "business-validation",
    keywords: ["startup", "business", "market", "validation", "MVP", "مشروع", "سوق"],
    title: { en: "Validate the Idea Before You Build", ar: "اختبر الفكرة قبل أن تبنيها" },
    description: {
      en: "Turn a promising idea into a small, evidence-seeking test plan.",
      ar: "حوّل الفكرة الواعدة إلى خطة اختبار صغيرة تبحث عن أدلة حقيقية.",
    },
    whatItDoes: {
      en: "Surfaces the riskiest assumptions and gives you low-cost ways to test demand before investing heavily.",
      ar: "يكشف الافتراضات الأكثر خطورة ويقترح طرقًا قليلة التكلفة لاختبار الطلب قبل الاستثمار الكبير.",
    },
    howTo: textHowTo,
    prompt: `Act as a practical early-stage venture analyst. Evaluate this idea: [IDEA]. Intended customer: [CUSTOMER]. Market/region: [MARKET]. Founder constraints: [BUDGET, TIME, SKILLS]. Current evidence: [OBSERVATIONS, INTERVIEWS, SALES, OR NONE]. First ask up to 3 clarifying questions only if a missing fact changes the recommendation. Separate known facts, assumptions, and hypotheses. Identify the 5 riskiest assumptions and rank them by impact and uncertainty. Suggest a lean 14-day validation sprint with 3 tests, exact audience, low-cost method, success/failure signals, and what decision each result would support. Include 5 non-leading customer interview questions, a one-sentence MVP scope, likely alternatives customers use today, and a simple bottom-up market-sizing approach with inputs clearly labeled. Do not invent market statistics, claim demand is proven, or recommend building a full product before testing. End with the single next action the founder can complete today.`,
  },
  {
    id: "study-sprint-plan",
    featured: true,
    category: "education",
    tool: "ChatGPT",
    level: "beginner",
    language: "en",
    image: calendarImage,
    addedAt: "2026-12-12",
    skill: "study-sprint",
    keywords: ["study", "learning", "exam", "revision", "مذاكرة", "تعلم", "اختبار"],
    title: { en: "A Study Plan That Fits Real Life", ar: "خطة مذاكرة تناسب حياتك" },
    description: {
      en: "Build a flexible study sprint around your actual time, energy and exam date.",
      ar: "أنشئ خطة مذاكرة مرنة تراعي وقتك وطاقتك وموعد اختبارك الفعلي.",
    },
    whatItDoes: {
      en: "Turns a syllabus and available hours into short, focused sessions with review and catch-up room.",
      ar: "يحوّل المنهج والساعات المتاحة إلى جلسات قصيرة ومركّزة مع وقت للمراجعة والتدارك.",
    },
    howTo: textHowTo,
    prompt: `You are a supportive study coach. Help me prepare for [SUBJECT/EXAM] by [DATE]. Topics and confidence for each (1–5): [LIST]. Realistic study windows and time zone: [DAYS/HOURS]. Other commitments, energy patterns, and access needs: [DETAILS]. First ask up to 3 concise questions if the exam format or available time is unclear; otherwise state assumptions. Create a day-by-day plan using focused blocks of 25–50 minutes, active recall, spaced review, and mixed practice. For each session, name the topic, a concrete task, and a quick way to check understanding. Reserve one lighter catch-up block and protect sleep and breaks. Include a 10-minute diagnostic to start, a weekly self-test, and a fallback plan for a missed day that does not overload the next one. Keep the plan encouraging and realistic; do not promise a grade or assume hours I did not provide.`,
  },
  {
    id: "data-story-snapshot",
    featured: true,
    category: "data",
    tool: "Gemini",
    level: "advanced",
    language: "en",
    image: researchImage,
    addedAt: "2026-12-12",
    skill: "data-storytelling",
    keywords: ["data", "analysis", "dashboard", "metrics", "insights", "بيانات", "تحليل"],
    title: { en: "Find the Story Hidden in Your Data", ar: "اكتشف القصة داخل بياناتك" },
    description: {
      en: "Move from a raw spreadsheet to a careful, decision-ready data story.",
      ar: "انتقل من جدول خام إلى قصة بيانات دقيقة تساعد على اتخاذ القرار.",
    },
    whatItDoes: {
      en: "Guides a model to inspect the supplied data, show its reasoning trail and avoid unsupported conclusions.",
      ar: "يوجّه النموذج لفحص البيانات المقدمة وتوضيح خطوات التحليل وتجنب الاستنتاجات غير المدعومة.",
    },
    howTo: textHowTo,
    prompt: `Act as a careful data analyst. I will provide [CSV/TABLE] and want to answer [DECISION QUESTION] for [AUDIENCE]. Define each column if known: [DATA DICTIONARY]. Period, units, and context: [DETAILS]. Begin by checking row count, date range, missing values, duplicates, outliers, and inconsistent units; show what you checked and flag anything that limits confidence. Use only the supplied data. Then identify up to 5 decision-relevant patterns, quantify each with the exact metric and comparison, and distinguish observation from explanation. Suggest 3 clear charts with axes, units, and the question each answers. Include a concise headline, an executive summary, caveats, and 3 follow-up questions or data fields that would improve the analysis. Do not invent values, imply causation from correlation, or hide small sample sizes. If the data cannot support the requested conclusion, say so and propose a safer next analysis.`,
  },
];

export const skills: Skill[] = [
  {
    id: "product-photography",
    level: "beginner",
    minutes: 10,
    promptIds: ["editorial-product-still-life", "ecommerce-hero-shot", "cafe-product-photo"],
    name: { en: "Product Photography with AI", ar: "تصوير المنتجات بالذكاء الاصطناعي" },
    learn: {
      en: "Turn phone snapshots into clean, studio-quality product images without changing the product.",
      ar: "حوّل صور الهاتف إلى صور منتجات احترافية دون تغيير المنتج نفسه.",
    },
    steps: [
      { en: "Shoot a sharp reference photo", ar: "التقط صورة مرجعية واضحة" },
      { en: "Tell the model what must stay identical", ar: "أخبر النموذج بما يجب أن يبقى كما هو" },
      { en: "Describe surface, light and space", ar: "صف السطح والإضاءة والمساحة" },
    ],
  },
  {
    id: "cinematic-video",
    level: "intermediate",
    minutes: 15,
    promptIds: ["cinematic-dawn-shot"],
    name: { en: "Cinematic Video Creation", ar: "صناعة فيديو سينمائي" },
    learn: {
      en: "Write shot descriptions with camera motion, lens, light and sound.",
      ar: "اكتب وصف اللقطات مع حركة الكاميرا والعدسة والإضاءة والصوت.",
    },
    steps: [
      { en: "Break the story into shots", ar: "قسّم القصة إلى لقطات" },
      { en: "Set camera motion and timing", ar: "حدّد حركة الكاميرا والتوقيت" },
      { en: "Add light, grain and sound", ar: "أضف الإضاءة والحبيبات والصوت" },
    ],
  },
  {
    id: "logo-design",
    level: "intermediate",
    minutes: 12,
    promptIds: ["brand-identity-brief"],
    name: { en: "Professional Logo Design", ar: "تصميم شعار احترافي" },
    learn: {
      en: "Start from strategy, then brief an image tool for marks that fit the brand.",
      ar: "ابدأ بالاستراتيجية ثم وجّه أداة الصور لتصميم شعارات تناسب العلامة.",
    },
    steps: [
      { en: "Define positioning and audience", ar: "حدّد التموضع والجمهور" },
      { en: "Choose a palette and type", ar: "اختر الألوان والخطوط" },
      { en: "Generate and refine marks", ar: "أنشئ الشعارات وحسّنها" },
    ],
  },
  {
    id: "website-planning",
    level: "beginner",
    minutes: 8,
    promptIds: ["landing-page-copy"],
    name: { en: "AI Website Planning", ar: "تخطيط المواقع بالذكاء الاصطناعي" },
    learn: {
      en: "Plan the structure and copy of a page before you design it.",
      ar: "خطّط لهيكل الصفحة ونصوصها قبل تصميمها.",
    },
    steps: [
      { en: "State the visitor's goal", ar: "حدّد هدف الزائر" },
      { en: "Outline sections in order", ar: "رتّب أقسام الصفحة" },
      { en: "Write and tighten the copy", ar: "اكتب النصوص واختصرها" },
    ],
  },
  {
    id: "social-content",
    level: "beginner",
    minutes: 9,
    promptIds: ["content-calendar-30", "research-brief"],
    name: { en: "Social Media Content Creation", ar: "صناعة محتوى التواصل الاجتماعي" },
    learn: {
      en: "Build a month of posts with clear pillars, hooks and captions.",
      ar: "ابنِ شهرًا من المنشورات بمحاور واضحة وافتتاحيات وتعليقات.",
    },
    steps: [
      { en: "Pick three content pillars", ar: "اختر ثلاثة محاور للمحتوى" },
      { en: "Write hooks before captions", ar: "اكتب الافتتاحية قبل التعليق" },
      { en: "Batch and schedule", ar: "جهّز المنشورات دفعة واحدة وجدولها" },
    ],
  },
  {
    id: "research-methods",
    level: "advanced",
    minutes: 14,
    promptIds: ["research-brief"],
    name: { en: "Evidence-Led Research", ar: "البحث القائم على الأدلة" },
    learn: {
      en: "Frame research questions, assess source quality, and communicate uncertainty clearly.",
      ar: "صغ أسئلة البحث وقيّم جودة المصادر ووضّح مواطن عدم اليقين.",
    },
    steps: [
      {
        en: "Define the scope, audience, and time period",
        ar: "حدّد النطاق والجمهور والفترة الزمنية",
      },
      { en: "Prioritize primary and traceable sources", ar: "قدّم المصادر الأولية والقابلة للتحقق" },
      {
        en: "Separate evidence, interpretation, and unknowns",
        ar: "افصل بين الأدلة والتفسير والمجهول",
      },
    ],
  },
  {
    id: "workflow-automation",
    level: "intermediate",
    minutes: 11,
    promptIds: ["weekly-review-system"],
    name: { en: "Workflow Automation", ar: "أتمتة سير العمل" },
    learn: {
      en: "Use AI to sort, prioritise and plan recurring work.",
      ar: "استخدم الذكاء الاصطناعي لفرز الأعمال المتكررة وترتيبها وتخطيطها.",
    },
    steps: [
      { en: "Collect inputs in one place", ar: "اجمع المدخلات في مكان واحد" },
      { en: "Ask for themes and priorities", ar: "اطلب المحاور والأولويات" },
      { en: "Turn it into a repeatable routine", ar: "حوّلها إلى روتين متكرر" },
    ],
  },
  {
    id: "business-validation",
    level: "intermediate",
    minutes: 13,
    promptIds: ["market-validation-sprint"],
    name: { en: "Startup Idea Validation", ar: "اختبار فكرة مشروع" },
    learn: {
      en: "Test the most uncertain parts of an idea before spending time building it.",
      ar: "اختبر أكثر جوانب الفكرة غموضًا قبل أن تنفق وقتك في بنائها.",
    },
    steps: [
      { en: "Write down the riskiest assumptions", ar: "دوّن الافتراضات الأكثر خطورة" },
      { en: "Choose a small real-world test", ar: "اختر اختبارًا واقعيًا صغيرًا" },
      { en: "Decide what evidence changes your plan", ar: "حدّد الدليل الذي سيغيّر خطتك" },
    ],
  },
  {
    id: "study-sprint",
    level: "beginner",
    minutes: 10,
    promptIds: ["study-sprint-plan"],
    name: { en: "Study Sprint Planning", ar: "خطة مذاكرة مركّزة" },
    learn: {
      en: "Make a flexible revision routine with recall, review and room for real life.",
      ar: "أنشئ روتين مراجعة مرنًا يجمع الاسترجاع والمراجعة ويراعي ظروف الحياة.",
    },
    steps: [
      { en: "Map topics and confidence", ar: "رتّب الموضوعات وحدّد مستوى ثقتك بها" },
      { en: "Schedule short active sessions", ar: "جدول جلسات قصيرة وتفاعلية" },
      { en: "Review, test and adjust", ar: "راجع واختبر وعدّل الخطة" },
    ],
  },
  {
    id: "data-storytelling",
    level: "advanced",
    minutes: 14,
    promptIds: ["data-story-snapshot"],
    name: { en: "Data Storytelling with AI", ar: "سرد البيانات بالذكاء الاصطناعي" },
    learn: {
      en: "Turn a table into clear evidence, useful charts and honest caveats.",
      ar: "حوّل الجدول إلى أدلة واضحة ورسوم مفيدة وملاحظات دقيقة.",
    },
    steps: [
      { en: "Check quality and context first", ar: "تحقق من جودة البيانات وسياقها أولًا" },
      { en: "Measure patterns, not assumptions", ar: "قِس الأنماط بدل الاعتماد على الافتراضات" },
      { en: "Share a concise evidence-led story", ar: "اعرض قصة موجزة تستند إلى الأدلة" },
    ],
  },
];

export const tools: { name: string; maker: string; use: L }[] = [
  { name: "ChatGPT", maker: "OpenAI", use: { en: "Writing & reasoning", ar: "الكتابة والتفكير" } },
  {
    name: "Gemini",
    maker: "Google",
    use: { en: "Research & image editing", ar: "البحث وتعديل الصور" },
  },
  { name: "Midjourney", maker: "Midjourney", use: { en: "Artistic images", ar: "صور فنية" } },
  { name: "Google Flow", maker: "Google", use: { en: "AI filmmaking", ar: "صناعة الأفلام" } },
  { name: "Veo", maker: "Google DeepMind", use: { en: "Video generation", ar: "توليد الفيديو" } },
  {
    name: "Runway",
    maker: "Runway",
    use: { en: "Video editing & motion", ar: "تحرير الفيديو والحركة" },
  },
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

export interface PromptFilter {
  q?: string | undefined;
  category?: string | undefined;
  tool?: string | undefined;
  skill?: string | undefined;
}
export function searchPrompts(f: PromptFilter) {
  const s = f.q?.trim().toLowerCase() ?? "";
  return latestPrompts().filter((p) => {
    if (f.category && p.category !== f.category) return false;
    if (f.tool && p.tool !== f.tool) return false;
    if (f.skill && p.skill !== f.skill) return false;
    if (!s) return true;
    const cat = getCategory(p.category);
    const sk = getSkill(p.skill);
    const hay = [
      p.title.en,
      p.title.ar,
      p.description.en,
      p.description.ar,
      p.tool,
      p.prompt,
      ...p.keywords,
      cat?.name.en ?? "",
      cat?.name.ar ?? "",
      sk?.name.en ?? "",
      sk?.name.ar ?? "",
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(s);
  });
}
