import { BadgeCheck } from "lucide-react";

import { trustBadges } from "@/lib/data/testimonials";

export function TrustBadges() {
  return (
    <section className="border-y border-secondary-100 bg-white py-12" aria-labelledby="trust-badges-heading">
      <div className="container-tight">
        <h2 id="trust-badges-heading" className="sr-only">
          Certifications and Trust Badges
        </h2>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {trustBadges.map((badge) => (
            <div key={badge.name} className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <BadgeCheck className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold text-secondary-800">{badge.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
