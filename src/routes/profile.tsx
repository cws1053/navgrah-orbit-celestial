import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/profile")({
  head: () => pageHead("Your Profile", "Manage your personal details and birth information."),
  component: ProfilePage,
});
