import Hero from "@/components/hero/Hero";
import CTASection from "@/components/ui/CTASection";
import { HomeFlowEnvironment } from "@/components/home/HomeFlowEnvironment";
import { FlowSection } from "@/components/home/FlowSection";
import StoryBridge from "@/components/home/StoryBridge";
import ClientLogos from "@/components/home/ClientLogos";
import {
  WhyAdrigSection,
  ServicesSection,
  ProductsSection,
  HowWeWorkSection,
  CaseStudiesSection,
  IndustriesSection,
  TechnologiesSection,
} from "@/components/home/HomeSections";

export default function Home() {
  return (
    <>
      <Hero />

      <HomeFlowEnvironment>
        <FlowSection className="snap-start">
          <WhyAdrigSection />
        </FlowSection>

        <div className="snap-start">
          <StoryBridge story="why-to-services" />
        </div>

        <FlowSection className="snap-start">
          <ServicesSection />
        </FlowSection>

        <div className="snap-start">
          <StoryBridge story="services-to-products" />
        </div>

        <FlowSection className="snap-start">
          <ProductsSection />
        </FlowSection>

        <div className="snap-start">
          <StoryBridge story="products-to-process" />
        </div>

        <FlowSection className="snap-start">
          <HowWeWorkSection />
        </FlowSection>

        <div className="snap-start">
          <StoryBridge story="process-to-cases" />
        </div>

        <FlowSection className="snap-start">
          <CaseStudiesSection />
        </FlowSection>

        {/* Testimonials hidden until real, approved quotes and photos exist (CLAUDE.md §29). */}

        <FlowSection className="snap-start">
          <ClientLogos />
        </FlowSection>

        <FlowSection className="snap-start">
          <IndustriesSection />
        </FlowSection>

        <div className="snap-start">
          <StoryBridge story="industries-to-technologies" />
        </div>

        <FlowSection className="snap-start">
          <TechnologiesSection />
        </FlowSection>

        <div className="snap-start">
          <StoryBridge story="technologies-to-cta" />
        </div>

        <FlowSection className="snap-start">
          <CTASection
            title="Let's build something together."
            description="Have a project in mind? Let's turn it into reality."
          />
        </FlowSection>
      </HomeFlowEnvironment>
    </>
  );
}
