import { createFileRoute } from "@tanstack/react-router";
import { BlogPage, pageHead } from "@/components/orbit-app";
import { readLang, type Lang } from "@/components/orbit-blog";
export const Route = createFileRoute("/blog/")({
  validateSearch: (s: Record<string, unknown>): { lang?: Lang } => (s['lang'] === "hi" || s['lang'] === "gu" ? { lang: s["lang"] as Lang } : {}),
  head: () => pageHead("Festival, Pooja & Muhurat Blog", "Karva Chauth, Dhanteras, Diwali Lakshmi Puja and Chhath guides with muhurat timings in English, Hindi and Gujarati."),
  component: BlogIndex,
});
function BlogIndex() {
  const { lang } = Route.useSearch();
  return <BlogPage lang={readLang(lang)} />;
}
