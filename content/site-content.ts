/**
 * Single source of truth for all user-facing copy and structured data.
 * Components must import from here; never inline marketing strings in JSX.
 * Parallel agents append keys here but do not restructure existing shapes.
 */

export type ChapterId =
  | "hero"
  | "problem"
  | "solution"
  | "services"
  | "packages"
  | "proof"
  | "contact";

export interface ChapterCopy {
  id: ChapterId;
  index: number;
  eyebrow: string;
  title: string;
  body: string;
  bullets?: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "install" | "maintenance" | "battery" | "monitoring";
}

export interface PackageTier {
  id: "basic" | "standard" | "premium";
  name: string;
  tagline: string;
  panelCount: 8 | 16 | 24;
  hasBattery: boolean;
  priceFrom: string;
  features: string[];
  highlight?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  location: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface BrandInfo {
  name: string;
  tagline: string;
  logoPath: string;
  privacyUrl: string;
  email: string;
  phone: string;
  colors: {
    dawn: string;
    sun: string;
    sky: string;
    night: string;
    primary: string;
  };
}

export const brand: BrandInfo = {
  name: "Stellar Solar",
  tagline: "Power your home with the sun.",
  logoPath: "/icons/logo.svg",
  privacyUrl: "/privacy",
  email: "hello@stellarsolar.example",
  phone: "+44 20 7946 0000",
  colors: {
    dawn: "#ff8a3d",
    sun: "#ffd166",
    sky: "#3da5ff",
    night: "#0b1020",
    primary: "#ffb02e",
  },
};

export const chapters: ChapterCopy[] = [
  {
    id: "hero",
    index: 0,
    eyebrow: "Stellar Solar",
    title: "Power your home with the sun.",
    body: "Premium solar installations that pay for themselves. Cleaner energy, lower bills, total independence.",
  },
  {
    id: "problem",
    index: 1,
    eyebrow: "The problem",
    title: "Energy bills keep climbing.",
    body: "The grid is unpredictable and expensive. Every year you wait, you pay more for power you do not control.",
    bullets: [
      "Rising tariffs with no ceiling",
      "Outages and grid instability",
      "Money spent, nothing owned",
    ],
  },
  {
    id: "solution",
    index: 2,
    eyebrow: "The solution",
    title: "Capture the sun. Keep the savings.",
    body: "A Stellar system turns your roof into a power station. Generate your own electricity and watch the meter run backwards.",
    bullets: [
      "Up to 90% lower energy bills",
      "Clean power, generated on-site",
      "Surplus sold back to the grid",
    ],
  },
  {
    id: "services",
    index: 3,
    eyebrow: "What we do",
    title: "End-to-end solar, handled.",
    body: "From first survey to lifetime monitoring, one team owns the whole journey.",
  },
  {
    id: "packages",
    index: 4,
    eyebrow: "Choose your scale",
    title: "A package for every roof.",
    body: "Start small or go fully energy-independent. Every tier is expandable.",
  },
  {
    id: "proof",
    index: 5,
    eyebrow: "Trusted results",
    title: "Thousands of homes, powered.",
    body: "Real installations, measurable savings, certified installers.",
  },
  {
    id: "contact",
    index: 6,
    eyebrow: "Get started",
    title: "Get your free solar quote.",
    body: "Tell us about your home and we will design a system that fits. No pressure, no obligation.",
  },
];

export const services: ServiceItem[] = [
  {
    id: "install",
    title: "Installation",
    description:
      "Certified engineers design and fit your panels with minimal disruption, typically in a single day.",
    icon: "install",
  },
  {
    id: "maintenance",
    title: "Maintenance",
    description:
      "Scheduled servicing and rapid call-outs keep your system generating at peak efficiency.",
    icon: "maintenance",
  },
  {
    id: "battery",
    title: "Battery storage",
    description:
      "Store daytime surplus and power your home through the night with smart home batteries.",
    icon: "battery",
  },
  {
    id: "monitoring",
    title: "Monitoring",
    description:
      "Track generation, savings and carbon offset in real time from the Stellar app.",
    icon: "monitoring",
  },
];

export const packages: PackageTier[] = [
  {
    id: "basic",
    name: "Basic",
    tagline: "For compact homes",
    panelCount: 8,
    hasBattery: false,
    priceFrom: "from £4,900",
    features: [
      "8 high-efficiency panels",
      "Grid-tied inverter",
      "App monitoring",
      "10-year workmanship warranty",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    tagline: "For the average family",
    panelCount: 16,
    hasBattery: false,
    priceFrom: "from £8,400",
    highlight: true,
    features: [
      "16 high-efficiency panels",
      "Hybrid inverter (battery-ready)",
      "App monitoring + alerts",
      "Export tariff setup",
      "10-year workmanship warranty",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Full energy independence",
    panelCount: 24,
    hasBattery: true,
    priceFrom: "from £13,900",
    features: [
      "24 high-efficiency panels",
      "Home battery storage",
      "EV charger ready",
      "Priority monitoring + servicing",
      "12-year workmanship warranty",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Our bills dropped by 80% in the first quarter. The install team was in and out in a day.",
    name: "Sarah & Tom",
    location: "Bristol",
  },
  {
    id: "t2",
    quote:
      "The monitoring app is brilliant — I can see exactly what we generate and save every day.",
    name: "Priya K.",
    location: "Leeds",
  },
  {
    id: "t3",
    quote:
      "With the battery we are basically off-grid in summer. Best home upgrade we have made.",
    name: "Daniel M.",
    location: "Manchester",
  },
];

export const stats: StatItem[] = [
  { id: "homes", value: 12000, suffix: "+", label: "Homes powered" },
  { id: "co2", value: 48000, suffix: "t", label: "CO\u2082 offset / year" },
  { id: "savings", value: 90, suffix: "%", label: "Avg. bill reduction" },
  { id: "years", value: 14, suffix: "", label: "Years installing" },
];

export const serviceInterestOptions = [
  "Residential install",
  "Battery storage",
  "Maintenance / servicing",
  "Commercial",
  "Not sure yet",
];
