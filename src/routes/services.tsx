import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/services")({
  head: () =>
    pageHead("Services & Pooja", "Explore sacred poojas, Bhagwad Katha and Vastu consultations."),
  component: ServicesPage,
});
