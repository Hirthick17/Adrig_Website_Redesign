"use client";

import React from "react";
import type { ServiceConfig } from "@/content/services";
import { HomeFlowEnvironment } from "@/components/home/HomeFlowEnvironment";
import { FlowSection } from "@/components/home/FlowSection";
import CTASection from "@/components/ui/CTASection";
import { ServiceHero } from "./sections/ServiceHero";
import { ProblemStory } from "./sections/ProblemStory";
import { CapabilityStage } from "./sections/CapabilityStage";
import { ArchitectureReveal } from "./sections/ArchitectureReveal";
import { UseCaseGrid } from "./sections/UseCaseGrid";
import { ProofSection } from "./sections/ProofSection";

/**
 * Service pages share the homepage's environment: one continuous background
 * (HomeFlowEnvironment), the same section reveal (FlowSection) and the same
 * closing CTA, so moving from home to a service never feels like a new site.
 */
export function ServicePage({ service }: { service: ServiceConfig }) {
  const serviceName = service.hero.eyebrow || "this system";

  return (
    <HomeFlowEnvironment>
      <ServiceHero
        serviceKey={service.key}
        content={service.hero}
        heroImages={service.heroImages}
      />

      {/* The problem story pins while scrolling, so it is not wrapped in a reveal. */}
      <ProblemStory
        title={service.problem.title}
        description={service.problem.description}
        steps={service.problem.steps}
        serviceKey={service.key}
        problemImages={service.problemImages}
      />

      <FlowSection>
        <CapabilityStage capabilities={service.capabilities} serviceKey={service.key} />
      </FlowSection>

      <FlowSection>
        <ArchitectureReveal serviceKey={service.key} />
      </FlowSection>

      <FlowSection>
        <UseCaseGrid items={service.useCases} serviceKey={service.key} />
      </FlowSection>

      {service.proof && (
        <FlowSection>
          <ProofSection proof={service.proof} />
        </FlowSection>
      )}

      <FlowSection>
        <CTASection
          title="Tell us what's slowing your team down."
          description={`We'll map the problem with you and show what a ${serviceName} system would change.`}
        />
      </FlowSection>
    </HomeFlowEnvironment>
  );
}

export default ServicePage;
