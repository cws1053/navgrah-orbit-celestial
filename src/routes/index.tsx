import { createFileRoute } from "@tanstack/react-router";
import { HomePage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead("Home", "Discover astrology, Vastu, auspicious moments and poojas with Bhaishree."),
  component: HomePage,
});
