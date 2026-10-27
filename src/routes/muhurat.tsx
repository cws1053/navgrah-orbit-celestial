import { createFileRoute } from "@tanstack/react-router";
import { MuhuratPage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/muhurat")({
  head: () => pageHead("Today's Muhurat, Choghadiya & Hora", "Sunrise, sunset, moonrise, Rahu Kaal, Abhijit Muhurat, Choghadiya and Hora calculated for your location."),
  component: MuhuratPage,
});
