"use client";

import type { ReactNode } from "react";

type Variant = "default" | "compact";

interface GlowShowcaseCardProps {
  title: string;
  /** If omitted, `description` is split into lines on periods. */
  lines?: string[];
  description?: string;
  /** Icon / avatar area (e.g. Next/Image in a circle) */
  visual: ReactNode;
  variant?: Variant;
  className?: string;
  /**
   * Stretch to grid row height with a shared min-height (feature columns).
   * Footer (line + dots) pins to the bottom.
   */
  uniformHeight?: boolean;
}

function splitDescription(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function GlowShowcaseCard({
  title,
  lines,
  description,
  visual,
  variant = "default",
  className = "",
  uniformHeight = false,
}: GlowShowcaseCardProps) {
  const bodyLines = lines ?? (description ? splitDescription(description) : []);

  const isCompact = variant === "compact";
  const pad = isCompact ? "p-5" : "p-8";
  const titleCls = isCompact ? "text-xl font-bold" : "text-2xl md:text-3xl font-bold";
  const textCls = isCompact ? "text-xs" : "text-sm";
  const iconPad = isCompact ? "p-4" : "p-6";

  const outerMax = uniformHeight ? "max-w-none" : "max-w-[350px]";
  const outerH = uniformHeight ? "h-full min-h-0" : "";
  const cardH =
    uniformHeight && !isCompact
      ? "flex h-full min-h-[440px] min-w-0 flex-col"
      : "";
  const bodyCol =
    uniformHeight && !isCompact ? "flex min-h-0 flex-1 flex-col items-center text-center" : "flex flex-col items-center text-center";
  const footerPin =
    uniformHeight && !isCompact ? "mt-auto w-full shrink-0 pt-6" : "mt-6";

  return (
    <div
      className={`group mx-auto w-full cursor-pointer transform transition-all duration-500 hover:scale-[1.02] hover:-rotate-1 ${outerMax} ${outerH} ${className}`}
    >
      <div
        className={`relative z-10 overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-[#0f0f0f] via-surface to-[#0a0612] text-white shadow-2xl shadow-primary/5 backdrop-blur-xl transition-all duration-700 hover:border-primary/40 hover:shadow-3xl hover:shadow-primary/15 ${cardH}`}
      >
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/[0.08] to-secondary/[0.06] opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
          <div
            style={{ animationDelay: "0.5s" }}
            className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-gradient-to-tr from-primary/25 via-secondary/15 to-transparent opacity-40 blur-3xl transition-all duration-700 animate-bounce group-hover:scale-110 group-hover:opacity-60"
          />
          <div className="absolute left-10 top-10 h-16 w-16 rounded-full bg-primary/15 blur-xl animate-ping" />
          <div
            style={{ animationDelay: "1s" }}
            className="absolute bottom-16 right-16 h-12 w-12 rounded-full bg-secondary/15 blur-lg animate-ping"
          />
          <div className="absolute inset-0 -skew-x-12 translate-x-full bg-gradient-to-r from-transparent via-primary/10 to-transparent transition-transform duration-1000 group-hover:translate-x-[-200%]" />
        </div>

        <div
          className={`relative z-10 ${pad} ${uniformHeight && !isCompact ? "flex min-h-0 flex-1 flex-col" : ""}`}
        >
          <div className={bodyCol}>
            <div className={`relative shrink-0 ${isCompact ? "mb-4" : "mb-6"}`}>
              <div className="absolute inset-0 animate-ping rounded-full border-2 border-primary/25" />
              <div
                style={{ animationDelay: "0.5s" }}
                className="absolute inset-0 animate-pulse rounded-full border border-secondary/20"
              />
              <div
                className={`rounded-full border border-primary/30 bg-gradient-to-br from-surface/95 to-bg-deep/90 shadow-2xl shadow-primary/20 backdrop-blur-lg transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:shadow-glow-violet ${iconPad}`}
              >
                <div className="transition-transform duration-700 group-hover:rotate-180">{visual}</div>
              </div>
            </div>

            <div className="mb-4 shrink-0 transition-transform duration-300 group-hover:scale-[1.02]">
              <p
                className={`bg-gradient-to-r from-white via-primary/95 to-secondary/90 bg-clip-text text-transparent ${titleCls}`}
              >
                {title}
              </p>
            </div>

            <div
              className={`space-y-1 ${uniformHeight && !isCompact ? "min-h-[4.5rem] flex-1" : ""} ${isCompact ? "max-w-[220px]" : "max-w-sm"} w-full`}
            >
              {bodyLines.map((line, i) => (
                <p
                  key={i}
                  className={`leading-relaxed text-text-secondary transition-colors duration-300 group-hover:text-text-secondary/90 ${textCls} ${i === 0 ? "font-semibold" : "font-normal"}`}
                >
                  {line}
                </p>
              ))}
            </div>

            <div className={footerPin}>
              <div className="h-0.5 w-1/3 rounded-full bg-gradient-to-r from-transparent via-primary to-secondary/80 transition-all duration-500 animate-pulse group-hover:h-1 group-hover:w-1/2 mx-auto" />
              <div className="mt-4 flex justify-center space-x-2 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                <div className="h-2 w-2 animate-bounce rounded-full bg-primary shadow-[0_0_8px_rgba(124,58,237,0.6)]" />
                <div
                  style={{ animationDelay: "0.1s" }}
                  className="h-2 w-2 animate-bounce rounded-full bg-secondary shadow-[0_0_8px_rgba(236,72,153,0.5)]"
                />
                <div
                  style={{ animationDelay: "0.2s" }}
                  className="h-2 w-2 animate-bounce rounded-full bg-primary/80 shadow-[0_0_6px_rgba(124,58,237,0.45)]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute left-0 top-0 h-20 w-20 rounded-br-3xl bg-gradient-to-br from-primary/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute bottom-0 right-0 h-20 w-20 rounded-tl-3xl bg-gradient-to-tl from-secondary/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
    </div>
  );
}
