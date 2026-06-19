export const BUSINESS_NAME = "{{BUSINESS_NAME}}";
export const CITY_PROVINCE = "{{CITY_PROVINCE}}";
export const PHONE = "{{PHONE}}";
export const PHONE_TEL = "{{PHONE}}".replace(/[^\d+]/g, "");
export const EMAIL = "{{EMAIL}}";
export const SERVICE_AREAS_RAW = "{{SERVICE_AREAS}}";
export const SERVICE_AREAS: string[] = SERVICE_AREAS_RAW.split(",").map((a) =>
  a.trim()
);

export const WHATSAPP_NUMBER = "{{PHONE}}".replace(/[^\d]/g, "");

export const BUSINESS_HOURS = [
  { day: "Monday – Friday", hours: "7:00 AM – 7:00 PM" },
  { day: "Saturday", hours: "8:00 AM – 5:00 PM" },
  { day: "Sunday", hours: "Emergency calls only" },
  { day: "24/7 Emergency Line", hours: "Always answered" },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Emergency", href: "/emergency" },
  { label: "Water Heaters", href: "/water-heaters" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
