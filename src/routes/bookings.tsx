import { createFileRoute } from "@tanstack/react-router";
import { BookingsPage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/bookings")({
  head: () => pageHead("Your Bookings", "View your consultation and pooja appointment requests."),
  component: BookingsPage,
});
