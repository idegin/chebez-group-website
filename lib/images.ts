import type { StaticImageData } from "next/image";

import aboutAerial from "@/public/images/about-aerial.webp";
import aboutOperations from "@/public/images/about-operations.webp";
import companyBodyPlant from "@/public/images/company-body-plant.webp";
import companyChebezGlobalVenture from "@/public/images/company-chebez-global-venture.webp";
import companyIgaGlobal from "@/public/images/company-iga-global.webp";
import heroAbout from "@/public/images/hero-about.webp";
import heroCareers from "@/public/images/hero-careers.webp";
import heroContact from "@/public/images/hero-contact.webp";
import heroIndustry from "@/public/images/hero-industry.webp";
import heroLeadership from "@/public/images/hero-leadership.webp";
import heroNews from "@/public/images/hero-news.webp";
import wideBodyPlant from "@/public/images/wide-body-plant.webp";
import wideChebezGlobalVenture from "@/public/images/wide-chebez-global-venture.webp";
import wideIgaGlobal from "@/public/images/wide-iga-global.webp";
import industriesBackdrop from "@/public/images/industries-backdrop.webp";
import leadershipOffice from "@/public/images/leadership-office.webp";
import productAcGas from "@/public/images/product-ac-gas.webp";
import productCalciumCarbonate from "@/public/images/product-calcium-carbonate.webp";
import productCopperWire from "@/public/images/product-copper-wire.webp";
import productDateSyrup from "@/public/images/product-date-syrup.webp";
import productDateTea from "@/public/images/product-date-tea.webp";
import productLand from "@/public/images/product-land.webp";
import productResidentialProperties from "@/public/images/product-residential-properties.webp";
import valuesTexture from "@/public/images/values-texture.webp";

export type Media = {
  src: StaticImageData;
  alt: string;
};

export const IMAGES = {
  hero: {
    src: heroIndustry,
    alt: "An industrial processing plant at dusk, its towers and pipework silhouetted against the sky.",
  },
  aboutAerial: {
    src: aboutAerial,
    alt: "Aerial view of an industrial site, with storage tanks, access roads and loading yards laid out below.",
  },
  aboutOperations: {
    src: aboutOperations,
    alt: "Two colleagues in conversation across a table in a bright office overlooking the city.",
  },
  industriesBackdrop: {
    src: industriesBackdrop,
    alt: "",
  },
  valuesTexture: {
    src: valuesTexture,
    alt: "",
  },
  leadership: {
    src: leadershipOffice,
    alt: "Two colleagues reviewing work together at a laptop in a meeting room.",
  },
  heroAbout: {
    src: heroAbout,
    alt: "",
  },
  heroLeadership: {
    src: heroLeadership,
    alt: "",
  },
  heroNews: {
    src: heroNews,
    alt: "",
  },
  heroCareers: {
    src: heroCareers,
    alt: "",
  },
  heroContact: {
    src: heroContact,
    alt: "",
  },
  heroProducts: {
    src: productCopperWire,
    alt: "",
  },
  heroServices: {
    src: industriesBackdrop,
    alt: "",
  },
} satisfies Record<string, Media>;

export const COMPANY_WIDE_IMAGES: Record<string, Media> = {
  "chebez-global-venture": {
    src: wideChebezGlobalVenture,
    alt: "An industrial processing plant lit up against the night sky.",
  },
  "iga-global": {
    src: wideIgaGlobal,
    alt: "Modern waterfront apartment buildings under an open sky.",
  },
  "body-plant": {
    src: wideBodyPlant,
    alt: "A spread of fresh, natural plant-based ingredients laid out on a wooden table.",
  },
};

export const COMPANY_IMAGES: Record<string, Media> = {
  "chebez-global-venture": {
    src: companyChebezGlobalVenture,
    alt: "Workers in hard hats and high-visibility vests on the floor of a manufacturing facility.",
  },
  "iga-global": {
    src: companyIgaGlobal,
    alt: "A modern residential property with a terrace and pool, overlooking open countryside.",
  },
  "body-plant": {
    src: companyBodyPlant,
    alt: "Ripe dates hanging in dense golden bunches from a date palm.",
  },
};

export const PRODUCT_IMAGES: Record<string, Media> = {
  "Calcium Carbonate": {
    src: productCalciumCarbonate,
    alt: "A close-up of fine white calcium carbonate powder.",
  },
  "AC Gas": {
    src: productAcGas,
    alt: "Technicians servicing air-conditioning units mounted on the facade of a building.",
  },
  "Copper Wire": {
    src: productCopperWire,
    alt: "Bundled strands of bright copper wire, lit so the metal glows.",
  },
  "Residential Properties": {
    src: productResidentialProperties,
    alt: "A contemporary timber-clad home at golden hour, framed by trees.",
  },
  Land: {
    src: productLand,
    alt: "Aerial view of open land traced by a winding river.",
  },
  "Date Syrup": {
    src: productDateSyrup,
    alt: "Dark date syrup being poured in a slow ribbon over a stack of pancakes.",
  },
  "Date Tea": {
    src: productDateTea,
    alt: "A cup of freshly brewed tea on a warm wooden table, seen from above.",
  },
};
