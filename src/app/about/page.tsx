import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "About — Trackly",
  description: "Learn about Trackly's mission to bring clarity to workforce productivity.",
};

export default function AboutPage() {
  return (
    <PlaceholderPage eyebrow="About" title="Building clarity into workforce management">
      <p>
        Trackly was built to help businesses replace guesswork with real
        visibility into how their teams work — without adding friction for
        employees.
      </p>
      <p>
        We believe productivity data should help teams improve, not create
        surveillance culture. Every feature we build starts from that
        principle.
      </p>
    </PlaceholderPage>
  );
}
