"use client";

import Image from "next/image";
import { TurbulentFrameCard } from "./TurbulentFrameCard";

const steps = [
  {
    number: "1",
    title: "Choose your companion",
    description: "Pick the vibe that fits you—personality, energy, and style—so each conversation feels natural.",
    image: "/landing/female.png",
  },
  {
    number: "2",
    title: "Build your connection",
    description: "Talk about your day, emotions, and life moments. Your companion remembers what matters and responds more personally over time.",
    image: "/landing/restaurant.png",
  },
  {
    number: "3",
    title: "Deepen the relationship",
    description: "Unlock richer interactions through consistency—inside jokes, shared context, and a stronger emotional bond.",
    image: "/landing/garden.png",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 md:py-28 px-6 bg-transparent scroll-mt-40">
      <div className="w-full max-w-[1400px] mx-auto">
        <p className="text-center text-sm font-medium uppercase tracking-wider text-primary/90 mb-3">
          Relationship flow
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
          How it works
        </h2>
        <p className="text-text-secondary text-center max-w-xl mx-auto mb-16">
          Three simple steps to move from first chat to a meaningful AI companion bond.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {steps.map((step) => (
            <TurbulentFrameCard
              key={step.number}
              badge={`Step ${step.number}`}
              title={step.title}
              description={step.description}
              visual={
                <div className="relative aspect-[4/3] w-full max-w-[220px] overflow-hidden rounded-xl bg-surface-light ring-1 ring-white/10">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover"
                    sizes="220px"
                  />
                </div>
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
