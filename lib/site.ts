import type { IconType } from "react-icons";
import {
  PiBuildingApartmentBold,
  PiFacebookLogoBold,
  PiFactoryBold,
  PiInstagramLogoBold,
  PiLeafBold,
  PiLinkedinLogoBold,
  PiXLogoBold,
} from "react-icons/pi";

export const SITE = {
  name: "Chebez Group",
  legalName: "Chebez Group",
  url: "https://chebezgroup.org",
  tagline: "Building Businesses That Create Lasting Value",
  shortDescription:
    "A diversified group driving innovation across manufacturing, industrial supply, real estate, and natural health products.",
  description:
    "Chebez Group is the parent company behind Chebez Global Venture, IGA Global and Body Plant — driving innovation across manufacturing, industrial supply, real estate, and natural health products.",
  locale: "en_NG",
  foundingLocation: "Abuja, Nigeria",
} as const;

export const CONTACT = {
  headOffice: {
    label: "Head Office",
    street: "Plot C-83 Murtala Mohammed Expressway",
    area: "Dawaki",
    city: "Abuja",
    country: "Nigeria",
    get full() {
      return `${this.street}, ${this.area}, ${this.city}, ${this.country}`;
    },
  },
  phones: ["09055008884", "09055008882"],
  // TODO: confirm with client — no group email address is documented in INFO.md.
  email: "info@chebezgroup.org",
  hours: [
    { days: "Monday – Friday", time: "8:00am – 5:00pm" },
    { days: "Saturday", time: "9:00am – 2:00pm" },
    { days: "Sunday", time: "Closed" },
  ],
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Plot+C-83+Murtala+Mohammed+Expressway+Dawaki+Abuja",
} as const;

export type SocialLink = {
  name: string;
  href: string;
  icon: IconType;
};

// TODO: confirm with client — only Body Plant's Instagram (@bodyplantnature) is
// documented. Group handles below are placeholders and must be verified.
export const SOCIALS: SocialLink[] = [
  { name: "LinkedIn", href: "https://linkedin.com", icon: PiLinkedinLogoBold },
  { name: "Instagram", href: "https://instagram.com", icon: PiInstagramLogoBold },
  { name: "Facebook", href: "https://facebook.com", icon: PiFacebookLogoBold },
  { name: "X", href: "https://x.com", icon: PiXLogoBold },
];

export type NavItem = {
  label: string;
  href: string;
};

export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Companies", href: "/companies" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "News", href: "/news" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export type Company = {
  slug: string;
  name: string;
  shortName: string;
  industry: string;
  summary: string;
  offerings: string[];
  href: string;
  accent: "brand" | "navy" | "lime";
  icon: IconType;
};

export const COMPANIES: Company[] = [
  {
    slug: "chebez-global-venture",
    name: "Chebez Global Venture Ltd",
    shortName: "Chebez Global Venture",
    industry: "Manufacturing & Industrial Supply",
    summary:
      "Premium calcium carbonate manufacturing, plus AC gas and copper wire supply for industrial, commercial and construction clients.",
    offerings: ["Calcium Carbonate", "AC Gas", "Copper Wire"],
    href: "/companies/chebez-global-venture",
    accent: "navy",
    icon: PiFactoryBold,
  },
  {
    slug: "iga-global",
    name: "IGA Global Investment Ltd",
    shortName: "IGA Global",
    industry: "Real Estate",
    summary:
      "Property investment advisory, land sales and residential development across Nigeria, built on transparency and long-term value.",
    offerings: ["Properties", "Land", "Investment Advisory"],
    href: "/companies/iga-global",
    accent: "brand",
    icon: PiBuildingApartmentBold,
  },
  {
    slug: "body-plant",
    name: "Body Plant Nature Resources",
    shortName: "Body Plant",
    industry: "Food & Beverage",
    summary:
      "Plant-based food products made from the date fruit — NAFDAC, SON and HALAL certified, and made for everyday wellness.",
    offerings: ["Date Syrup", "Date Tea"],
    href: "/companies/body-plant",
    accent: "lime",
    icon: PiLeafBold,
  },
];

export const GROUP_STATS = [
  { value: "03", label: "Companies", detail: "Operating under the Group" },
  { value: "06", label: "Industries", detail: "From manufacturing to wellness" },
  { value: "07", label: "Products", detail: "Serving homes and industry" },
] as const;

export const FOOTER_LINKS = {
  company: {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Leadership", href: "/leadership" },
      { label: "Our Values", href: "/about#values" },
      { label: "Careers", href: "/careers" },
    ],
  },
  resources: {
    title: "Resources",
    links: [
      { label: "Services", href: "/services" },
      { label: "Products", href: "/products" },
      { label: "News & Insights", href: "/news" },
      { label: "Contact", href: "/contact" },
    ],
  },
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms" },
  ],
} as const;
