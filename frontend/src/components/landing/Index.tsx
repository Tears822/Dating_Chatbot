"use client";

import { HeroSection } from "./HeroSection";
import { ValueSection } from "./ValueSection";
import { HowItWorks } from "./HowItWorks";
import { Features } from "./Features";
import { CharacterSection } from "./CharacterSection";
import { ReviewSection } from "./ReviewSection";
import { SocialProof } from "./SocialProof";
import { FinalCTA } from "./FinalCTA";
import { SubscriptionSection } from "./SubscriptionSection";
import { Footer } from "./Footer";
import { LandingBackgroundFx } from "./LandingBackgroundFx";
import { ScrollReveal } from "./ScrollReveal";

export function LandingIndex() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-landing">
      <LandingBackgroundFx />
      <div className="relative z-[2]">
        <ScrollReveal variant="up" threshold={0.08}>
          <HeroSection />
        </ScrollReveal>
        <ScrollReveal variant="slide-left" delayMs={40}>
          <ValueSection />
        </ScrollReveal>
        <ScrollReveal variant="up" delayMs={60}>
          <HowItWorks />
        </ScrollReveal>
        <ScrollReveal variant="scale" delayMs={40}>
          <Features />
        </ScrollReveal>
        <ScrollReveal variant="up" delayMs={50}>
          <CharacterSection />
        </ScrollReveal>
        <ScrollReveal variant="fade" delayMs={40}>
          <ReviewSection />
        </ScrollReveal>
        <ScrollReveal variant="slide-left" delayMs={40}>
          <SocialProof />
        </ScrollReveal>
        <ScrollReveal variant="up" delayMs={50}>
          <SubscriptionSection />
        </ScrollReveal>
        <ScrollReveal variant="scale" delayMs={30}>
          <FinalCTA />
        </ScrollReveal>
        <ScrollReveal variant="fade" threshold={0.05}>
          <Footer />
        </ScrollReveal>
      </div>
    </div>
  );
}
