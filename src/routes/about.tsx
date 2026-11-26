import { createFileRoute } from "@tanstack/react-router";
import { AboutPage, pageHead } from "@/components/orbit-app";
export const Route = createFileRoute("/about")({
  head: () => pageHead("About Bhaishree", "Shastri Shree Manojbhai Shukal (Bhaishree) — 25 years of Vedic astrology, Vastu and pooja guidance from Dubai, UAE."),
  component: AboutPage,
});
