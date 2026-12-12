import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/site/InfoPage";
import { pageMeta } from "@/lib/seo";
export const Route = createFileRoute("/contact")({
  head: () => pageMeta("Contact", "Contact information for Prompt Atlas."),
  component: () => <InfoPage contact />,
});
