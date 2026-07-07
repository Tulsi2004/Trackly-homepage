import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Terms & Conditions — Trackly",
  description: "The terms and conditions for using Trackly.",
};

export default function TermsPage() {
  return (
    <PlaceholderPage eyebrow="Legal" title="Terms & Conditions">
      <p>
        This page will host Trackly&apos;s full terms and conditions
        governing use of the platform.
      </p>
      <p>
        Questions about our terms? Contact our team and we&apos;ll get back
        to you promptly.
      </p>
    </PlaceholderPage>
  );
}
