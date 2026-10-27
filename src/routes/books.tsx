import { createFileRoute } from "@tanstack/react-router";
import { BooksPage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/books")({
  head: () => pageHead("Books", "Sacred books and spiritual reading from Navgrah Orbit — coming soon."),
  component: BooksPage,
});
