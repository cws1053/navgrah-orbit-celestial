import { createFileRoute } from "@tanstack/react-router";
import { ConsultPage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/consult")({
  head: () =>
    pageHead(
      "Consult Bhaishree",
      "Choose your date and time for an astrology consultation with Bhaishree.",
    ),
  component: ConsultPage,
});
