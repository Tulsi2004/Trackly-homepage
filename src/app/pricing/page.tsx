import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Pricing — Trackly",
  description: "Trackly pricing plans are coming soon.",
};

export default function PricingPage() {
  return (
    <PlaceholderPage eyebrow="Pricing" title="Plans built for teams of every size">
      <p>
        We&apos;re putting the finishing touches on Trackly&apos;s pricing
        plans. Whether you&apos;re a small team or a large enterprise,
        flexible plans will be available soon.
      </p>
      <p>
        In the meantime, get started with Trackly and our team will help you
        find the right plan for your business.
      </p>
    </PlaceholderPage>
  );
}
