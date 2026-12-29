import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/content-page";
import content from "@/content/resources.json";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/resources")({
  head: () => pageHead(content),
  component: Page,
});
function Page() { return <ContentPage html={content.html} page="resources" />; }
