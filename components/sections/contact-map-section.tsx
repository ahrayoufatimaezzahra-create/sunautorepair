import { MapPin, Phone, Mail, Clock, PhoneCall } from "lucide-react";

import { siteConfig } from "@/lib/site-config";

export function ContactMapSection() {
  return (
    <section className="section bg-accent" aria-labelledby="visit-us-heading">
      <div className="container-tight">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-primary-600">Visit Us</p>
          <h2 id="visit-us-heading" className="mt-2 text-3xl sm:text-4xl">
            Find Us in Phoenix
          </h2>
          <p className="mt-4 text-secondary-600">
            Conveniently located with easy access and ample parking. Stop by or schedule your
            appointment online.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl shadow-card">
            <iframe
              src={siteConfig.mapsEmbedSrc}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "380px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map showing the location of ${siteConfig.name}`}
              className="h-full min-h-[380px] w-full"
            />
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-2xl bg-white p-6 shadow-card">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-secondary-900">
                <MapPin className="h-5 w-5 text-primary-500" aria-hidden="true" />
                Address
              </h3>
              <p className="mt-2 text-secondary-600">{siteConfig.address.full}</p>
              <a
                href={siteConfig.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-semibold text-primary-600 hover:text-primary-700"
              >
                Get Directions →
              </a>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 shadow-card">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-secondary-900">
                  <Phone className="h-5 w-5 text-primary-500" aria-hidden="true" />
                  Phone
                </h3>
                <a href={`tel:${siteConfig.phoneRaw}`} className="mt-2 block text-secondary-600 hover:text-primary-600">
                  {siteConfig.phone}
                </a>
                <a
                  href={`tel:${siteConfig.emergencyPhoneRaw}`}
                  className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-destructive hover:text-red-700"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  24/7 Emergency: {siteConfig.emergencyPhone}
                </a>
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-card">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-secondary-900">
                  <Mail className="h-5 w-5 text-primary-500" aria-hidden="true" />
                  Email
                </h3>
                <a href={`mailto:${siteConfig.email}`} className="mt-2 block break-all text-secondary-600 hover:text-primary-600">
                  {siteConfig.email}
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-card">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-secondary-900">
                <Clock className="h-5 w-5 text-primary-500" aria-hidden="true" />
                Business Hours
              </h3>
              <dl className="mt-3 space-y-1.5 text-sm">
                {siteConfig.hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4">
                    <dt className="text-secondary-600">{h.day}</dt>
                    <dd className="font-medium text-secondary-900">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
