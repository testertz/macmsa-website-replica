import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/content-page";
import content from "@/content/what-we-do.json";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/what-we-do")({
  head: () => pageHead(content),
  component: Page,
});
function Page() { return <ContentPage html={content.html} page="what-we-do" />; }
