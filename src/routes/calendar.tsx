import { createFileRoute } from "@tanstack/react-router";
import { CalendarPage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/calendar")({
  head: () => pageHead("Hindu Calendar", "Hindu calendar with Ekadashi, Purnima, Amavasya, festivals and today's date highlighted."),
  component: CalendarPage,
});
