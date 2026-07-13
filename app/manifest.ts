import type { MetadataRoute } from "next";

import { SITE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} — ${SITE.tagline}`,
    short_name: SITE.name,
    description: SITE.shortDescription,
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    lang: "en-NG",
    dir: "ltr",
    categories: ["business", "productivity"],
    background_color: "#f8fafb",
    theme_color: "#01233f",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Our Companies",
        short_name: "Companies",
        url: "/companies",
        description: "Chebez Global Venture, IGA Global and Body Plant",
      },
      {
        name: "Products",
        short_name: "Products",
        url: "/products",
        description: "Every product across the Group",
      },
      {
        name: "Contact Us",
        short_name: "Contact",
        url: "/contact",
        description: "Talk to the right company in the Group",
      },
    ],
  };
}
