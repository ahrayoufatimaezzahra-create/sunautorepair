import type { Metadata } from "next";

import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for using ${siteConfig.name}'s website and services.`,
  alternates: {
    canonical: "/terms-of-service",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsOfServicePage() {
  return (
    <section className="section bg-white">
      <div className="container-tight max-w-3xl">
        <h1 className="text-4xl">Terms of Service</h1>
        <p className="mt-2 text-sm text-secondary-500">Last updated: January 1, 2026</p>

        <div className="mt-8 space-y-6 text-secondary-600">
          <p>
            These Terms of Service govern your use of the {siteConfig.name} website located at{" "}
            {siteConfig.url}. By accessing this website, you agree to these terms.
          </p>

          <h2 className="text-2xl text-secondary-900">Use of Website</h2>
          <p>
            This website is provided for informational purposes about our auto repair services,
            to request appointments, and to contact our team. You agree not to misuse the site,
            including submitting false information through our forms.
          </p>

          <h2 className="text-2xl text-secondary-900">Appointment Requests</h2>
          <p>
            Submitting an appointment request through our website does not guarantee a confirmed
            service time. All appointment requests are subject to confirmation by our team based
            on availability.
          </p>

          <h2 className="text-2xl text-secondary-900">Service Estimates</h2>
          <p>
            Pricing shown on this website (including "starting at" prices) is provided for
            general informational purposes only and may vary based on your vehicle's make,
            model, and the specific work required. A final estimate will be provided in writing
            prior to any repair work.
          </p>

          <h2 className="text-2xl text-secondary-900">Limitation of Liability</h2>
          <p>
            {siteConfig.name} is not liable for any damages arising from the use of, or inability
            to use, this website or the information contained within it.
          </p>

          <h2 className="text-2xl text-secondary-900">Changes to Terms</h2>
          <p>
            We may update these Terms of Service from time to time. Continued use of the website
            after changes are posted constitutes acceptance of the revised terms.
          </p>

          <h2 className="text-2xl text-secondary-900">Contact Us</h2>
          <p>
            Questions about these terms can be directed to {siteConfig.email} or{" "}
            {siteConfig.phone}.
          </p>
        </div>
      </div>
    </section>
  );
}
