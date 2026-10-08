import { createFileRoute } from "@tanstack/react-router";
import { PalmReadingPage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/palm-reading")({
  head: () => pageHead("Palm Reading", "Explore palm lines, preview your photograph privately and discuss traditional palmistry with Bhaishree."),
  component: PalmReadingPage,
});