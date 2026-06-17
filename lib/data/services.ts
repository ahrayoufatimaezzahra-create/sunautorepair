export type Service = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string[];
  icon: "Cog" | "Disc" | "Droplet" | "CircleDot" | "Settings" | "Zap" | "Snowflake" | "ClipboardCheck";
  image: string;
  estimatedTime: string;
  startingPrice: string;
  benefits: string[];
  whatsIncluded: string[];
  signsYouNeedThis: string[];
};

export const services: Service[] = [
  {
    slug: "engine-repair",
    name: "Engine Repair",
    shortDescription:
      "Comprehensive diagnostics and repair for all engine issues, from minor tune-ups to major overhauls.",
    description: [
      "Your engine is the heart of your vehicle, and even small issues can quickly turn into costly repairs if ignored. Our ASE-certified technicians use advanced diagnostic equipment to pinpoint the exact cause of engine trouble — whether it's a check engine light, strange noises, rough idling, or loss of power.",
      "From spark plugs and timing belts to head gaskets and full engine rebuilds, we have the tools and expertise to get your engine running smoothly and reliably again. We use OEM-quality parts and back our work with a solid warranty.",
    ],
    icon: "Cog",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=1600&auto=format&fit=crop",
    estimatedTime: "1–3 days (depending on diagnosis)",
    startingPrice: "$120",
    benefits: [
      "Advanced computer diagnostics to find the root cause, not just symptoms",
      "Extends the life of your engine and prevents costly future breakdowns",
      "Improves fuel efficiency and overall performance",
      "OEM-quality parts with workmanship warranty",
      "Free post-repair road test and inspection",
    ],
    whatsIncluded: [
      "Full computer diagnostic scan",
      "Visual inspection of belts, hoses, and fluid levels",
      "Detailed repair estimate before any work begins",
      "Road test to confirm the issue is resolved",
    ],
    signsYouNeedThis: [
      "Check engine light is on",
      "Knocking, ticking, or grinding noises",
      "Rough idling or stalling",
      "Excessive smoke from the exhaust",
      "Sudden drop in fuel economy",
    ],
  },
  {
    slug: "brake-service",
    name: "Brake Service",
    shortDescription:
      "Pads, rotors, calipers, and brake fluid service to keep you stopping safely every time.",
    description: [
      "Your brakes are your vehicle's most important safety system. At Sun Auto Repair, we inspect your entire braking system — pads, rotors, calipers, brake lines, and fluid — to make sure everything is working as it should.",
      "We use premium brake pads and rotors designed for durability and quiet performance, and every brake job includes a thorough test drive to confirm smooth, confident stopping power.",
    ],
    icon: "Disc",
    image:
      "https://images.unsplash.com/photo-1486684228422-9116337891cb?q=80&w=1600&auto=format&fit=crop",
    estimatedTime: "1–2 hours",
    startingPrice: "$89",
    benefits: [
      "Improved stopping distance and overall driving safety",
      "Eliminates squealing, grinding, and vibration",
      "Protects rotors and calipers from premature wear",
      "Free brake inspection with every visit",
      "Quiet, long-lasting premium pads",
    ],
    whatsIncluded: [
      "Inspection of pads, rotors, calipers, and brake lines",
      "Brake fluid level and condition check",
      "Pad/rotor replacement as needed",
      "Test drive to confirm proper brake function",
    ],
    signsYouNeedThis: [
      "Squealing or grinding when braking",
      "Vehicle pulls to one side when stopping",
      "Soft, spongy, or vibrating brake pedal",
      "Brake warning light is on",
      "It's been over 12 months since your last brake check",
    ],
  },
  {
    slug: "oil-change",
    name: "Oil Change",
    shortDescription:
      "Fast, affordable conventional, synthetic-blend, and full-synthetic oil changes with multi-point inspection.",
    description: [
      "Regular oil changes are the single most important thing you can do to protect your engine. Our quick and thorough oil change service includes a fresh oil filter, the right grade of oil for your vehicle, and a complimentary multi-point inspection.",
      "Whether you need conventional, synthetic blend, or full synthetic oil, our technicians will recommend the right option based on your vehicle's manufacturer specifications and your driving habits.",
    ],
    icon: "Droplet",
    image:
      "https://images.unsplash.com/photo-1635784063504-12a4acca5e87?q=80&w=1600&auto=format&fit=crop",
    estimatedTime: "30–45 minutes",
    startingPrice: "$39",
    benefits: [
      "Keeps your engine properly lubricated and running cool",
      "Improves fuel efficiency and engine lifespan",
      "Includes free multi-point vehicle inspection",
      "No appointment necessary for most vehicles",
      "Choice of conventional, blend, or full-synthetic oil",
    ],
    whatsIncluded: [
      "Oil and filter replacement",
      "Fluid level top-off (washer fluid, coolant, etc.)",
      "Tire pressure check",
      "Multi-point visual inspection with report",
    ],
    signsYouNeedThis: [
      "Oil change light or maintenance reminder is on",
      "It's been 3,000–7,500 miles since your last change",
      "Oil looks dark, dirty, or low on the dipstick",
      "Engine noise is louder than usual",
    ],
  },
  {
    slug: "tire-services",
    name: "Tire Services",
    shortDescription:
      "Tire sales, mounting, balancing, rotation, and alignment for a smoother, safer ride.",
    description: [
      "From new tire sales to rotations, balancing, and wheel alignments, our tire center keeps you safely on the road in every season. We carry a wide range of tire brands to fit your vehicle and budget.",
      "Properly maintained tires improve handling, extend tread life, and boost fuel economy. We'll help you choose the right tires and keep them rotated and balanced for even wear.",
    ],
    icon: "CircleDot",
    image:
      "https://images.unsplash.com/photo-1486754735734-325b5831c3ad?q=80&w=1600&auto=format&fit=crop",
    estimatedTime: "45–60 minutes",
    startingPrice: "$25",
    benefits: [
      "Improved handling, traction, and braking",
      "Extends tire life through proper rotation and balance",
      "Better fuel economy with correct alignment and pressure",
      "Wide selection of tire brands and sizes in stock",
      "Free tire pressure and tread depth checks",
    ],
    whatsIncluded: [
      "Tire mounting and balancing",
      "Tire rotation (front-to-back)",
      "Wheel alignment check",
      "Tread depth and pressure inspection",
    ],
    signsYouNeedThis: [
      "Uneven or excessive tread wear",
      "Vibration at highway speeds",
      "Vehicle pulls to one side",
      "Tread depth below 4/32\"",
      "Tires are over 5–6 years old",
    ],
  },
  {
    slug: "transmission-repair",
    name: "Transmission Repair",
    shortDescription:
      "Diagnostics, fluid service, and repair for automatic and manual transmissions.",
    description: [
      "A failing transmission can be one of the most expensive repairs you'll face — which is why catching problems early matters. We diagnose slipping gears, rough shifting, fluid leaks, and warning lights using manufacturer-level diagnostic tools.",
      "Our services range from fluid exchanges and filter replacements to clutch repairs and full transmission rebuilds, for both automatic and manual transmissions.",
    ],
    icon: "Settings",
    image:
      "https://images.unsplash.com/photo-1632823469850-1b7b1e8b7e1f?q=80&w=1600&auto=format&fit=crop",
    estimatedTime: "1–5 days (depending on repair)",
    startingPrice: "$150",
    benefits: [
      "Prevents minor issues from becoming complete transmission failure",
      "Smoother shifting and improved fuel economy",
      "Extends the life of your transmission",
      "Detailed diagnostic report before repairs begin",
      "Warranty on parts and labor",
    ],
    whatsIncluded: [
      "Computer diagnostic scan",
      "Transmission fluid and filter inspection",
      "Road test to evaluate shift quality",
      "Detailed repair plan and cost estimate",
    ],
    signsYouNeedThis: [
      "Slipping, jerking, or delayed gear shifts",
      "Transmission warning light is on",
      "Fluid leaks under the vehicle (red or brown fluid)",
      "Burning smell or unusual noises while driving",
      "Difficulty shifting into gear",
    ],
  },
  {
    slug: "electrical-diagnostics",
    name: "Electrical Diagnostics",
    shortDescription:
      "Battery, alternator, starter, wiring, and computer module diagnostics and repair.",
    description: [
      "Modern vehicles rely on dozens of interconnected electrical systems and computer modules. When something goes wrong — a dead battery, malfunctioning lights, power windows that won't work, or mysterious warning lights — our technicians use professional-grade scan tools to find the exact cause.",
      "We repair and replace batteries, alternators, starters, sensors, wiring harnesses, and more, getting your vehicle's electrical systems back to full functionality.",
    ],
    icon: "Zap",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1600&auto=format&fit=crop",
    estimatedTime: "1–3 hours",
    startingPrice: "$95",
    benefits: [
      "Pinpoint diagnostics using OEM-level scan tools",
      "Prevents being stranded with a dead battery or no-start",
      "Restores proper function to lights, locks, windows, and more",
      "Resolves dashboard warning lights",
      "Free battery and charging system test",
    ],
    whatsIncluded: [
      "Full electrical system scan",
      "Battery, alternator, and starter testing",
      "Wiring and connector inspection",
      "Diagnostic report with repair recommendations",
    ],
    signsYouNeedThis: [
      "Car won't start or cranks slowly",
      "Dashboard warning lights stay on",
      "Flickering or dim lights",
      "Power windows, locks, or accessories not working",
      "Battery dies repeatedly",
    ],
  },
  {
    slug: "air-conditioning-repair",
    name: "Air Conditioning Repair",
    shortDescription:
      "A/C recharge, leak detection, and compressor repair to keep you cool all year long.",
    description: [
      "Nothing makes a road trip miserable faster than a broken A/C system. Our technicians diagnose and repair issues with refrigerant leaks, compressors, condensers, and blend air controls, restoring cold air quickly and efficiently.",
      "We use EPA-certified recovery and recharge equipment and can perform full system evacuation, leak detection with UV dye, and component replacement as needed.",
    ],
    icon: "Snowflake",
    image:
      "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?q=80&w=1600&auto=format&fit=crop",
    estimatedTime: "1–2 hours",
    startingPrice: "$99",
    benefits: [
      "Restores cold, comfortable airflow",
      "EPA-certified refrigerant recovery and recharge",
      "Leak detection to prevent repeat issues",
      "Improves defrost and windshield clearing performance",
      "Free A/C performance check",
    ],
    whatsIncluded: [
      "A/C system performance test",
      "Refrigerant level check and recharge",
      "Leak detection with UV dye or electronic sensor",
      "Cabin air filter inspection",
    ],
    signsYouNeedThis: [
      "A/C blows warm or weak air",
      "Strange smells from the vents",
      "Unusual noises when A/C is running",
      "Visible refrigerant leaks under the vehicle",
      "A/C cycles on and off rapidly",
    ],
  },
  {
    slug: "preventive-maintenance",
    name: "Preventive Maintenance",
    shortDescription:
      "Manufacturer-recommended maintenance schedules to prevent breakdowns and extend vehicle life.",
    description: [
      "The best way to avoid costly repairs is to stay ahead of them. Our preventive maintenance packages follow your manufacturer's recommended service schedule, covering everything from fluid exchanges and filter replacements to belt, hose, and suspension inspections.",
      "Whether you're due for a 30,000, 60,000, or 100,000-mile service, we'll make sure your vehicle stays reliable, safe, and covered under warranty requirements.",
    ],
    icon: "ClipboardCheck",
    image:
      "https://images.unsplash.com/photo-1632823469850-1b7b1e8b7e1f?q=80&w=1600&auto=format&fit=crop",
    estimatedTime: "1–2 hours",
    startingPrice: "$79",
    benefits: [
      "Follows manufacturer-recommended service intervals",
      "Helps maintain your factory warranty",
      "Identifies small issues before they become big repairs",
      "Improves resale value with documented service history",
      "Comprehensive multi-point inspection included",
    ],
    whatsIncluded: [
      "Fluid level and condition checks (oil, coolant, brake, transmission)",
      "Belt, hose, and filter inspection",
      "Battery and charging system test",
      "Brake, tire, and suspension inspection",
      "Detailed digital service report",
    ],
    signsYouNeedThis: [
      "You're approaching a manufacturer service interval (30k/60k/90k miles)",
      "It's been over 6 months since your last full inspection",
      "You're planning a long road trip",
      "You recently bought a used vehicle",
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
