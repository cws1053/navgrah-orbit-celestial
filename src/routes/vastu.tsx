import { createFileRoute } from "@tanstack/react-router";
import { VastuPage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/vastu")({
  head: () => pageHead("Vastu Shastra", "Explore home, office and construction Vastu topics, an interactive direction planner and consultation preparation."),
  component: VastuPage,
});