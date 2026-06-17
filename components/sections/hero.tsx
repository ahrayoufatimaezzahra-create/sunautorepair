import Image from "next/image";
import Link from "next/link";
import { Phone, CalendarCheck, ShieldCheck, Star, Clock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-secondary-900">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1632823469850-1b7b1e8b7e1f?q=80&w=2000&auto=format&fit=crop"
          alt="Mechanic working on a car engine in a professional auto repair shop"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 gradient-overlay" />
      </div>

      <div className="container-tight relative py-24 md:py-32 lg:py-40">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-primary-300 ring-1 ring-inset ring-white/20">
            <Star className="h-4 w-4 fill-current" aria-hidden="true" />
            Rated 4.9/5 by over 1,200 local drivers
          </div>

          <h1 className="text-balance text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
            Honest, Expert Auto Repair You Can{" "}
            <span className="text-primary">Trust</span>
          </h1>

          <p className="mt-6 max-w-xl text-balance text-lg text-secondary-200">
            From oil changes to full engine diagnostics, the ASE-certified team at{" "}
            {siteConfig.name} keeps Phoenix drivers safely on the road — with transparent
            pricing, same-day service, and a 12-month nationwide warranty.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contact#booking">
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                Schedule Service
              </Link>
            </Button>
            <Button asChild size="lg" variant="white">
              <a href={`tel:${siteConfig.phoneRaw}`}>
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call Now: {siteConfig.phone}
              </a>
            </Button>
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-sm font-semibold text-white">12-Month Warranty</dt>
                <dd className="text-sm text-secondary-300">Nationwide parts &amp; labor coverage</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-sm font-semibold text-white">Same-Day Service</dt>
                <dd className="text-sm text-secondary-300">Most repairs done while you wait</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Star className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <dt className="text-sm font-semibold text-white">{siteConfig.yearsInBusiness}+ Years</dt>
                <dd className="text-sm text-secondary-300">Trusted local family business</dd>
              </div>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
