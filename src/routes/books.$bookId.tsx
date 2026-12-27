import { createFileRoute, notFound } from "@tanstack/react-router";
import { BookReaderPage } from "@/components/orbit-app";
import { getBook } from "@/components/orbit-books";

export const Route = createFileRoute("/books/$bookId")({
  loader: ({ params }) => {
    const book = getBook(params.bookId);
    if (!book) throw notFound();
    return { book };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Book unavailable · Navgrah Orbit" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { book } = loaderData;
    return {
      meta: [
        { title: `${book.title} · Navgrah Orbit` },
        { name: "description", content: book.description },
        { property: "og:title", content: book.title },
        { property: "og:description", content: book.description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
      links: [{ rel: "canonical", href: `/books/${book.id}` }],
    };
  },
  component: Reader,
});

function Reader() {
  const { book } = Route.useLoaderData();
  return <BookReaderPage book={book} />;
}
