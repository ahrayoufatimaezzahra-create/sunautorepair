import Link from "next/link";

import { services } from "@/lib/data/services";
import { ServiceCard } from "@/components/service-card";
import { Button } from "@/components/ui/button";

export function ServicesOverview() {
  return (
    <section className="section bg-white" aria-labelledby="services-heading">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-primary-600">
            Our Services
          </p>
          <h2 id="services-heading" className="mt-2 text-3xl sm:text-4xl">
            Complete Auto Repair &amp; Maintenance
          </h2>
          <p className="mt-4 text-secondary-600">
            From routine maintenance to complex repairs, our ASE-certified technicians handle it
            all with the latest diagnostic technology and quality parts.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button asChild size="lg" variant="secondary">
            <Link href="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
