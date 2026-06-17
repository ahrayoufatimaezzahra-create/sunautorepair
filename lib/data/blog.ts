export type BlogSection = {
  heading?: string;
  paragraphs: string[];
  list?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Maintenance Tips" | "Seasonal Care" | "Common Repairs" | "Buying Guides";
  date: string;
  author: string;
  readTime: string;
  image: string;
  sections: BlogSection[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "10-car-maintenance-tips-every-driver-should-know",
    title: "10 Car Maintenance Tips Every Driver Should Know",
    excerpt:
      "Simple, regular maintenance habits can add years to your vehicle's life and save you thousands in repair costs. Here are the top 10 tips our technicians recommend.",
    category: "Maintenance Tips",
    date: "2026-05-12",
    author: "Carlos Mendez, Lead Diagnostic Technician",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1635784063504-12a4acca5e87?q=80&w=1600&auto=format&fit=crop",
    sections: [
      {
        paragraphs: [
          "Keeping your car running reliably doesn't require a degree in mechanical engineering — it just requires consistency. Most major repairs we see at Sun Auto Repair start as small, preventable issues that went unaddressed for months or years. Here are ten habits that will keep your vehicle healthier, safer, and cheaper to own.",
        ],
      },
      {
        heading: "1. Follow Your Oil Change Schedule",
        paragraphs: [
          "Modern synthetic oils can last 5,000–7,500 miles, but conventional oil should be changed closer to every 3,000 miles. Check your owner's manual for the manufacturer's specific recommendation, and don't wait for the warning light — by then, you may already be running on degraded oil.",
        ],
      },
      {
        heading: "2. Check Your Tire Pressure Monthly",
        paragraphs: [
          "Underinflated tires wear unevenly, reduce fuel economy by up to 3%, and increase the risk of a blowout. Check pressure when tires are cold (before driving) and compare to the number on the sticker inside your driver's door — not the number on the tire itself.",
        ],
      },
      {
        heading: "3. Rotate Tires Every 5,000–7,500 Miles",
        paragraphs: [
          "Front and rear tires wear differently due to weight distribution and steering forces. Regular rotation evens out wear and can extend tire life by thousands of miles.",
        ],
      },
      {
        heading: "4. Inspect Brake Pads Regularly",
        paragraphs: [
          "Most brake pads have a wear indicator that produces a high-pitched squeal when it's time for replacement. Don't wait for grinding — that means metal-on-metal contact, which damages rotors and is far more expensive to fix.",
        ],
      },
      {
        heading: "5. Replace Your Air Filters",
        paragraphs: [
          "A clogged engine air filter reduces horsepower and fuel efficiency, while a dirty cabin air filter affects your A/C performance and air quality. Both are inexpensive and easy to replace during routine maintenance.",
        ],
      },
      {
        heading: "Quick Reference: Monthly Checklist",
        paragraphs: [],
        list: [
          "Check tire pressure and tread depth",
          "Test all exterior lights (headlights, brake lights, turn signals)",
          "Check windshield washer fluid level",
          "Listen for new or unusual noises while driving",
          "Note any new dashboard warning lights",
        ],
      },
      {
        heading: "When in Doubt, Get It Checked",
        paragraphs: [
          "If something feels, sounds, or smells different than usual, it's worth a quick inspection. Our team offers free multi-point inspections with every oil change, so there's no reason to put off catching small issues before they become big ones. Schedule your next service with Sun Auto Repair today.",
        ],
      },
    ],
  },
  {
    slug: "summer-car-care-checklist-beat-the-heat",
    title: "Summer Car Care Checklist: How to Beat the Heat",
    excerpt:
      "Extreme heat is brutal on your vehicle's battery, tires, fluids, and A/C system. Use this checklist to prepare your car for summer driving and avoid roadside breakdowns.",
    category: "Seasonal Care",
    date: "2026-05-28",
    author: "Maria Lopez, Shop Manager",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?q=80&w=1600&auto=format&fit=crop",
    sections: [
      {
        paragraphs: [
          "Summer heat doesn't just make your commute uncomfortable — it puts real stress on your vehicle's systems. Battery failures, tire blowouts, and A/C breakdowns spike every summer. Here's how to get ahead of it.",
        ],
      },
      {
        heading: "Test Your Battery",
        paragraphs: [
          "Heat accelerates battery fluid evaporation and internal corrosion, which can shorten a battery's lifespan significantly. If your battery is more than 3 years old, have it load-tested before the temperatures climb.",
        ],
      },
      {
        heading: "Check Coolant and Hoses",
        paragraphs: [
          "Your cooling system works overtime in extreme heat. Make sure coolant is at the proper level and mixture, and inspect hoses and the radiator cap for cracks, leaks, or soft spots that could fail under pressure.",
        ],
      },
      {
        heading: "Inspect Tires Closely",
        paragraphs: [
          "Hot pavement increases tire pressure and heat buildup, raising the risk of a blowout — especially on older or underinflated tires. Check tread depth and look for sidewall cracking or bulges.",
        ],
      },
      {
        heading: "Service Your A/C Early",
        paragraphs: [
          "Don't wait for the first 100-degree day to discover your A/C isn't working. A quick performance check can catch a slow refrigerant leak before it leaves you sweating in traffic.",
        ],
      },
      {
        heading: "Summer Readiness Checklist",
        paragraphs: [],
        list: [
          "Battery load test",
          "Coolant level and condition check",
          "A/C performance test",
          "Tire pressure and tread inspection",
          "Wiper blade replacement (for sudden summer storms)",
          "Top off washer fluid",
        ],
      },
      {
        heading: "Book Your Summer Check-Up",
        paragraphs: [
          "Our preventive maintenance package covers all of the above and more. Schedule your summer check-up online or give us a call — we'll have you road-trip ready in under an hour.",
        ],
      },
    ],
  },
  {
    slug: "winter-driving-prep-protect-your-vehicle-from-cold",
    title: "Winter Driving Prep: Protect Your Vehicle From the Cold",
    excerpt:
      "Cold weather can reveal weaknesses in your battery, tires, and fluids that summer driving never showed. Here's your pre-winter inspection checklist.",
    category: "Seasonal Care",
    date: "2026-04-15",
    author: "Carlos Mendez, Lead Diagnostic Technician",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1486754735734-325b5831c3ad?q=80&w=1600&auto=format&fit=crop",
    sections: [
      {
        paragraphs: [
          "Cold weather is one of the toughest tests for an aging vehicle. Batteries lose capacity, oil thickens, and tire pressure drops — all of which can leave you stranded on a cold morning. Here's how to get ahead of it.",
        ],
      },
      {
        heading: "Battery Performance Drops in the Cold",
        paragraphs: [
          "A battery that's losing capacity might still start your car in 70°F weather but fail completely at 20°F. Cold weather can reduce a battery's effective power by up to 50%. If your battery is 3+ years old, get it tested before winter hits.",
        ],
      },
      {
        heading: "Switch to the Right Oil Viscosity",
        paragraphs: [
          "Some manufacturers recommend a thinner oil viscosity for cold climates to ensure proper lubrication during cold starts. Check your owner's manual or ask our technicians what's right for your vehicle and region.",
        ],
      },
      {
        heading: "Tire Pressure Drops With Temperature",
        paragraphs: [
          "For every 10°F drop in temperature, tire pressure can decrease by about 1 PSI. Underinflated tires reduce traction on icy or wet roads, so check pressure regularly throughout the season.",
        ],
      },
      {
        heading: "Don't Forget Your Wipers and Washer Fluid",
        paragraphs: [
          "Use winter-rated washer fluid that won't freeze, and replace worn wiper blades before the first storm hits — visibility is critical in winter weather.",
        ],
      },
      {
        heading: "Pre-Winter Checklist",
        paragraphs: [],
        list: [
          "Battery and charging system test",
          "Oil change with season-appropriate viscosity",
          "Tire pressure, tread, and all-season/winter tire check",
          "Antifreeze/coolant concentration check",
          "Wiper blades and winter washer fluid",
          "Heater and defroster function test",
        ],
      },
    ],
  },
  {
    slug: "5-warning-signs-your-brakes-need-attention",
    title: "5 Warning Signs Your Brakes Need Attention Right Now",
    excerpt:
      "Brake problems rarely happen overnight — your car usually gives you warning signs first. Here's what to listen, feel, and watch for.",
    category: "Common Repairs",
    date: "2026-03-22",
    author: "Robert Sun, Founder & Master Technician",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1486684228422-9116337891cb?q=80&w=1600&auto=format&fit=crop",
    sections: [
      {
        paragraphs: [
          "Your brakes are arguably the most important safety system on your vehicle, and they almost always give warning signs before a complete failure. Recognizing these signs early can mean the difference between a routine pad replacement and an expensive rotor or caliper repair.",
        ],
      },
      {
        heading: "1. Squealing or Squeaking Noises",
        paragraphs: [
          "Most brake pads have a small metal wear indicator that creates a high-pitched squeal once the pad material gets thin. This is your earliest and cheapest warning — don't ignore it.",
        ],
      },
      {
        heading: "2. Grinding Noise When Braking",
        paragraphs: [
          "A grinding sound usually means the pad material is completely worn away and metal is contacting metal. This can quickly damage your rotors, turning a $90 pad job into a $300+ pad-and-rotor job.",
        ],
      },
      {
        heading: "3. Vibration or Pulsing in the Brake Pedal",
        paragraphs: [
          "This is often caused by warped rotors, which can develop from heat buildup during hard braking or long descents. Resurfacing or replacing the rotors usually resolves the issue.",
        ],
      },
      {
        heading: "4. Vehicle Pulls to One Side",
        paragraphs: [
          "If your car pulls left or right when braking, it could indicate uneven pad wear, a stuck caliper, or a brake fluid issue affecting one wheel more than others.",
        ],
      },
      {
        heading: "5. Soft, Spongy, or Low Brake Pedal",
        paragraphs: [
          "A pedal that sinks toward the floor often signals air in the brake lines or a fluid leak — both of which should be inspected immediately, as they can affect overall braking power.",
        ],
      },
      {
        heading: "Don't Wait Until It's an Emergency",
        paragraphs: [
          "Every Sun Auto Repair visit includes a free brake inspection. If you're noticing any of these signs, schedule a brake check today — most issues caught early are quick, affordable fixes.",
        ],
      },
    ],
  },
  {
    slug: "used-car-buying-guide-what-to-inspect-before-you-buy",
    title: "Used Car Buying Guide: What to Inspect Before You Buy",
    excerpt:
      "Buying a used car is a major investment. Here's a practical checklist — and why a pre-purchase inspection from an independent mechanic is non-negotiable.",
    category: "Buying Guides",
    date: "2026-02-10",
    author: "Jenny Park, Service Advisor",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=80&w=1600&auto=format&fit=crop",
    sections: [
      {
        paragraphs: [
          "A used car can be a great value — or a costly mistake — depending on its condition. Before you sign anything, here's what our technicians recommend checking, and why a professional pre-purchase inspection is worth every penny.",
        ],
      },
      {
        heading: "Review the Vehicle History Report",
        paragraphs: [
          "Services like Carfax or AutoCheck can reveal accident history, title issues (salvage, flood, etc.), odometer discrepancies, and service records. A clean history report is reassuring, but it doesn't replace a physical inspection — not all accidents get reported.",
        ],
      },
      {
        heading: "Inspect for Rust and Body Damage",
        paragraphs: [
          "Look underneath the vehicle and inside the wheel wells for rust, especially around the frame and suspension mounting points. Mismatched paint or uneven panel gaps can indicate prior accident repairs.",
        ],
      },
      {
        heading: "Check Fluids and Look for Leaks",
        paragraphs: [
          "Milky oil (suggesting a blown head gasket), burnt-smelling transmission fluid, or any fresh fluid spots under the car are red flags worth investigating further.",
        ],
      },
      {
        heading: "Test Drive on Varied Roads",
        paragraphs: [
          "Drive on highways, surface streets, and if possible a bumpy road. Listen for unusual noises, test the brakes firmly (in a safe area), and check that the transmission shifts smoothly through all gears.",
        ],
      },
      {
        heading: "Why a Pre-Purchase Inspection Matters",
        paragraphs: [
          "A $100–150 pre-purchase inspection (PPI) can save you thousands. Our technicians put the vehicle on a lift and check for things you simply can't see from the driver's seat — worn suspension components, brake life remaining, hidden rust, fluid leaks, and signs of prior accident repair.",
        ],
      },
      {
        heading: "Pre-Purchase Inspection Checklist",
        paragraphs: [],
        list: [
          "Engine and transmission diagnostic scan for stored codes",
          "Brake pad/rotor measurement",
          "Suspension and steering component inspection",
          "Frame and undercarriage rust check",
          "Fluid leak inspection",
          "Tire condition and remaining tread life",
          "Battery and charging system test",
        ],
      },
      {
        heading: "Schedule a Pre-Purchase Inspection",
        paragraphs: [
          "Found a car you're considering? Bring it to Sun Auto Repair for a comprehensive pre-purchase inspection before you finalize the deal. We'll give you an honest, detailed report so you can buy with confidence — or walk away from a money pit.",
        ],
      },
    ],
  },
  {
    slug: "why-is-my-check-engine-light-on-common-causes",
    title: "Why Is My Check Engine Light On? 7 Common Causes",
    excerpt:
      "A check engine light can mean anything from a loose gas cap to a serious engine problem. Here's how to make sense of it — and when to act immediately.",
    category: "Common Repairs",
    date: "2026-01-18",
    author: "Carlos Mendez, Lead Diagnostic Technician",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1632823469850-1b7b1e8b7e1f?q=80&w=1600&auto=format&fit=crop",
    sections: [
      {
        paragraphs: [
          "The check engine light is your car's way of saying \"something needs attention,\" but it doesn't tell you what — that requires a diagnostic scan. Here are the most common causes we see, from minor to serious.",
        ],
      },
      {
        heading: "1. Loose or Faulty Gas Cap",
        paragraphs: [
          "Believe it or not, this is one of the most common causes. A loose gas cap lets fuel vapors escape, triggering an evaporative emissions code. Try tightening it — the light may turn off after a few drive cycles.",
        ],
      },
      {
        heading: "2. Oxygen Sensor Failure",
        paragraphs: [
          "The O2 sensor measures unburned oxygen in the exhaust system. A failing sensor can hurt fuel economy by up to 40% and, if left unaddressed, can damage your catalytic converter — a much more expensive repair.",
        ],
      },
      {
        heading: "3. Catalytic Converter Issues",
        paragraphs: [
          "Often caused by an ignored upstream issue (like a failed O2 sensor or misfire), a clogged or failing catalytic converter reduces performance and fuel economy significantly.",
        ],
      },
      {
        heading: "4. Spark Plug or Ignition Coil Problems",
        paragraphs: [
          "Worn spark plugs or failing ignition coils cause engine misfires, which can feel like a rough idle, hesitation, or loss of power — and waste fuel.",
        ],
      },
      {
        heading: "5. Mass Airflow Sensor (MAF) Issues",
        paragraphs: [
          "The MAF sensor measures air entering the engine to calculate the correct fuel mixture. A dirty or failing sensor can cause stalling, rough idling, or poor acceleration.",
        ],
      },
      {
        heading: "6. Aftermarket Alarm or Electrical Accessory Issues",
        paragraphs: [
          "Improperly installed alarms, remote starters, or other aftermarket electronics can interfere with the vehicle's computer and trigger fault codes.",
        ],
      },
      {
        heading: "7. Low Transmission Fluid",
        paragraphs: [
          "Some transmission issues will trigger the check engine light rather than (or in addition to) a separate transmission warning light, especially on vehicles where the systems are integrated.",
        ],
      },
      {
        heading: "Flashing vs. Steady Light",
        paragraphs: [],
        list: [
          "Steady light: Get it checked soon, but it's generally safe to drive a short distance.",
          "Flashing light: This usually indicates a serious misfire that could damage your catalytic converter. Reduce speed and have it towed or inspected as soon as possible.",
        ],
      },
      {
        heading: "Get a Free Diagnostic Scan",
        paragraphs: [
          "Don't guess — bring your vehicle to Sun Auto Repair for a professional diagnostic scan. We'll read the exact trouble codes, explain what they mean in plain language, and give you an honest repair estimate.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export const blogCategories = [
  "Maintenance Tips",
  "Seasonal Care",
  "Common Repairs",
  "Buying Guides",
] as const;
