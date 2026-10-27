import {
  Outlet,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { AstrologyTools } from "@/components/orbit-free";

// The Astrology shortcut must carry every free tool, not a trimmed sample of them.
const toolNames = [
  "Kundli (Birth Chart)",
  "Horoscope Matching",
  "Ask a Question",
  "Career Counselling",
  "Brihat Kundli",
  "Horoscope 2026",
  "Lal Kitab Horoscope",
  "Sade Sati Report",
  "Varshphal",
  "Baby Name Suggestion",
  "Gochar Phal",
  "Life Report",
  "Hindi Kundli",
  "Numerology Calculator",
  "Love Horoscope",
  "Learn Astrology",
  "Gemstones Report",
  "Mangal Dosha",
  "Dasha Phal Analysis",
  "Ascendant Calculator",
  "Today's Rahu Kaal",
  "Kaalsarp Dosha",
  "Vastu Guide",
  "Palm Reading",
  "Face Reading",
  "Celebrity Horoscope",
];

function mountAstrologyTools() {
  const root = createRootRoute({ component: () => <Outlet /> });
  const leaf = (path: string) =>
    createRoute({ getParentRoute: () => root, path, component: () => <div /> });
  const home = createRoute({
    getParentRoute: () => root,
    path: "/",
    component: () => <AstrologyTools onSelect={() => {}} />,
  });
  const router = createRouter({
    routeTree: root.addChildren([
      home,
      leaf("/kundli"),
      leaf("/vastu"),
      leaf("/palm-reading"),
      leaf("/face-reading"),
      leaf("/consult"),
    ]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  render(<RouterProvider router={router} />);
  return router;
}

describe("Astrology shortcut tools", () => {
  afterEach(cleanup);

  it("lists all 26 free horoscope and astrology tools", async () => {
    const router = await mountAstrologyTools();
    await router.load();
    toolNames.forEach((name) => expect(screen.getByText(name)).toBeInTheDocument());
    expect(toolNames).toHaveLength(26);
  });

  it("opens the Rahu Kaal calculator with its approximate time", async () => {
    const router = await mountAstrologyTools();
    await router.load();
    await act(async () => {
      fireEvent.click(screen.getByText("Today's Rahu Kaal"));
    });
    expect(await screen.findByText(/approximate, from a 6:00 AM sunrise/)).toBeInTheDocument();
    expect(screen.getByText("Ask Bhaishree personally")).toBeInTheDocument();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });
  });
});
