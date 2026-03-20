"use client";

import { useEffect, useState } from "react";

/** Decorative geometric + soft symbols — fixed layer, pointer-events none */
export function LandingBackgroundFx() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrollY(window.scrollY));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const parallaxSlow = scrollY * 0.06;
  const parallaxFast = scrollY * 0.12;

  return (
    <div className="landing-bg-fx pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden>
      {/* Slow parallax: mesh + grid */}
      <div
        className="landing-bg-fx__parallax-slow will-change-transform"
        style={{ transform: `translate3d(0, ${parallaxSlow}px, 0)` }}
      >
        <div className="landing-bg-fx__mesh landing-bg-fx__mesh--a" />
        <div className="landing-bg-fx__mesh landing-bg-fx__mesh--b" />
        <div className="landing-bg-fx__mesh landing-bg-fx__mesh--c" />
        <div className="landing-bg-fx__grid" />
        <div className="landing-bg-fx__scan" />
      </div>

      {/* Faster parallax: floating symbols */}
      <div
        className="landing-bg-fx__parallax-fast will-change-transform"
        style={{ transform: `translate3d(0, ${parallaxFast}px, 0)` }}
      >
        <SymbolDiamond className="landing-bg-fx__sym landing-bg-fx__sym--d1" />
        <SymbolDiamond className="landing-bg-fx__sym landing-bg-fx__sym--d2" />
        <SymbolHex className="landing-bg-fx__sym landing-bg-fx__sym--h1" />
        <SymbolHex className="landing-bg-fx__sym landing-bg-fx__sym--h2" />
        <SymbolPlus className="landing-bg-fx__sym landing-bg-fx__sym--p1" />
        <SymbolPlus className="landing-bg-fx__sym landing-bg-fx__sym--p2" />
        <SymbolBracket className="landing-bg-fx__sym landing-bg-fx__sym--b1" />
        <SymbolBracket className="landing-bg-fx__sym landing-bg-fx__sym--b2" />
        <SymbolHeart className="landing-bg-fx__sym landing-bg-fx__sym--heart1" />
        <SymbolHeart className="landing-bg-fx__sym landing-bg-fx__sym--heart2" />
        <SymbolSpark className="landing-bg-fx__sym landing-bg-fx__sym--s1" />
        <SymbolSpark className="landing-bg-fx__sym landing-bg-fx__sym--s2" />
        <SymbolRing className="landing-bg-fx__sym landing-bg-fx__sym--r1" />
        <SymbolRing className="landing-bg-fx__sym landing-bg-fx__sym--r2" />
      </div>

      {/* Radial pulses (no parallax — stays “anchored” to viewport) */}
      <div className="landing-bg-fx__pulse landing-bg-fx__pulse--1" />
      <div className="landing-bg-fx__pulse landing-bg-fx__pulse--2" />
    </div>
  );
}

function SymbolDiamond({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2L22 12L12 22L2 12L12 2Z"
        stroke="currentColor"
        strokeWidth="1.25"
        fill="currentColor"
        fillOpacity="0.12"
      />
    </svg>
  );
}

function SymbolHex({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
        stroke="currentColor"
        strokeWidth="1.15"
        fill="currentColor"
        fillOpacity="0.08"
      />
    </svg>
  );
}

function SymbolPlus({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

function SymbolBracket({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M8 5H5v14h3M16 5h3v14h-3"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="square"
      />
    </svg>
  );
}

function SymbolHeart({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path
        fillOpacity="0.2"
        d="M12 21s-6.715-4.548-9.192-8.192C.5 9.5 2.5 6 6.25 6c1.95 0 3.55 1.05 4.5 2.55C11.7 7.05 13.3 6 15.25 6 19 6 21 9.5 17.692 12.808 15.215 16.452 12 21Z"
      />
    </svg>
  );
}

function SymbolSpark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path
        fillOpacity="0.35"
        d="M12 2l1.2 6.8L20 10l-6.8 1.2L12 18l-1.2-6.8L4 10l6.8-1.2L12 2Z"
      />
    </svg>
  );
}

function SymbolRing({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.35" />
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.2" />
    </svg>
  );
}
