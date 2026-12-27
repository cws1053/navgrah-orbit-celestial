import { createFileRoute } from "@tanstack/react-router";
import { BooksPage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/books/")({
  head: () =>
    pageHead(
      "Books",
      "Read spiritual books inside Navgrah Orbit, including sample editions of The Lamp of the Nine Grahas and The Five Great Elements in the in-app reader.",
    ),
  component: BooksPage,
});
