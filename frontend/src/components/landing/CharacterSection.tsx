"use client";

import { CHARACTERS } from "@/lib/characters";
import { CompanionCarousel3D } from "./CompanionCarousel3D";

export function CharacterSection() {
  const girls = CHARACTERS.filter((c) => c.gender === "female");
  const boys = CHARACTERS.filter((c) => c.gender === "male");

  return (
    <section id="characters" className="py-20 md:py-28 px-6 bg-transparent scroll-mt-40">
      <div className="mx-auto w-full max-w-[1400px]">
        <p className="mb-3 text-center text-sm font-medium uppercase tracking-wider text-primary/90">
          Meet them
        </p>
        <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
          Meet your companions
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-text-secondary">
          Choose a character and start chatting. Each has a unique personality—pick the one that fits you.{" "}
          <span className="text-white/50">Hover to pause the carousel.</span>
        </p>

        <div className="mb-16 flex flex-col gap-16 lg:flex-row lg:items-start lg:justify-center lg:gap-x-16 lg:gap-y-12">
          <div className="w-full min-w-0 flex-1 lg:max-w-[720px]">
            <CompanionCarousel3D characters={girls} label="Female companions" reverse />
          </div>
          <div className="w-full min-w-0 flex-1 lg:max-w-[720px]">
            <CompanionCarousel3D characters={boys} label="Male companions" />
          </div>
        </div>
      </div>
    </section>
  );
}
