import { createFileRoute } from "@tanstack/react-router";
import { WelcomePage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/welcome")({
  head: () => pageHead("Welcome", "Navigate Your Life With power of the Planets....."),
  component: WelcomePage,
});
