import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { BookReader, books, type Book } from "@/components/orbit-books";

function chapterTitle(book: Book, index: number) {
  const chapter = book.chapters[index];
  if (!chapter) throw new Error(`Missing chapter ${index}`);
  return chapter.title;
}

async function mountReader(book: Book) {
  const root = createRootRoute({ component: () => <Outlet /> });
  const library = createRoute({
    getParentRoute: () => root,
    path: "/books",
    component: () => <div>Library</div>,
  });
  const reader = createRoute({
    getParentRoute: () => root,
    path: "/books/$bookId",
    component: () => <BookReader book={book} />,
  });
  const router = createRouter({
    routeTree: root.addChildren([library, reader]),
    history: createMemoryHistory({ initialEntries: [`/books/${book.id}`] }),
  });
  render(<RouterProvider router={router} />);
  await router.load();
  return router;
}

describe.each(books.map((book) => [book.title, book] as const))(
  "In-app book reader: %s",
  (_title, book) => {
    afterEach(cleanup);

    it("opens at the first chapter and turns to the next chapter", async () => {
      await mountReader(book);
      expect(
        screen.getByRole("heading", { level: 2, name: chapterTitle(book, 0) }),
      ).toBeInTheDocument();

      await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: /Next chapter/i }));
      });

      expect(
        screen.getByRole("heading", { level: 2, name: chapterTitle(book, 1) }),
      ).toBeInTheDocument();
      expect(screen.getByText(`Chapter 2 of ${book.chapters.length}`)).toBeInTheDocument();
    });

    it("jumps to a chapter from the contents list", async () => {
      await mountReader(book);
      await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: new RegExp(chapterTitle(book, 3)) }));
      });

      expect(
        screen.getByRole("heading", { level: 2, name: chapterTitle(book, 3) }),
      ).toBeInTheDocument();
      expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "4");
    });

    it("changes the reading text size and reaches the library link on the last chapter", async () => {
      await mountReader(book);
      const article = screen.getByRole("article");
      expect(article).toHaveAttribute("data-size", "standard");

      await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: "Larger text" }));
      });
      expect(screen.getByRole("article")).toHaveAttribute("data-size", "large");

      await act(async () => {
        fireEvent.click(
          screen.getByRole("button", {
            name: new RegExp(chapterTitle(book, book.chapters.length - 1)),
          }),
        );
      });
      expect(screen.getByRole("link", { name: /Back to library/i })).toBeInTheDocument();
    });
  },
);
