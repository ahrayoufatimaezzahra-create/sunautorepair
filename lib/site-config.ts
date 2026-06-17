export const siteConfig = {
  name: "Sun Auto Repair",
  shortName: "Sun Auto",
  tagline: "Honest, Expert Auto Repair You Can Trust",
  description:
    "Sun Auto Repair is your local, family-owned auto repair and maintenance center offering engine repair, brakes, oil changes, tires, transmission service, electrical diagnostics, A/C repair, and preventive maintenance. ASE-certified technicians, transparent pricing, and same-day service.",
  url: "https://www.sunautorepair.com",
  ogImage: "https://images.unsplash.com/photo-1632823469850-1b7b1e8b7e1f?q=80&w=1200&auto=format&fit=crop",
  phone: "(555) 123-4567",
  phoneRaw: "+15551234567",
  emergencyPhone: "(555) 123-9911",
  emergencyPhoneRaw: "+15551239911",
  email: "service@sunautorepair.com",
  address: {
    street: "1245 Sunrise Boulevard",
    city: "Phoenix",
    state: "AZ",
    zip: "85001",
    country: "US",
    full: "1245 Sunrise Boulevard, Phoenix, AZ 85001",
  },
  geo: {
    latitude: 33.4484,
    longitude: -112.074,
  },
  mapsEmbedSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3328.5!2d-112.074!3d33.4484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDI2JzU0LjMiTiAxMTLCsDA0JzI2LjQiVw!5e0!3m2!1sen!2sus!4v1700000000000",
  mapsDirectionsUrl: "https://maps.google.com/?q=1245+Sunrise+Boulevard,+Phoenix,+AZ+85001",
  hours: [
    { day: "Monday", time: "7:00 AM – 6:00 PM" },
    { day: "Tuesday", time: "7:00 AM – 6:00 PM" },
    { day: "Wednesday", time: "7:00 AM – 6:00 PM" },
    { day: "Thursday", time: "7:00 AM – 6:00 PM" },
    { day: "Friday", time: "7:00 AM – 6:00 PM" },
    { day: "Saturday", time: "8:00 AM – 4:00 PM" },
    { day: "Sunday", time: "Closed (Emergency line only)" },
  ],
  social: {
    facebook: "https://facebook.com/sunautorepair",
    instagram: "https://instagram.com/sunautorepair",
    twitter: "https://twitter.com/sunautorepair",
    youtube: "https://youtube.com/@sunautorepair",
    google: "https://g.page/r/sunautorepair/review",
  },
  founded: 2005,
  yearsInBusiness: new Date().getFullYear() - 2005,
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];
