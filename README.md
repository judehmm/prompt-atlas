# Prompt Atlas

Build a premium, world-class bilingual AI prompt library and learning platform.

PROJECT PURPOSE:
Create a professional platform where anyone can discover, learn, and use high-quality AI prompts to create images, videos, designs, websites, content, and business projects.

IMPORTANT PRODUCT DECISIONS:

* The entire library is free. No subscriptions, paywalls, or premium restrictions.
* Support both Arabic and English.
* Include a language switcher.
* Arabic must use proper RTL layout; English must use LTR.
* Design for beginners and professionals.
* This is a prompt library and learning platform, NOT an AI generation tool.

DESIGN DIRECTION:
Create a distinctive premium editorial SaaS aesthetic.

* Elegant off-white and pearl background.
* Soft lavender and subtle icy-blue accents.
* Deep charcoal typography.
* Clean white cards with refined borders and soft shadows.
* Beautiful typography and generous whitespace.
* Custom elegant icons, no emoji icons.
* Subtle interactions only.
* Avoid generic AI website templates, excessive gradients, neon colors, and unnecessary visual effects.
* The result should feel like a professionally designed international product.

HOMEPAGE STRUCTURE:

1. NAVIGATION:

* Distinctive Prompt Atlas wordmark and compass-inspired mark.
* Explore.
* Categories.
* Latest Prompts.
* Skills & Tutorials.
* Favorites.
* Language switcher (EN / AR).
* Responsive mobile navigation.

2. HERO SECTION:
    Headline:
    “Create Better with the Right Prompt.”

Supporting text:
“Discover powerful prompts, learn practical AI skills, and turn your ideas into real results.”

Arabic version:
“اصنع نتائج أفضل باستخدام البرومبت المناسب.”

Include:

* A prominent search bar.
* Explore Library button.
* A small editorial visual showing the transformation from an initial result to an improved AI result.
* A clear message that the entire library is free.

3. EXPLORE CATEGORIES:
    Create visually appealing category cards for:

* Image Generation
* Video Creation
* Design & Branding
* Websites & Apps
* Social Media & Content
* Business & Entrepreneurship
* Writing & Research
* Automation & Productivity
* Education & Learning
* Data & Analysis

Each category should have a distinctive custom icon and a short description.

4. FEATURED PROMPTS:
    Create elegant prompt cards containing:

* Prompt title.
* Short description.
* Category.
* Compatible AI tool.
* Difficulty level.
* Preview image.
* View Prompt button.
* Copy button.

5. BEFORE & AFTER SHOWCASE:
    A visually impressive section demonstrating how a prompt transforms an initial image into a better result.
    The comparison must represent a genuine before-and-after example of applying the same prompt to the original input image. Do not use unrelated decorative images.
6. SKILLS & TUTORIALS:
    Show practical AI skills with clear step-by-step learning previews.
7. LATEST PROMPTS:
    Display recently added prompts in a clean responsive grid.
8. POPULAR AI TOOLS:
    Show tools such as ChatGPT, Gemini, Midjourney, Google Flow, Veo, Runway, Kling, and Flux.
9. FOOTER:
    Include navigation, categories, About, Contact, and a clear statement that the library is free.

FUNCTIONAL REQUIREMENTS:

* Build reusable components.
* Search interface.
* Category navigation.
* Responsive layouts for desktop, tablet, and mobile.
* Functional language switcher with correct RTL/LTR direction.
* Working navigation and buttons where destinations exist.
* Use realistic sample content, not lorem ipsum.
* Do not invent usage counts, ratings, or popularity statistics.
* Prepare the architecture for future Supabase integration.
* Keep content data separate from UI components.
* Use optimized images and lazy loading.
* Prioritize accessibility, SEO, and fast loading.

IMPORTANT:
For this first stage, focus on building the homepage and the visual design system. Do not build a complicated admin dashboard or unnecessary backend yet.

Make the design polished, cohesive, premium, and production-quality.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/ee3c97ec-d609-4ba3-871f-a0444ce6bddf).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
