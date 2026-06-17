export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: string;
};

export const team: TeamMember[] = [
  {
    name: "Robert \"Bobby\" Sun",
    role: "Founder & Master Technician",
    bio: "With over 30 years of experience and ASE Master Technician certification, Bobby founded Sun Auto Repair in 2005 with a simple promise: honest work at a fair price. He still gets under the hood every day.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Maria Lopez",
    role: "Shop Manager",
    bio: "Maria keeps the shop running smoothly, managing scheduling, customer communication, and quality control. Customers know her as the friendly voice who makes sure every visit is hassle-free.",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Carlos Mendez",
    role: "Lead Diagnostic Technician",
    bio: "ASE-certified in engine performance and electrical systems, Carlos specializes in tracking down the toughest check-engine-light mysteries using state-of-the-art diagnostic equipment.",
    image:
      "https://images.unsplash.com/photo-1622030411594-e699c1a32bbf?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Jenny Park",
    role: "Service Advisor",
    bio: "Jenny bridges the gap between our technicians and customers, translating technical findings into clear, honest explanations so you always know exactly what's going on with your vehicle.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
  },
];

export const values = [
  {
    title: "Honesty First",
    description:
      "We never recommend repairs you don't need. If something can wait, we'll tell you — and we'll always explain our reasoning in plain English.",
  },
  {
    title: "Certified Expertise",
    description:
      "Our technicians maintain ASE certifications and pursue ongoing training on the latest vehicle technology, from hybrids to advanced driver-assist systems.",
  },
  {
    title: "Community Focused",
    description:
      "As a locally owned business since 2005, we're proud to support local schools, sponsor youth sports teams, and treat every customer like a neighbor.",
  },
  {
    title: "Quality Guaranteed",
    description:
      "Every repair is backed by a 12-month / 12,000-mile nationwide warranty, and we stand behind our work 100%.",
  },
];
