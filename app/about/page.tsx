import type { Metadata } from "next";
import Image from "next/image";
import { Award, BadgeCheck } from "lucide-react";

import { team, values } from "@/lib/data/team";
import { trustBadges } from "@/lib/data/testimonials";
import { CtaSection } from "@/components/sections/cta-section";
import { BreadcrumbSchema } from "@/components/schema-org";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Sun Auto Repair's story, our ASE-certified team, our certifications, and the values that have made us Phoenix's trusted auto repair shop since 2005.",
  alternates: {
    canonical: "/about",
  },
};

const workshopPhotos = [
  {
    src: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=1200&auto=format&fit=crop",
    alt: "Technician performing engine diagnostics at Sun Auto Repair",
  },
  {
    src: "https://images.unsplash.com/photo-1632823469850-1b7b1e8b7e1f?q=80&w=1200&auto=format&fit=crop",
    alt: "Vehicle on a lift in the Sun Auto Repair service bay",
  },
  {
    src: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?q=80&w=1200&auto=format&fit=crop",
    alt: "Sun Auto Repair technician using diagnostic equipment",
  },
  {
    src: "https://images.unsplash.com/photo-1486754735734-325b5831c3ad?q=80&w=1200&auto=format&fit=crop",
    alt: "Tire service bay at Sun Auto Repair",
  },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Home", url: "/" }, { name: "About Us", url: "/about" }]} />

      <section className="bg-secondary-900 py-16 text-center md:py-24">
        <div className="container-tight">
          <p className="text-sm font-bold uppercase tracking-wider text-primary-400">About Us</p>
          <h1 className="mt-2 text-4xl text-white sm:text-5xl">
            Our Story, Our Team, Our Promise
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-secondary-300">
            For over {siteConfig.yearsInBusiness} years, Sun Auto Repair has been Phoenix&apos;s
            go-to family-owned shop for honest, reliable auto care.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-tight grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl sm:text-4xl">Our Story</h2>
            <div className="mt-4 space-y-4 text-secondary-600">
              <p>
                Sun Auto Repair was founded in {siteConfig.founded} by master technician Robert
                &quot;Bobby&quot; Sun with a single goal: build a repair shop where customers
                never have to wonder if they're being told the truth. After years of working at
                dealerships where sales quotas often came before customer needs, Bobby opened a
                small two-bay garage on Sunrise Boulevard with that promise front and center.
              </p>
              <p>
                Two decades later, we've grown into a full-service auto repair and maintenance
                center with a team of ASE-certified technicians, state-of-the-art diagnostic
                equipment, and thousands of satisfied customers — but our values haven't changed.
                Every repair starts with an honest diagnosis, a clear explanation, and a fair
                price.
              </p>
              <p>
                Today, Sun Auto Repair proudly serves individual drivers, families, and local
                fleet operators across the Phoenix metro area, and we're just as committed to
                this community as the day we opened our doors.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1200&auto=format&fit=crop"
              alt="Founder of Sun Auto Repair working in the shop"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section bg-accent">
        <div className="container-tight">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-primary-600">
              Mission &amp; Values
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl">What Drives Us Every Day</h2>
            <p className="mt-4 text-secondary-600">
              Our mission is simple: keep our community safely on the road with honest,
              affordable, and expert auto care — every visit, every time.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl bg-white p-6 shadow-card">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-600">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-secondary-900">{value.title}</h3>
                <p className="mt-2 text-sm text-secondary-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-tight">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-primary-600">Our Team</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">Meet the Experts Behind Every Repair</h2>
            <p className="mt-4 text-secondary-600">
              Our technicians bring decades of combined experience and a shared commitment to
              honest, high-quality work.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className="relative mx-auto aspect-square w-full max-w-[200px] overflow-hidden rounded-2xl shadow-card">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.role} at ${siteConfig.name}`}
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 text-base font-semibold text-secondary-900">{member.name}</h3>
                <p className="text-sm font-medium text-primary-600">{member.role}</p>
                <p className="mt-2 text-sm text-secondary-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-accent">
        <div className="container-tight">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-primary-600">
              Certifications
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl">Certified &amp; Accredited</h2>
            <p className="mt-4 text-secondary-600">
              We invest in ongoing training and maintain industry certifications so you can trust
              every repair, every time.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {trustBadges.map((badge) => (
              <div key={badge.name} className="flex flex-col items-center gap-2 rounded-2xl bg-white p-5 text-center shadow-card">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                  <BadgeCheck className="h-7 w-7" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold text-secondary-800">{badge.name}</p>
                <p className="text-xs text-secondary-500">{badge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-tight">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-primary-600">Our Shop</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">Take a Look Inside</h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {workshopPhotos.map((photo) => (
              <div key={photo.src} className="relative aspect-square overflow-hidden rounded-xl shadow-card">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
