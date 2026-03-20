"use client";

import Image from "next/image";
import { GlowShowcaseCard } from "./GlowShowcaseCard";

const features = [
  {
    title: "Emotional connection",
    description: "A real personality—caring, playful, a bit jealous—that adapts to you.",
    image: "/landing/male.png",
  },
  {
    title: "Voice (coming soon)",
    description: "Hear your companion and talk back. More intimate, more natural.",
    image: "/landing/call.png",
  },
  {
    title: "Memory that grows",
    description: "Your companion remembers you and gets more personal over time.",
    image: "/landing/hard.png",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 md:py-28 px-6 bg-transparent scroll-mt-40">
      <div className="w-full max-w-[1400px] mx-auto">
        <p className="text-center text-sm font-medium uppercase tracking-wider text-primary/90 mb-3">
          Companion experience
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
          More than an AI chatbot
        </h2>
        <p className="text-text-secondary text-center max-w-xl mx-auto mb-16">
          Designed for attachment, personality, and emotional presence—with language practice as an optional bonus.
        </p>

        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="flex min-h-0">
              <GlowShowcaseCard
                className="flex-1"
                uniformHeight
                title={f.title}
                description={f.description}
                visual={
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-surface-light ring-2 ring-primary/25">
                    <Image
                      src={f.image}
                      alt={f.title}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
