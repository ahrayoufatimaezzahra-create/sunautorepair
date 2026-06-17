export type Testimonial = {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  vehicle?: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sarah Mitchell",
    location: "Phoenix, AZ",
    rating: 5,
    vehicle: "2018 Honda CR-V",
    text:
      "Sun Auto Repair saved me from a dealership quote that was nearly double their price. They explained everything clearly, showed me the worn parts, and had my car ready the same day. I won't go anywhere else.",
  },
  {
    id: "t2",
    name: "Marcus Johnson",
    location: "Tempe, AZ",
    rating: 5,
    vehicle: "2015 Ford F-150",
    text:
      "As a fleet manager, reliability and turnaround time are everything. Sun Auto has kept our delivery vans running for three years with honest pricing and zero surprises. Highly recommend for any business with vehicles.",
  },
  {
    id: "t3",
    name: "Elena Garcia",
    location: "Scottsdale, AZ",
    rating: 5,
    vehicle: "2020 Toyota Camry",
    text:
      "My A/C went out right before a 100-degree weekend. They got me in same-day and had it fixed in under two hours. Friendly staff, clean shop, and fair prices. Couldn't ask for more.",
  },
  {
    id: "t4",
    name: "David Chen",
    location: "Glendale, AZ",
    rating: 5,
    vehicle: "2012 Subaru Outback",
    text:
      "I've been bringing my cars here for almost 10 years. They've never tried to upsell me on something I didn't need, and their preventive maintenance advice has saved me thousands in the long run.",
  },
  {
    id: "t5",
    name: "Priya Patel",
    location: "Mesa, AZ",
    rating: 5,
    vehicle: "2019 Chevrolet Malibu",
    text:
      "Broke down on the highway and called their emergency line. They had a tow arranged within 20 minutes and diagnosed the issue (alternator) the same afternoon. True lifesavers.",
  },
  {
    id: "t6",
    name: "James Whitfield",
    location: "Phoenix, AZ",
    rating: 5,
    vehicle: "2021 Jeep Wrangler",
    text:
      "Transparent pricing, certified techs, and they actually care about getting it right the first time. The online booking made scheduling super easy too.",
  },
];

export const trustBadges = [
  { name: "ASE Certified", description: "Nationally certified automotive technicians" },
  { name: "AAA Approved Auto Repair", description: "Meets AAA's high standards for service" },
  { name: "BBB Accredited Business A+", description: "Better Business Bureau accredited" },
  { name: "NAPA AutoCare Center", description: "Backed by the NAPA national warranty program" },
  { name: "EPA Certified A/C Service", description: "Certified refrigerant handling and recovery" },
  { name: "12-Month / 12,000-Mile Warranty", description: "Nationwide warranty on covered repairs" },
];
