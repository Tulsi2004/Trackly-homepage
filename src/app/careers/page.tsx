import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = {
  title: "Careers — Trackly",
  description: "Join the team building Trackly.",
};

export default function CareersPage() {
  return (
    <PlaceholderPage eyebrow="Careers" title="Help us build the future of workforce intelligence">
      <p>
        We&apos;re not actively hiring through this page yet, but we&apos;re
        always excited to hear from people passionate about productivity,
        analytics, and workforce technology.
      </p>
      <p>
        Check back soon for open roles, or reach out directly if you&apos;d
        like to introduce yourself.
      </p>
    </PlaceholderPage>
  );
}
