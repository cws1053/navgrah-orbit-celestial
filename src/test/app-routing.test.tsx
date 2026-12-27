import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
  it.each(["/muhurat", "/blog", "/services", "/consult", "/bookings", "/profile", "/welcome", "/palm-reading", "/face-reading", "/kundli", "/vastu", "/books"])(
    "keeps %s directly accessible",
    (path) => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
      expect(router.matchRoutes(path).at(-1)?.routeId?.replace(/(.)\/$/, "$1")).toBe(path);
    },
  );
  it.each(["/books/lamp-of-the-nine-grahas", "/books/the-five-great-elements"])(
    "opens %s in the in-app reader route",
    (path) => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

      const matches = router.matchRoutes(path);

      expect(matches.at(-1)?.routeId).toBe("/books/$bookId");
    },
  );
});
