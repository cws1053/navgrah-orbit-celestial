import { createFileRoute } from "@tanstack/react-router";
import { FaceReadingPage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/face-reading")({
  head: () => pageHead("Face Reading", "Discover the Samudrika Shastra tradition and prepare for a respectful face-reading consultation with Bhaishree."),
  component: FaceReadingPage,
});