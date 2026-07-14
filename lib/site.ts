import type { IconType } from "react-icons";
import {
  PiBuildingApartmentBold,
  PiCraneTowerBold,
  PiFacebookLogoBold,
  PiFactoryBold,
  PiFileTextBold,
  PiForkKnifeBold,
  PiPackageBold,
  PiHandshakeBold,
  PiInstagramLogoBold,
  PiLeafBold,
  PiLightbulbBold,
  PiLinkedinLogoBold,
  PiMedalBold,
  PiPlantBold,
  PiSealCheckBold,
  PiTrendUpBold,
  PiTruckBold,
  PiUsersThreeBold,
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

export type CompanyAccent = "brand" | "navy" | "lime";

export type Company = {
  slug: string;
  name: string;
  shortName: string;
  industry: string;
  motto: string;
  summary: string;
  offerings: string[];
  services: string[];
  href: string;
  accent: CompanyAccent;
  icon: IconType;
};

export const COMPANIES: Company[] = [
  {
    slug: "chebez-global-venture",
    name: "Chebez Global Venture Ltd",
    shortName: "Chebez Global Venture",
    industry: "Manufacturing & Industrial Supply",
    motto: "Driven by Quality. Defined by Results.",
    summary:
      "Premium calcium carbonate manufacturing, plus AC gas and copper wire supply for industrial, commercial and construction clients.",
    offerings: ["Calcium Carbonate", "AC Gas", "Copper Wire"],
    services: [
      "Calcium carbonate production",
      "AC gas supply & distribution",
      "Copper wire supply",
      "Bulk & nationwide delivery",
    ],
    href: "/companies/chebez-global-venture",
    accent: "navy",
    icon: PiFactoryBold,
  },
  {
    slug: "iga-global",
    name: "IGA Global Investment Ltd",
    shortName: "IGA Global",
    industry: "Real Estate",
    motto: "Building wealth through property.",
    summary:
      "Property investment advisory, land sales and residential development across Nigeria, built on transparency and long-term value.",
    offerings: ["Properties", "Land", "Investment Advisory"],
    services: [
      "Property leasing & rentals",
      "Real estate development",
      "Land sales & acquisition",
      "Property investment advisory",
    ],
    href: "/companies/iga-global",
    accent: "brand",
    icon: PiBuildingApartmentBold,
  },
  {
    slug: "body-plant",
    name: "Body Plant Nature Resources",
    shortName: "Body Plant",
    industry: "Food & Beverage",
    motto: "Pure, proven, and purposefully made.",
    summary:
      "Plant-based food products made from the date fruit — NAFDAC, SON and HALAL certified, and made for everyday wellness.",
    offerings: ["Date Syrup", "Date Tea"],
    services: [
      "Plant-based food manufacturing",
      "Product distribution",
      "Retail & supermarket supply",
    ],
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

export const ABOUT = {
  eyebrow: "About the Group",
  heading: "One group, three companies, a single standard.",
  body: [
    "Chebez Group is the parent company behind three independent businesses — a manufacturer and industrial supplier, a real estate investment firm, and a plant-based food producer. Each runs its own operations, serves its own market, and answers to the same standard of quality.",
    "From our base in Abuja, we build businesses that solve for the basic necessities of life: what industry is built with, where people live, and what they put in their bodies.",
  ],
  points: [
    "Independent companies, one governance standard",
    "Certified products — NAFDAC, SON and HALAL",
    "Serving industrial, commercial and consumer markets",
  ],
} as const;

// TODO: confirm with client — INFO.md leaves the Group-level About, Mission and
// Vision blank. The copy below is drafted from what the three subsidiaries have
// in common and must be approved (or replaced) before launch.
export const GROUP_PURPOSE = {
  story: [
    "Chebez Group began with a single question: what do people actually need, and who is making it properly?",
    "The answer turned into three businesses. One manufactures the mineral that industry is built with and supplies the gas and wire that keep buildings running. One builds and verifies the homes and land people put their savings into. One makes the food that goes into a child's breakfast.",
    "They serve different markets and answer to different customers. What they share is a refusal to move on quality, and a head office in Abuja that holds each of them to it.",
  ],
  mission:
    "To build businesses that solve for the basic necessities of life — what industry is built with, where people live, and what they put in their bodies — through innovative technology and environmentally responsible practice.",
  vision:
    "To become the leading provider of solutions to the basic necessities of life, for the people of our immediate environment and the world at large.",
  governance: [
    {
      title: "Independent operation",
      description:
        "Each company runs its own operations, sets its own targets, and owns its own results. The Group does not run them by committee.",
    },
    {
      title: "One quality standard",
      description:
        "Independence stops at quality. Every company is held to the same standard, and certification is verified by outside bodies rather than asserted by us.",
    },
    {
      title: "Ethical practice",
      description:
        "Honesty and transparency in what we claim, what we sell, and what we document. We do what we say we will do.",
    },
    {
      title: "Environmental responsibility",
      description:
        "Healthy and environment-friendly practice in production and delivery. Growth never comes at the environment's expense.",
    },
  ],
} as const;

export type Industry = {
  name: string;
  description: string;
  icon: IconType;
};

export const INDUSTRIES: Industry[] = [
  {
    name: "Manufacturing",
    description:
      "Production of premium calcium carbonate to consistent industry specification.",
    icon: PiFactoryBold,
  },
  {
    name: "Industrial Supply",
    description:
      "AC gas and copper wire supplied at both small-scale and bulk volume.",
    icon: PiTruckBold,
  },
  {
    name: "Real Estate",
    description:
      "Residential development, land acquisition and property advisory.",
    icon: PiBuildingApartmentBold,
  },
  {
    name: "Food & Beverage",
    description:
      "Plant-based food manufacturing built on natural, certified ingredients.",
    icon: PiForkKnifeBold,
  },
  {
    name: "Investment",
    description:
      "Advisory that turns property into long-term, transferable wealth.",
    icon: PiTrendUpBold,
  },
  {
    name: "Construction",
    description:
      "Materials and supply that support builders and contractors on site.",
    icon: PiCraneTowerBold,
  },
];

export type Product = {
  name: string;
  description: string;
  company: string;
  companySlug: string;
  href: string;
  accent: CompanyAccent;
};

export const PRODUCTS: Product[] = [
  {
    name: "Calcium Carbonate",
    description:
      "A high-quality industrial mineral used in construction, paints, plastics and manufacturing.",
    company: "Chebez Global Venture",
    companySlug: "chebez-global-venture",
    href: "/companies/chebez-global-venture",
    accent: "navy",
  },
  {
    name: "AC Gas",
    description:
      "Air-conditioning and refrigeration gases for residential, commercial and industrial cooling.",
    company: "Chebez Global Venture",
    companySlug: "chebez-global-venture",
    href: "/companies/chebez-global-venture",
    accent: "navy",
  },
  {
    name: "Copper Wire",
    description:
      "Durable, high-performance copper wire for electrical, construction and industrial use.",
    company: "Chebez Global Venture",
    companySlug: "chebez-global-venture",
    href: "/companies/chebez-global-venture",
    accent: "navy",
  },
  {
    name: "Residential Properties",
    description:
      "Homes and developments built to be genuinely affordable without cutting quality.",
    company: "IGA Global",
    companySlug: "iga-global",
    href: "/companies/iga-global",
    accent: "brand",
  },
  {
    name: "Land",
    description:
      "Verified plots with clear documentation, sold and acquired with full title support.",
    company: "IGA Global",
    companySlug: "iga-global",
    href: "/companies/iga-global",
    accent: "brand",
  },
  {
    name: "Date Syrup",
    description:
      "A thick, 100% natural sweetener from the date fruit. No added sugar, suitable from six months up.",
    company: "Body Plant",
    companySlug: "body-plant",
    href: "/companies/body-plant",
    accent: "lime",
  },
  {
    name: "Date Tea",
    description:
      "A rich blend of roasted date seeds — the richness of coffee, with none of the caffeine.",
    company: "Body Plant",
    companySlug: "body-plant",
    href: "/companies/body-plant",
    accent: "lime",
  },
];

export type Value = {
  name: string;
  description: string;
  icon: IconType;
};

export const VALUES: Value[] = [
  {
    name: "Quality",
    description:
      "Strict quality control and adherence to industry standards, in every product we put our name on.",
    icon: PiSealCheckBold,
  },
  {
    name: "Innovation",
    description:
      "Innovative technologies in production and delivery, chosen for results rather than novelty.",
    icon: PiLightbulbBold,
  },
  {
    name: "Integrity",
    description:
      "Honesty, transparency and ethical practice — we do what we say we will do.",
    icon: PiHandshakeBold,
  },
  {
    name: "Customer Focus",
    description:
      "Our customers, partners and teams sit at the centre of how every decision gets made.",
    icon: PiUsersThreeBold,
  },
  {
    name: "Sustainability",
    description:
      "Healthy, environmentally responsible practice — growth never at the environment's expense.",
    icon: PiPlantBold,
  },
  {
    name: "Excellence",
    description:
      "Outstanding results across operations, commerce and people. Good enough is not our standard.",
    icon: PiMedalBold,
  },
];

export type Service = {
  name: string;
  description: string;
  deliveredBy: string;
  companySlug: string;
  href: string;
  icon: IconType;
};

export const SERVICES: Service[] = [
  {
    name: "Manufacturing",
    description:
      "Calcium carbonate produced to consistent industry specification, under strict quality control.",
    deliveredBy: "Chebez Global Venture",
    companySlug: "chebez-global-venture",
    href: "/companies/chebez-global-venture",
    icon: PiFactoryBold,
  },
  {
    name: "Industrial Supply",
    description:
      "AC gas and copper wire supplied to industrial, commercial and construction clients.",
    deliveredBy: "Chebez Global Venture",
    companySlug: "chebez-global-venture",
    href: "/companies/chebez-global-venture",
    icon: PiPackageBold,
  },
  {
    name: "Property Development & Sales",
    description:
      "Land acquisition, residential development, leasing and rentals — with title verified before you commit.",
    deliveredBy: "IGA Global",
    companySlug: "iga-global",
    href: "/companies/iga-global",
    icon: PiBuildingApartmentBold,
  },
  {
    name: "Investment Advisory",
    description:
      "Guidance on where property returns actually come from, and what a market is really worth.",
    deliveredBy: "IGA Global",
    companySlug: "iga-global",
    href: "/companies/iga-global",
    icon: PiTrendUpBold,
  },
  {
    name: "Food Manufacturing",
    description:
      "Plant-based food production from the date fruit, certified by NAFDAC, SON and HALAL.",
    deliveredBy: "Body Plant",
    companySlug: "body-plant",
    href: "/companies/body-plant",
    icon: PiLeafBold,
  },
  {
    name: "Distribution",
    description:
      "Bulk and small-scale delivery nationwide, plus retail and supermarket supply.",
    deliveredBy: "Body Plant & Chebez Global Venture",
    companySlug: "body-plant",
    href: "/companies/body-plant",
    icon: PiTruckBold,
  },
];

export type Certification = {
  abbr: string;
  name: string;
  detail: string;
};

export const CERTIFICATIONS: Certification[] = [
  {
    abbr: "NAFDAC",
    name: "National Agency for Food and Drug Administration and Control",
    detail: "Body Plant's date syrup is NAFDAC certified for sale as a food product.",
  },
  {
    abbr: "SON",
    name: "Standards Organisation of Nigeria",
    detail: "Certified against the national standard for product quality and safety.",
  },
  {
    abbr: "HALAL",
    name: "Halal Certified",
    detail: "Independently certified halal, so the product is open to every household.",
  },
];

export type Assurance = {
  title: string;
  description: string;
  icon: IconType;
};

export const ASSURANCES: Assurance[] = [
  {
    title: "Bulk and small-scale supply",
    description:
      "We serve both a single order and a high-volume contract, at the same standard.",
    icon: PiPackageBold,
  },
  {
    title: "Nationwide delivery",
    description:
      "Delivery is scheduled around your location and your timeline, anywhere in Nigeria.",
    icon: PiTruckBold,
  },
  {
    title: "Verified documentation",
    description:
      "Land and property come with ownership and title verified before you commit.",
    icon: PiFileTextBold,
  },
];

export type Leader = {
  name: string;
  role: string;
  company: string;
  bio: string;
  initials: string;
  accent: CompanyAccent;
};

export const LEADERS: Leader[] = [
  {
    name: "Gabriel Iweka",
    role: "Founder & Chief Executive Officer",
    company: "Chebez Global Venture",
    bio: "Provides strategic leadership across the Group, overseeing growth, operations and business development. His commitment to quality has guided the company from inception to a trusted supplier of calcium carbonate, AC gas and copper wire.",
    initials: "GI",
    accent: "brand",
  },
  {
    name: "Chinazorkam Iweka-Obuge",
    role: "Chief Operating Officer",
    company: "Chebez Global Venture",
    bio: "One of the company's first employees, she has been part of its journey since inception. She oversees daily business activity, ensuring efficiency, quality and excellent service delivery across the organization.",
    initials: "CI",
    accent: "navy",
  },
];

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
