import { Outlet, createMemoryHistory, createRootRoute, createRoute, createRouter, RouterProvider } from "@tanstack/react-router";
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { OrbitGate } from "@/components/orbit-loading";

const BOOT_FLAG = "orbit-boot-seen";
const FIRST_VISIT_HOLD = 2600;
const RETURN_HOLD = 300;
const FADE = 700;

async function flush(ms = 0) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

async function mountApp() {
  const root = createRootRoute({ component: () => <OrbitGate><Outlet /></OrbitGate> });
  const home = createRoute({ getParentRoute: () => root, path: "/", component: () => <div>the app underneath</div> });
  const router = createRouter({
    routeTree: root.addChildren([home]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  render(<RouterProvider router={router} />);
  await flush();
}

describe("Loading screen", () => {
  beforeEach(() => {
    window.localStorage.clear();
    // The orrery loop is not what these tests are about; keep the clock still.
    vi.spyOn(window, "requestAnimationFrame").mockImplementation(() => 0);
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("covers the app with the nine grahas on a device's first visit", async () => {
    await mountApp();

    expect(document.querySelector(".orbit-splash-wrap")).not.toBeNull();
    expect(screen.getByRole("heading", { name: "Navgrah Orbit" })).toBeInTheDocument();
    expect(document.querySelectorAll(".orbit-splash-label")).toHaveLength(9);
    expect(screen.getByText("the app underneath")).toBeInTheDocument();
  });

  it("finishes the first loading screen and remembers the device", async () => {
    await mountApp();

    await flush(FIRST_VISIT_HOLD + FADE + 50);

    expect(document.querySelector(".orbit-splash-wrap")).toBeNull();
    expect(window.localStorage.getItem(BOOT_FLAG)).toBe("1");
    expect(screen.getByText("the app underneath")).toBeInTheDocument();
  });

  it("shows a brief loading screen again on every later load", async () => {
    window.localStorage.setItem(BOOT_FLAG, "1");
    await mountApp();

    expect(document.querySelector(".orbit-splash-wrap")).not.toBeNull();
    expect(document.querySelector(".orbit-splash-wrap")?.dataset.state).toBe("show");

    await flush(RETURN_HOLD + FADE + 50);

    expect(document.querySelector(".orbit-splash-wrap")).toBeNull();
    expect(window.localStorage.getItem(BOOT_FLAG)).toBe("1");
  });
});
