import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Sun, Facebook, Instagram, Youtube } from "lucide-react";

import { siteConfig, navLinks } from "@/lib/site-config";
import { services } from "@/lib/data/services";
import { NewsletterForm } from "@/components/newsletter-form";

export function Footer() {
  return (
    <footer className="bg-secondary-900 text-secondary-300">
      <div className="container-tight section grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2" aria-label={`${siteConfig.name} home`}>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-secondary-900">
              <Sun className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="font-display text-xl font-extrabold text-white leading-none">
              Sun Auto<span className="text-primary-500"> Repair</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed">
            Family-owned and operated since {siteConfig.founded}. Honest, ASE-certified auto
            repair and maintenance for Phoenix and the surrounding area.
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sun Auto Repair on Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary-800 transition-colors hover:bg-primary hover:text-secondary-900"
            >
              <Facebook className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sun Auto Repair on Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary-800 transition-colors hover:bg-primary hover:text-secondary-900"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sun Auto Repair on YouTube"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary-800 transition-colors hover:bg-primary hover:text-secondary-900"
            >
              <Youtube className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer navigation - services">
          <h3 className="font-display text-base font-bold text-white">Our Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="transition-colors hover:text-primary-400">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer navigation - site links">
          <h3 className="font-display text-base font-bold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-primary-400">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact#booking" className="transition-colors hover:text-primary-400">
                Schedule Service
              </Link>
            </li>
          </ul>

          <h3 className="mt-8 font-display text-base font-bold text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-500" aria-hidden="true" />
              <a href={siteConfig.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary-400">
                {siteConfig.address.full}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-primary-500" aria-hidden="true" />
              <a href={`tel:${siteConfig.phoneRaw}`} className="hover:text-primary-400">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-primary-500" aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-primary-400">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-base font-bold text-white">Business Hours</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {siteConfig.hours.map((h) => (
              <li key={h.day} className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-primary-500" aria-hidden="true" />
                  {h.day}
                </span>
                <span className="text-secondary-400">{h.time}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-8 font-display text-base font-bold text-white">Stay Updated</h3>
          <p className="mt-2 text-sm">Get seasonal maintenance tips and exclusive offers.</p>
          <div className="mt-4">
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="border-t border-secondary-800">
        <div className="container-tight flex flex-col items-center justify-between gap-3 py-6 text-xs text-secondary-400 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-primary-400">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-primary-400">Terms of Service</Link>
            <Link href="/sitemap.xml" className="hover:text-primary-400">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
