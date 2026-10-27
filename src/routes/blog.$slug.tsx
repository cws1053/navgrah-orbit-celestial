import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogPostPage } from "@/components/orbit-app";
import { posts, readLang, type Lang } from "@/components/orbit-blog";
export const Route = createFileRoute("/blog/$slug")({
  validateSearch: (s: Record<string, unknown>): { lang?: Lang } => (s['lang'] === "hi" || s['lang'] === "gu" ? { lang: s["lang"] as Lang } : {}),
  loaderDeps: ({ search }) => ({ lang: search.lang }),
  loader: ({ params, deps }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post, lang: readLang(deps['lang']) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Article unavailable · Navgrah Orbit" }, { name: "robots", content: "noindex" }] };
    const c = loaderData.post.copy[loaderData.lang];
    return {
      meta: [
        { title: `${c.title} · Navgrah Orbit` },
        { name: "description", content: c.description },
        { property: "og:title", content: c.title },
        { property: "og:description", content: c.description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
      links: [{ rel: "canonical", href: `/blog/${loaderData.post.slug}?lang=${loaderData.lang}` }],
    };
  },
  component: Post,
});
function Post() {
  const { post, lang } = Route.useLoaderData();
  return <BlogPostPage post={post} lang={lang} />;
}
