"use client";

import Image from "next/image";
import { Navbar } from "./Navbar";
import { SpaceButton } from "./SpaceButton";

const heroFeatures = [
  "Emotional connection first",
  "Remembers who you are",
  "Grows with your relationship",
];

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col bg-transparent">
      {/* Full-bleed hero backdrop — covers navbar + content (no band above fold) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/landing/Hero.png"
          alt=""
          fill
          className="object-cover opacity-40"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0612]/90 via-[#0a0612]/50 to-transparent" />
      </div>

      {/* Nav sits on the same layer as the hero visual */}
      <div className="relative z-50 shrink-0">
        <Navbar />
      </div>

      {/* Girl model - left */}
      <div className="absolute left-0 top-0 bottom-0 z-[1] flex w-[26%] min-w-[120px] max-w-[300px] items-end justify-center pl-3 md:pl-6 lg:pl-10">
        <div className="relative w-full aspect-[3/5] max-h-[82vh]">
          <Image
            src="/landing/female.png"
            alt="Female AI companion"
            fill
            className="object-contain object-bottom drop-shadow-2xl"
            priority
            sizes="(max-width: 768px) 120px, 280px"
          />
        </div>
      </div>

      {/* Boy model - right */}
      <div className="absolute right-0 top-0 bottom-0 z-[1] flex w-[26%] min-w-[120px] max-w-[300px] items-end justify-center pr-3 md:pr-6 lg:pr-10">
        <div className="relative w-full aspect-[3/5] max-h-[82vh]">
          <Image
            src="/landing/male.png"
            alt="Male AI companion"
            fill
            className="object-contain object-bottom drop-shadow-2xl"
            priority
            sizes="(max-width: 768px) 120px, 280px"
          />
        </div>
      </div>

      {/* Hero decorative floating accents */}
      <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden>
        <span className="hero-fx hero-fx-star hero-fx-1">✦</span>
        <span className="hero-fx hero-fx-heart hero-fx-2">♥</span>
        <span className="hero-fx hero-fx-star hero-fx-3">✧</span>
        <span className="hero-fx hero-fx-heart hero-fx-4">❤</span>
        <span className="hero-fx hero-fx-star hero-fx-5">✦</span>
        <span className="hero-fx hero-fx-star hero-fx-6">✧</span>
        <span className="hero-fx hero-fx-heart hero-fx-7">♥</span>
        <span className="hero-fx hero-fx-star hero-fx-8">✦</span>
      </div>

      {/* Center content — fills space below nav */}
      <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-[1400px] flex-1 flex-col items-center justify-center px-6 py-12 text-center md:py-16">
        <span className="mb-6 inline-block rounded-full border border-primary/30 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm md:text-sm">
          Your AI companion for real connection
        </span>
        <h1 className="text-4xl font-extrabold leading-tight text-white drop-shadow-lg md:text-5xl lg:text-[56px]">
          Your AI Companion.
          <br />
          <span className="text-gradient">Build a real connection.</span>
        </h1>
        <p className="mt-5 max-w-xl text-base text-white/80 md:text-lg lg:text-xl">
          A romantic AI partner focused on conversation, personality, memory, and emotional presence—designed to feel close, personal, and alive.
        </p>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-white/90 md:gap-8 md:text-base">
          {heroFeatures.map((label) => (
            <li key={label} className="flex items-center gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
              {label}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <SpaceButton label="Choose companion" href="/#characters" />
          <SpaceButton label="How it works" href="#how-it-works" nativeAnchor />
        </div>
      </div>
    </section>
  );
}
