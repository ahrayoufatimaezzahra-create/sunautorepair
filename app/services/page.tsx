import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import { services } from "@/lib/data/services";
import { iconMap } from "@/lib/icon-map";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CtaSection } from "@/components/sections/cta-section";
import { BreadcrumbSchema } from "@/components/schema-org";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Our Auto Repair Services",
  description:
    "Explore Sun Auto Repair's full range of services: engine repair, brake service, oil changes, tire services, transmission repair, electrical diagnostics, A/C repair, and preventive maintenance.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: `Our Auto Repair Services | ${siteConfig.name}`,
    description:
      "Explore Sun Auto Repair's full range of services, from engine repair to preventive maintenance.",
    url: `${siteConfig.url}/services`,
  },
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: "/" }, { name: "Services", url: "/services" }]} />

      <section className="bg-secondary-900 py-16 text-center md:py-24">
        <div className="container-tight">
          <p className="text-sm font-bold uppercase tracking-wider text-primary-400">Services</p>
          <h1 className="mt-2 text-4xl text-white sm:text-5xl">Complete Auto Repair Services</h1>
          <p className="mx-auto mt-4 max-w-2xl text-secondary-300">
            Every service is performed by ASE-certified technicians using quality parts, backed
            by a 12-month / 12,000-mile nationwide warranty. Browse our services below or get in
            touch for a free estimate.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-tight grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Card key={service.slug} className="group flex h-full flex-col transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100 text-primary-600 transition-colors group-hover:bg-primary group-hover:text-secondary-900">
                    {Icon && <Icon className="h-6 w-6" aria-hidden="true" />}
                  </div>
                  <CardTitle className="mt-2">
                    <Link href={`/services/${service.slug}`} className="hover:text-primary-600">
                      {service.name}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <p className="flex-1 text-sm text-secondary-600">{service.shortDescription}</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-secondary-500">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {service.estimatedTime}
                    </span>
                    <span className="rounded-full bg-secondary-100 px-2.5 py-1 text-secondary-700">
                      From {service.startingPrice}
                    </span>
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700"
                  >
                    View details &amp; benefits
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
