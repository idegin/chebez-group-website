import { AboutPreview } from "@/components/sections/AboutPreview";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { GroupCompanies } from "@/components/sections/GroupCompanies";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { LeadershipPreview } from "@/components/sections/LeadershipPreview";
import { ProductsShowcase } from "@/components/sections/ProductsShowcase";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <GroupCompanies />
      <Industries />
      <ProductsShowcase />
      <ServicesOverview />
      <WhyChooseUs />
      <LeadershipPreview />
      <CtaBanner />
    </>
  );
}
