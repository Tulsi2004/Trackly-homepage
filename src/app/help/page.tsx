import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Help Center — Trackly",
  description: "Get support and answers for using Trackly.",
};

export default function HelpCenterPage() {
  return (
    <PlaceholderPage eyebrow="Support" title="Help Center">
      <p>
        Our full help center is coming soon, with guides on setup, time
        tracking, reporting, and account management.
      </p>
      <p>
        Need help right now? Reach out to our team from the Contact section
        and we&apos;ll get back to you quickly.
      </p>
    </PlaceholderPage>
  );
}
