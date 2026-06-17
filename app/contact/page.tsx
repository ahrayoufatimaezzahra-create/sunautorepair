import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, AlertTriangle } from "lucide-react";

import { siteConfig } from "@/lib/site-config";
import { ContactForm } from "@/components/contact-form";
import { BookingForm } from "@/components/booking-form";
import { BreadcrumbSchema } from "@/components/schema-org";

export const metadata: Metadata = {
  title: "Contact Us & Schedule Service",
  description:
    "Contact Sun Auto Repair to schedule service, ask a question, or get a free estimate. Call, email, or book your appointment online. Visit our Phoenix, AZ shop today.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: "/" }, { name: "Contact", url: "/contact" }]} />

      <section className="bg-secondary-900 py-16 text-center md:py-24">
        <div className="container-tight">
          <p className="text-sm font-bold uppercase tracking-wider text-primary-400">Contact Us</p>
          <h1 className="mt-2 text-4xl text-white sm:text-5xl">We&apos;re Here to Help</h1>
          <p className="mx-auto mt-4 max-w-2xl text-secondary-300">
            Have a question, need a quote, or ready to book your next service? Reach out using
            any of the methods below.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-tight grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-secondary-100 p-6 text-center shadow-card">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary-600">
              <Phone className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-base font-semibold text-secondary-900">Phone</h2>
            <a href={`tel:${siteConfig.phoneRaw}`} className="mt-1 block text-secondary-600 hover:text-primary-600">
              {siteConfig.phone}
            </a>
          </div>
          <div className="rounded-2xl border border-secondary-100 p-6 text-center shadow-card">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary-600">
              <Mail className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-base font-semibold text-secondary-900">Email</h2>
            <a href={`mailto:${siteConfig.email}`} className="mt-1 block break-all text-secondary-600 hover:text-primary-600">
              {siteConfig.email}
            </a>
          </div>
          <div className="rounded-2xl border border-secondary-100 p-6 text-center shadow-card">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary-600">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-base font-semibold text-secondary-900">Address</h2>
            <a
              href={siteConfig.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block text-secondary-600 hover:text-primary-600"
            >
              {siteConfig.address.full}
            </a>
          </div>
          <div className="rounded-2xl border border-secondary-100 p-6 text-center shadow-card">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary-600">
              <Clock className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-base font-semibold text-secondary-900">Hours</h2>
            <p className="mt-1 text-secondary-600">Mon–Fri: 7AM–6PM</p>
            <p className="text-secondary-600">Sat: 8AM–4PM</p>
          </div>
        </div>
      </section>

      <section className="bg-destructive">
        <div className="container-tight flex flex-col items-center gap-3 py-6 text-center text-white sm:flex-row sm:justify-center sm:text-left">
          <AlertTriangle className="h-6 w-6 shrink-0" aria-hidden="true" />
          <p className="text-sm sm:text-base">
            <strong>Broken down or need urgent help?</strong> Call our 24/7 emergency line at{" "}
            <a href={`tel:${siteConfig.emergencyPhoneRaw}`} className="font-bold underline underline-offset-2">
              {siteConfig.emergencyPhone}
            </a>{" "}
            for immediate assistance.
          </p>
        </div>
      </section>

      <section id="booking" className="section bg-accent scroll-mt-24">
        <div className="container-tight grid gap-12 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-card sm:p-8">
            <h2 className="text-2xl sm:text-3xl">Schedule an Appointment</h2>
            <p className="mt-2 text-secondary-600">
              Fill out the form below and our team will confirm your appointment within one
              business day.
            </p>
            <div className="mt-6">
              <BookingForm />
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-card sm:p-8">
            <h2 className="text-2xl sm:text-3xl">Send Us a Message</h2>
            <p className="mt-2 text-secondary-600">
              Have a general question or need a quote? Send us a message and we'll respond as
              soon as possible.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-tight">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-primary-600">Find Us</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">Visit Our Shop</h2>
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl shadow-card">
            <iframe
              src={siteConfig.mapsEmbedSrc}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map showing the location of ${siteConfig.name}`}
              className="w-full"
            />
          </div>
        </div>
      </section>
    </>
  );
}
