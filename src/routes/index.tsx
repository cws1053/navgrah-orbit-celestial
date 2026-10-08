import { createFileRoute } from "@tanstack/react-router";
import { HomePage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead("Home", "Explore daily zodiac predictions, Sanskrit mantras and their meanings, astrology, Vastu and poojas with Bhaishree."),
  component: HomePage,
});
