import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/content-page";
import content from "@/content/store.json";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/store")({
  head: () => pageHead(content),
  component: Page,
});
function Page() { return <ContentPage html={content.html} page="store" />; }
