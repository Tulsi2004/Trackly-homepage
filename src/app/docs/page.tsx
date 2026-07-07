import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Documentation — Trackly",
  description: "Technical documentation for the Trackly platform.",
};

export default function DocsPage() {
  return (
    <PlaceholderPage eyebrow="Documentation" title="Documentation">
      <p>
        Detailed setup guides, integration docs, and API references are on
        the way.
      </p>
      <p>
        Already a Trackly customer? Log in to the application for in-product
        guides tailored to your workspace.
      </p>
    </PlaceholderPage>
  );
}
