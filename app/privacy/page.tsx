import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${brand.name} collects and uses your data.`,
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-24 text-white/85">
      <Link href="/" className="text-sm text-stellar-sun">
        &larr; Back
      </Link>
      <h1 className="mt-6 font-display text-4xl font-bold text-white">
        Privacy Policy
      </h1>
      <p className="mt-6">
        {brand.name} collects the details you submit through our quote form
        (name, contact details, postcode and project information) solely to
        respond to your enquiry and design a solar proposal.
      </p>
      <p className="mt-4">
        We do not sell your data. We retain enquiry data only as long as needed
        to provide our services. To request access or deletion, contact{" "}
        <a className="text-stellar-sun" href={`mailto:${brand.email}`}>
          {brand.email}
        </a>
        .
      </p>
      <p className="mt-4 text-sm text-white/50">
        This is placeholder copy. Replace with your reviewed legal policy before
        launch.
      </p>
    </main>
  );
}
