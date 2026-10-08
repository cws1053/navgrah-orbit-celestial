import { createFileRoute } from "@tanstack/react-router";
import { KundliPage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/kundli")({
  head: () => pageHead("Kundli & Birth Charts", "Explore sixteen Vedic divisional chart types, sample planetary positions, dashas, compatibility and Kundli guidance."),
  component: KundliPage,
});