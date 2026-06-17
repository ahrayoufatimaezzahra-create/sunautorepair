import type { Metadata } from "next";

import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name}, explaining how we collect, use, and protect your information.`,
  alternates: {
    canonical: "/privacy-policy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section bg-white">
      <div className="container-tight max-w-3xl">
        <h1 className="text-4xl">Privacy Policy</h1>
        <p className="mt-2 text-sm text-secondary-500">Last updated: January 1, 2026</p>

        <div className="mt-8 space-y-6 text-secondary-600">
          <p>
            {siteConfig.name} ("we", "us", or "our") respects your privacy. This Privacy Policy
            explains how we collect, use, and safeguard information when you visit{" "}
            {siteConfig.url} or use our services.
          </p>

          <h2 className="text-2xl text-secondary-900">Information We Collect</h2>
          <p>
            When you fill out our contact or appointment booking forms, we collect information
            such as your name, email address, phone number, vehicle details, and any message you
            provide. We also use standard analytics tools to understand how visitors use our
            website (e.g., pages visited, device type, general location).
          </p>

          <h2 className="text-2xl text-secondary-900">How We Use Your Information</h2>
          <p>
            We use the information you provide to respond to inquiries, schedule appointments,
            communicate about your vehicle service, and — if you opt in — send newsletters with
            maintenance tips and special offers. We do not sell your personal information to
            third parties.
          </p>

          <h2 className="text-2xl text-secondary-900">Cookies</h2>
          <p>
            Our website may use cookies and similar technologies to improve your browsing
            experience and analyze site traffic. You can disable cookies through your browser
            settings, though some site features may not function properly.
          </p>

          <h2 className="text-2xl text-secondary-900">Your Rights</h2>
          <p>
            You may request access to, correction of, or deletion of your personal information at
            any time by contacting us at{" "}
            <a href={`mailto:${siteConfig.email}`} className="font-semibold text-primary-600 hover:text-primary-700">
              {siteConfig.email}
            </a>
            . You may also unsubscribe from our newsletter at any time using the link provided in
            each email.
          </p>

          <h2 className="text-2xl text-secondary-900">Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at{" "}
            {siteConfig.address.full} or {siteConfig.phone}.
          </p>
        </div>
      </div>
    </section>
  );
}
