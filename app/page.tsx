import type { Metadata } from "next";

import { AboutPreview } from "@/components/sections/AboutPreview";
import { Certifications } from "@/components/sections/Certifications";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { GroupCompanies } from "@/components/sections/GroupCompanies";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { LeadershipPreview } from "@/components/sections/LeadershipPreview";
import { ProductsShowcase } from "@/components/sections/ProductsShowcase";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `${SITE.name} — ${SITE.tagline}`,
  description: SITE.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <GroupCompanies />
      <Industries />
      <ProductsShowcase />
      <ServicesOverview />
      <Certifications />
      <WhyChooseUs />
      <LeadershipPreview />
      <CtaBanner />
    </>
  );
}
