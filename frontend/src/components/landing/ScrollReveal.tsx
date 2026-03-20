"use client";

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

type Variant = "up" | "fade" | "scale" | "slide-left";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger: delay before transition starts (ms) */
  delayMs?: number;
  variant?: Variant;
  /** Intersection threshold 0–1 */
  threshold?: number;
}

const variantClass: Record<Variant, string> = {
  up: "scroll-reveal--up",
  fade: "scroll-reveal--fade",
  scale: "scroll-reveal--scale",
  "slide-left": "scroll-reveal--slide-left",
};

export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  variant = "up",
  threshold = 0.12,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(true);
      return;
    }
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.top < vh * 0.92 && rect.bottom > -40) {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setVisible(true);
      return;
    }

    if (visible) {
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold, visible]);

  const style: CSSProperties = delayMs
    ? { transitionDelay: `${delayMs}ms` }
    : {};

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${variantClass[variant]} ${visible ? "scroll-reveal--visible" : ""} ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  );
}
