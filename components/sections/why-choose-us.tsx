import Image from "next/image";
import { ShieldCheck, Award, Wrench, DollarSign, Clock3, Users } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "ASE-Certified Technicians",
    description: "Every repair is performed by nationally certified, continuously trained experts.",
  },
  {
    icon: DollarSign,
    title: "Transparent, Upfront Pricing",
    description: "Free written estimates before any work begins — no surprise fees, ever.",
  },
  {
    icon: Clock3,
    title: "Fast Turnaround",
    description: "Most repairs completed same-day, with courtesy shuttle and loaner options.",
  },
  {
    icon: ShieldCheck,
    title: "12-Month / 12,000-Mile Warranty",
    description: "Nationwide warranty coverage on parts and labor for total peace of mind.",
  },
  {
    icon: Wrench,
    title: "State-of-the-Art Equipment",
    description: "Manufacturer-level diagnostic tools for accurate, efficient repairs.",
  },
  {
    icon: Users,
    title: "Family-Owned Since 2005",
    description: "A local business that treats every customer like a neighbor, not a number.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section bg-accent" aria-labelledby="why-choose-us-heading">
      <div className="container-tight grid items-center gap-12 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1625047509248-ec889cbff17f?q=80&w=1400&auto=format&fit=crop"
              alt="ASE-certified technician inspecting a vehicle on a lift in the Sun Auto Repair shop"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-secondary-900 p-6 text-white shadow-card sm:block">
            <p className="text-3xl font-extrabold text-primary">20+</p>
            <p className="text-sm text-secondary-300">Years Serving Phoenix</p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-sm font-bold uppercase tracking-wider text-primary-600">Why Choose Us</p>
          <h2 id="why-choose-us-heading" className="mt-2 text-3xl sm:text-4xl">
            Drivers Trust Sun Auto Repair — Here&apos;s Why
          </h2>
          <p className="mt-4 text-secondary-600">
            We've built our reputation one honest repair at a time. Here's what sets us apart
            from the dealership and the chain shops.
          </p>

          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <li key={reason.title} className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-100 text-primary-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-secondary-900">{reason.title}</h3>
                    <p className="mt-1 text-sm text-secondary-600">{reason.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
