import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Privacy Policy — Trackly",
  description: "How Trackly collects, uses, and protects your data.",
};

export default function PrivacyPage() {
  return (
    <PlaceholderPage eyebrow="Legal" title="Privacy Policy">
      <p>
        This page will host Trackly&apos;s full privacy policy, explaining
        what data we collect, how it&apos;s used, and how it&apos;s
        protected.
      </p>
      <p>
        Have a question about data privacy before then? Reach out to our team
        and we&apos;ll be happy to help.
      </p>
    </PlaceholderPage>
  );
}
