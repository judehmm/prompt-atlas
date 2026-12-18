import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/site/Home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prompt Library — Free AI Prompts & Skills in English and Arabic" },
      {
        name: "description",
        content:
          "Discover free, high-quality AI prompts for images, video, design, websites, content and business — plus practical step-by-step AI skills.",
      },
      { property: "og:title", content: "Prompt Library — Better Prompts. Better Possibilities." },
      {
        property: "og:description",
        content: "A free bilingual library of AI prompts and practical skills.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});
