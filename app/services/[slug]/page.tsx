import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, AlertTriangle, Phone, CalendarCheck } from "lucide-react";

import { services, getServiceBySlug } from "@/lib/data/services";
import { iconMap } from "@/lib/icon-map";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/sections/cta-section";
import { BreadcrumbSchema, ServiceSchema } from "@/components/schema-org";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.name,
    description: service.shortDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.name} | ${siteConfig.name}`,
      description: service.shortDescription,
      url: `${siteConfig.url}/services/${service.slug}`,
      images: [{ url: service.image, width: 1200, height: 630, alt: service.name }],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const Icon = iconMap[service.icon];
  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" },
          { name: service.name, url: `/services/${service.slug}` },
        ]}
      />
      <ServiceSchema name={service.name} description={service.shortDescription} url={`/services/${service.slug}`} />

      <section className="relative overflow-hidden bg-secondary-900 py-16 md:py-24">
        <div className="absolute inset-0">
          <Image
            src={service.image}
            alt={`${service.name} at ${siteConfig.name}`}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 gradient-overlay" />
        </div>
        <div className="container-tight relative">
          <nav aria-label="Breadcrumb" className="text-sm text-secondary-300">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-primary-400">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/services" className="hover:text-primary-400">Services</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-white" aria-current="page">{service.name}</li>
            </ol>
          </nav>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-secondary-900">
              {Icon && <Icon className="h-7 w-7" aria-hidden="true" />}
            </div>
            <h1 className="text-3xl text-white sm:text-4xl lg:text-5xl">{service.name}</h1>
          </div>
          <p className="mt-4 max-w-2xl text-secondary-200">{service.shortDescription}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contact#booking">
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                Schedule {service.name}
              </Link>
            </Button>
            <Button asChild size="lg" variant="white">
              <a href={`tel:${siteConfig.phoneRaw}`}>
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call Now: {siteConfig.phone}
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-tight grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-2xl sm:text-3xl">Overview</h2>
            <div className="mt-4 space-y-4 text-secondary-600">
              {service.description.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <h2 className="mt-10 text-2xl sm:text-3xl">Benefits</h2>
            <ul className="mt-4 space-y-3">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
                  <span className="text-secondary-700">{benefit}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-10 text-2xl sm:text-3xl">Signs You May Need This Service</h2>
            <ul className="mt-4 space-y-3">
              {service.signsYouNeedThis.map((sign) => (
                <li key={sign} className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
                  <span className="text-secondary-700">{sign}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-secondary-100 bg-accent p-6 shadow-card">
              <h3 className="text-lg font-semibold text-secondary-900">Service Details</h3>
              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="flex items-center gap-2 text-sm font-medium text-secondary-500">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    Estimated Time
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-secondary-900">{service.estimatedTime}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-secondary-500">Starting Price</dt>
                  <dd className="mt-1 text-base font-semibold text-secondary-900">{service.startingPrice}</dd>
                </div>
              </dl>
              <Button asChild size="lg" className="mt-6 w-full">
                <Link href="/contact#booking">Schedule This Service</Link>
              </Button>
            </div>

            <div className="rounded-2xl border border-secondary-100 bg-white p-6 shadow-card">
              <h3 className="text-lg font-semibold text-secondary-900">What&apos;s Included</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {service.whatsIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-500" aria-hidden="true" />
                    <span className="text-secondary-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-accent">
        <div className="container-tight">
          <h2 className="text-2xl sm:text-3xl">Related Services</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {otherServices.map((other) => {
              const OtherIcon = iconMap[other.icon];
              return (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="group flex flex-col rounded-xl border border-secondary-100 bg-white p-5 shadow-card transition-shadow hover:shadow-lg"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-600 transition-colors group-hover:bg-primary group-hover:text-secondary-900">
                    {OtherIcon && <OtherIcon className="h-5 w-5" aria-hidden="true" />}
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-secondary-900 group-hover:text-primary-600">{other.name}</h3>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection
        title={`Need ${service.name}?`}
        subtitle="Book your appointment online or call our team for a free estimate."
      />
    </>
  );
}
