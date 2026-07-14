import type { IconType } from "react-icons";
import {
  PiBuildingApartmentBold,
  PiCoffeeBold,
  PiDropBold,
  PiFactoryBold,
  PiFireBold,
  PiLeafBold,
  PiLightningBold,
  PiMapPinAreaBold,
  PiMountainsBold,
  PiSnowflakeBold,
} from "react-icons/pi";

import type { CompanyAccent } from "@/lib/site";

export type CompanyValue = {
  letter?: string;
  name: string;
  description: string;
};

export type CompanyProduct = {
  name: string;
  imageKey: string;
  description: string;
  applications: string[];
  icon: IconType;
};

export type CompanyLeader = {
  name: string;
  role: string;
  bio: string;
  initials: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type CompanyProfile = {
  slug: string;
  name: string;
  shortName: string;
  industry: string;
  motto: string;
  accent: CompanyAccent;
  icon: IconType;
  imageKey: string;
  about: string[];
  mission: string;
  vision: string;
  values: CompanyValue[];
  valuesNote?: string;
  services: string[];
  products: CompanyProduct[];
  leaders: CompanyLeader[];
  faqs: Faq[];
  contact: {
    addresses: string[];
    phones: string[];
    instagram?: string;
  };
};

export const COMPANY_PROFILES: CompanyProfile[] = [
  {
    slug: "chebez-global-venture",
    name: "Chebez Global Venture Ltd",
    shortName: "Chebez Global Venture",
    industry: "Manufacturing & Industrial Supply",
    motto: "Driven by Quality. Defined by Results.",
    accent: "navy",
    icon: PiFactoryBold,
    imageKey: "chebez-global-venture",
    about: [
      "Chebez Global Venture Ltd is a diversified company specializing in the manufacturing of premium calcium carbonate and the supply of AC gas and copper wire for industrial, commercial, and construction applications.",
      "Committed to quality, innovation, and customer satisfaction, we deliver reliable products and solutions that support the needs of businesses and communities — providing exceptional value while advancing our vision of becoming a leading provider of essential products and services.",
    ],
    mission:
      "To engage innovative technologies in production and service delivery, while considering the best healthy and environment friendly practices for our products and services.",
    vision:
      "To become the leading provider of solutions to the basic necessities of life to people of our immediate environment and the world at large.",
    valuesNote: "Our values spell out our name.",
    values: [
      {
        letter: "C",
        name: "Customer Focus & Satisfaction",
        description: "The customer sets the standard we are measured against.",
      },
      {
        letter: "H",
        name: "Healthy Lifestyle & Environmental Responsibility",
        description: "Production that does not cost the environment its health.",
      },
      {
        letter: "E",
        name: "Enterprise",
        description: "We back our own initiative and act on it.",
      },
      {
        letter: "B",
        name: "Business Innovation",
        description: "New methods where they produce better results.",
      },
      {
        letter: "E",
        name: "Excellence",
        description: "Consistency in the product, order after order.",
      },
      {
        letter: "Z",
        name: "Zeal",
        description: "The energy to see difficult work through.",
      },
    ],
    services: [
      "Calcium carbonate production",
      "AC gas supply and distribution",
      "Copper wire supply",
      "Bulk and small-scale orders",
      "Nationwide delivery",
      "Industrial solutions",
    ],
    products: [
      {
        name: "Calcium Carbonate",
        imageKey: "Calcium Carbonate",
        description:
          "A high quality industrial mineral used in a wide range of applications. Produced to meet industry standards, ensuring consistency, reliability, and performance.",
        applications: [
          "Construction",
          "Manufacturing",
          "Paints",
          "Plastics",
          "Industrial processes",
        ],
        icon: PiMountainsBold,
      },
      {
        name: "AC Gas",
        imageKey: "AC Gas",
        description:
          "Quality air-conditioning and refrigeration gases, sourced and delivered with a focus on safety, efficiency, and customer satisfaction.",
        applications: [
          "Residential cooling",
          "Commercial cooling",
          "Industrial cooling systems",
        ],
        icon: PiSnowflakeBold,
      },
      {
        name: "Copper Wire",
        imageKey: "Copper Wire",
        description:
          "Durable, high-performance copper wire designed to support efficient power transmission and long-lasting performance.",
        applications: ["Electrical", "Construction", "Industrial applications"],
        icon: PiLightningBold,
      },
    ],
    leaders: [
      {
        name: "Mr. Gabriel Iweka",
        role: "Founder & Chief Executive Officer",
        initials: "GI",
        bio: "Provides strategic leadership and oversees the company's growth, operations, and business development. His vision and commitment to quality have guided the company from its inception to becoming a trusted provider of calcium carbonate, AC gas, and copper wire solutions.",
      },
      {
        name: "Mrs. Chinazorkam Iweka-Obuge",
        role: "Chief Operating Officer",
        initials: "CI",
        bio: "As one of the company's first employees, she has been part of its journey since inception, helping to build and strengthen its operations. She oversees daily business activities, ensuring efficiency, quality, and excellent service delivery across the organization.",
      },
    ],
    faqs: [
      {
        question: "What products does Chebez Global Venture Ltd offer?",
        answer:
          "We manufacture calcium carbonate and supply AC gas and copper wires.",
      },
      {
        question: "Who are your products designed for?",
        answer:
          "Our products serve clients in the construction, manufacturing, industrial and commercial sectors.",
      },
      {
        question: "Do you provide bulk orders?",
        answer:
          "Yes. We cater to both small scale and large volume supply requirements.",
      },
      {
        question: "How do you ensure product quality?",
        answer:
          "We maintain strict quality control processes and adhere to industry standards to ensure consistency and reliability.",
      },
      {
        question: "Do you offer nationwide delivery?",
        answer:
          "Yes. We work to ensure timely and efficient delivery based on customer requirements and location.",
      },
    ],
    contact: {
      addresses: [
        "Plot C-83 Murtala Mohammed Expressway, Dawaki, Abuja",
        "Plot No. AVS 48 Cadastral Zone 04-07, Gwagwalada District, FCT, Abuja",
      ],
      phones: ["09055008884", "09055008882"],
    },
  },
  {
    slug: "iga-global",
    name: "IGA Global Investment Ltd",
    shortName: "IGA Global",
    industry: "Real Estate",
    motto: "Building wealth through property.",
    accent: "brand",
    icon: PiBuildingApartmentBold,
    imageKey: "iga-global",
    about: [
      "IGA Global Investment Ltd is a property investment advisory and marketing firm focused on helping clients invest in residential real estate in Nigeria.",
      "We acquire land, plan and construct developments, and advise clients on where property returns actually come from — with ownership and documentation verified before anyone commits.",
    ],
    mission:
      "To develop high quality, affordable properties that meet the housing needs of individuals and families, while fostering economic growth, enhancing communities, and providing exceptional value through integrity, innovation and professional excellence.",
    vision:
      "To be a globally trusted and leading real estate development company, recognized for excellence in property acquisition, investment advisory, and wealth creation that transforms communities by delivering innovative, sustainable and affordable housing solutions that improve lives and create lasting value for generations.",
    values: [
      {
        name: "Integrity",
        description:
          "Upholding honesty, transparency and ethical business practices.",
      },
      {
        name: "Excellence",
        description: "Delivering quality developments and outstanding service.",
      },
      {
        name: "Affordability",
        description:
          "Making home ownership and real estate investment accessible to more people.",
      },
      {
        name: "Innovation",
        description:
          "Embracing modern solutions to improve property development and customer experience.",
      },
      {
        name: "Sustainability",
        description:
          "Creating environmentally responsible and resilient communities.",
      },
      {
        name: "Customer Commitment",
        description:
          "Prioritizing the needs and satisfaction of clients and stakeholders.",
      },
      {
        name: "Community Impact",
        description: "Contributing positively to social and economic development.",
      },
    ],
    services: [
      "Property leasing and rentals",
      "Real estate development",
      "Land sales and acquisition",
      "Property investment advisory",
    ],
    products: [
      {
        name: "Residential Properties",
        imageKey: "Residential Properties",
        description:
          "Homes and developments built to be genuinely affordable without cutting quality, for individuals and families.",
        applications: ["Home ownership", "Rentals", "Leasing"],
        icon: PiBuildingApartmentBold,
      },
      {
        name: "Land",
        imageKey: "Land",
        description:
          "Verified plots sold and acquired with full support on ownership and documentation.",
        applications: ["Investment", "Development", "Acquisition"],
        icon: PiMapPinAreaBold,
      },
    ],
    leaders: [
      {
        name: "Iweka Gabriel Achebe",
        role: "Chief Executive Officer",
        initials: "IA",
        bio: "Leads IGA Global's property acquisition, development and investment advisory work, with a focus on making home ownership reachable for more people.",
      },
    ],
    faqs: [
      {
        question: "What services do you offer?",
        answer:
          "We provide property sales, rentals, leasing, land sales, real estate development and investment advisory.",
      },
      {
        question: "How do I buy a property from your company?",
        answer:
          "Contact our sales team, choose a property, inspect it, complete the required documentation, and make payments according to the agreed terms.",
      },
      {
        question: "Can I inspect a property before buying?",
        answer: "Yes. Property inspections can be arranged by appointment.",
      },
    ],
    contact: {
      addresses: ["Plot C-83 Murtala Mohammed Expressway, Dawaki, Abuja"],
      phones: ["09110028879"],
    },
  },
  {
    slug: "body-plant",
    name: "Body Plant Nature Resources",
    shortName: "Body Plant",
    industry: "Food & Beverage",
    motto: "Pure, proven, and purposefully made.",
    accent: "lime",
    icon: PiLeafBold,
    imageKey: "body-plant",
    about: [
      "Bodyplant Nature Resources is into the production and distribution of healthy plant based food products. Our maiden products are the Date Syrup and the Date Tea.",
      "Both are made from the date fruit, certified by NAFDAC, SON and HALAL, and made for everyday wellness — for adults and children alike.",
    ],
    mission:
      "To nourish lives and transform health outcomes by creating premium natural products that are accessible to all through quality, excellence and innovation.",
    vision:
      "To be the most trusted leader in plant-based and natural products — empowering individuals to take control of their health through products that are pure, proven, and purposefully made.",
    values: [
      {
        name: "Integrity",
        description:
          "We do what we say. Every ingredient, every claim, and every partnership reflects our commitment to honesty and transparency.",
      },
      {
        name: "Innovation",
        description:
          "We embrace science and creativity to continuously improve our products and processes, staying at the forefront of nutritional advancement.",
      },
      {
        name: "Quality",
        description:
          "We hold ourselves to the highest standards — from plant sourcing to final product — because our customers deserve nothing less.",
      },
      {
        name: "People First",
        description:
          "Our customers, partners, and team members are at the heart of everything we do. Their wellbeing drives our decisions.",
      },
      {
        name: "Sustainability",
        description:
          "We are stewards of the natural resources we depend on. Our growth will never come at the expense of the environment or the communities we serve.",
      },
      {
        name: "Excellence",
        description:
          "We pursue outstanding results in every area — operational, commercial, and human — because good enough is never our standard.",
      },
    ],
    services: [
      "Manufacturing of Bodyplant Date Syrup",
      "Manufacturing of Bodyplant Date Tea",
      "Distribution and retail supply",
    ],
    products: [
      {
        name: "Date Syrup",
        imageKey: "Date Syrup",
        description:
          "A thick viscous syrup gotten from the date fruit. 100% natural, with no added sugar. Used as a natural sweetener for all purposes, and suitable for both adults and children from six months up.",
        applications: ["Tea", "Coffee", "Yoghurt", "Pap"],
        icon: PiDropBold,
      },
      {
        name: "Date Tea",
        imageKey: "Date Tea",
        description:
          "A rich blend of roasted date seeds. Gives the richness of coffee without the caffeine, and comes in a teabag to enhance enjoyment.",
        applications: ["Caffeine-free brew", "Everyday wellness"],
        icon: PiCoffeeBold,
      },
    ],
    leaders: [],
    faqs: [
      {
        question: "How do I take Bodyplant date syrup?",
        answer: "You can use it to sweeten your tea, coffee, yoghurt or pap.",
      },
      {
        question: "Does Bodyplant date syrup contain sugar?",
        answer: "No, Bodyplant date syrup does not contain sugar.",
      },
      {
        question: "Is Bodyplant date syrup suitable for kids?",
        answer:
          "Yes, Bodyplant date syrup is very suitable for kids from 6 months upwards.",
      },
      {
        question: "How do I order Bodyplant Date Syrup?",
        answer:
          "You can place an order on our website, and you can also check the nearest supermarket to you within Abuja.",
      },
      {
        question: "Is Bodyplant date syrup certified?",
        answer:
          "Yes, Bodyplant date syrup is certified by NAFDAC, SON and HALAL.",
      },
      {
        question: "Does Bodyplant Date Tea contain caffeine?",
        answer: "No, it does not.",
      },
    ],
    contact: {
      addresses: [
        "Plot C-83 Murtala Mohammed Expressway, Dawaki, Abuja",
      ],
      phones: ["09055008884", "09055008885"],
      instagram: "https://instagram.com/bodyplantnature",
    },
  },
];

export const PLACEHOLDER_ICON = PiFireBold;

export function getCompany(slug: string) {
  return COMPANY_PROFILES.find((company) => company.slug === slug);
}
