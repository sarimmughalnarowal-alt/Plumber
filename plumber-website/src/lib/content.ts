export interface Service {
  id: string;
  title: string;
  description: string;
  icon: "drain" | "heater" | "leak" | "fixture" | "repair";
}

export const SERVICES: Service[] = [
  {
    id: "drain-cleaning",
    title: "Drain Cleaning",
    description:
      "Fast, thorough clearing for slow or blocked drains using camera inspection and hydro-jetting, so the clog doesn't come back.",
    icon: "drain",
  },
  {
    id: "water-heaters",
    title: "Water Heater Installation & Repair",
    description:
      "Tank and tankless installs, repairs, and replacements from a licensed crew, with same-week scheduling in most cases.",
    icon: "heater",
  },
  {
    id: "leak-detection",
    title: "Leak Detection",
    description:
      "Non-invasive leak detection that finds the source before it becomes a drywall or foundation problem.",
    icon: "leak",
  },
  {
    id: "fixture-installation",
    title: "Fixture Installation",
    description:
      "Faucets, toilets, sinks and showers installed cleanly and to code, with old fixtures hauled away.",
    icon: "fixture",
  },
  {
    id: "general-repair",
    title: "General Plumbing Repair",
    description:
      "From running toilets to low water pressure, our crew diagnoses the real cause and fixes it right the first time.",
    icon: "repair",
  },
];

export interface Testimonial {
  name: string;
  location: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah M.",
    location: "Homeowner",
    quote:
      "Our basement flooded at 11pm in February and they had someone at the door within the hour. Calm, professional, and didn't try to upsell us on anything we didn't need.",
  },
  {
    name: "Devinder K.",
    location: "Homeowner",
    quote:
      "Replaced our old tank water heater with a tankless unit. Clean install, explained the warranty clearly, and the crew cleaned up before they left.",
  },
  {
    name: "Mark T.",
    location: "Property Manager",
    quote:
      "We use them across four rental properties now. Always licensed, always on time, and the invoices are easy to track for accounting.",
  },
];

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

export const STATS: Stat[] = [
  { label: "Years in Business", value: 18, suffix: "+" },
  { label: "Jobs Completed", value: 9400, suffix: "+" },
  { label: "Avg. Response Time", value: 45, suffix: " min" },
  { label: "Licensed Technicians", value: 12 },
];

export const WATER_HEATER_BRANDS = ["Rheem", "Bradford White", "A.O. Smith"];

export interface ComparisonRow {
  feature: string;
  tank: string;
  tankless: string;
}

export const TANK_VS_TANKLESS: ComparisonRow[] = [
  { feature: "Upfront Cost", tank: "Lower", tankless: "Higher" },
  { feature: "Energy Efficiency", tank: "Standard", tankless: "Up to 34% better" },
  { feature: "Hot Water Supply", tank: "Limited by tank size", tankless: "Continuous on demand" },
  { feature: "Lifespan", tank: "10–12 years", tankless: "18–20 years" },
  { feature: "Space Needed", tank: "Floor space for tank", tankless: "Compact wall-mounted" },
];

export interface EmergencyTip {
  title: string;
  description: string;
}

export const FROZEN_PIPE_TIPS: EmergencyTip[] = [
  {
    title: "Shut off the main water valve",
    description: "Stop the flow at the source while you wait for our crew to arrive.",
  },
  {
    title: "Open nearby taps slightly",
    description: "A trickle of flow relieves pressure building inside a freezing pipe.",
  },
  {
    title: "Apply gentle heat",
    description: "A hair dryer or warm towel on an exposed frozen section can help, never an open flame.",
  },
  {
    title: "Don't wait for it to burst",
    description: "Call as soon as you notice reduced flow or visible frost on a pipe.",
  },
];

export const FLOODING_TIPS: EmergencyTip[] = [
  {
    title: "Cut power to the affected area",
    description: "If it's safe to reach, shut off electricity to flooded rooms at the breaker panel.",
  },
  {
    title: "Shut off the main valve",
    description: "Stop incoming water immediately, then call our 24/7 line.",
  },
  {
    title: "Move valuables to higher ground",
    description: "Protect what you can while you wait, but don't enter standing water near outlets.",
  },
  {
    title: "Document the damage",
    description: "Photos now make insurance claims faster later.",
  },
];
