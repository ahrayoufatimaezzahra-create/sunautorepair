import Link from "next/link";
import { Phone, CalendarCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function CtaSection({
  title = "Ready to Get Your Vehicle Serviced?",
  subtitle = "Book your appointment online in under a minute, or call us directly to speak with our service team.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-primary">
      <div className="container-tight flex flex-col items-center gap-6 py-14 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <h2 className="text-3xl text-secondary-900 sm:text-4xl">{title}</h2>
          <p className="mt-3 max-w-xl text-secondary-800">{subtitle}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" variant="secondary">
            <Link href="/contact#booking">
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              Schedule Service
            </Link>
          </Button>
          <Button asChild size="lg" variant="white">
            <a href={`tel:${siteConfig.phoneRaw}`}>
              <Phone className="h-5 w-5" aria-hidden="true" />
              {siteConfig.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
