export type Faq = {
  question: string;
  answer: string;
};

export const generalFaqs: Faq[] = [
  {
    question: "Do I need an appointment, or do you accept walk-ins?",
    answer:
      "We welcome both! Walk-ins are accepted for services like oil changes, tire rotations, and basic inspections, though wait times may vary. For larger repairs or guaranteed time slots, we recommend booking an appointment online or by phone so we can have a bay and the right parts ready for you.",
  },
  {
    question: "How long will my repair take?",
    answer:
      "Most routine services like oil changes, brake jobs, and tire rotations are completed within 30–90 minutes. More complex repairs such as engine or transmission work can take 1–5 days depending on parts availability and diagnosis. We'll always give you a clear time estimate before starting any work.",
  },
  {
    question: "Do you offer warranties on repairs?",
    answer:
      "Yes. All repairs performed at Sun Auto Repair are backed by a 12-month / 12,000-mile nationwide warranty on parts and labor through our NAPA AutoCare Center membership, giving you peace of mind no matter where you travel.",
  },
  {
    question: "Will a repair at your shop void my manufacturer's warranty?",
    answer:
      "No. Federal law (the Magnuson-Moss Warranty Act) protects your right to have your vehicle serviced at an independent shop without voiding your manufacturer's warranty, as long as we use quality parts and follow the manufacturer's recommended service schedule — which we always do.",
  },
  {
    question: "Do you provide free estimates?",
    answer:
      "Yes, we provide free, no-obligation estimates for all repairs. Our technicians will diagnose the issue, walk you through what we found (often with photos), and provide a written estimate before any work begins.",
  },
  {
    question: "Can you service fleet vehicles?",
    answer:
      "Absolutely. We work with local businesses to provide priority scheduling, volume pricing, and detailed service records for fleet vehicles of all sizes — from delivery vans to work trucks.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit and debit cards, cash, and contactless payments (Apple Pay, Google Pay). We also offer financing options for larger repairs through third-party providers.",
  },
  {
    question: "What if my car breaks down outside of business hours?",
    answer:
      "Call our 24/7 emergency line and we'll help arrange towing and get your vehicle into our queue first thing when we open. For after-hours roadside issues, our emergency team can often provide guidance over the phone.",
  },
];
