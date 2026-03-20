"use client";

import type { ReactNode } from "react";
import { useId } from "react";

interface TurbulentFrameCardProps {
  badge: string;
  title: string;
  description: string;
  /** Image or media block shown at top */
  visual: ReactNode;
  className?: string;
}

export function TurbulentFrameCard({
  badge,
  title,
  description,
  visual,
  className = "",
}: TurbulentFrameCardProps) {
  const reactId = useId();
  const filterId = `turbulent-displace-${reactId.replace(/:/g, "")}`;

  return (
    <div className={`turbulent-root mx-auto w-full max-w-[380px] ${className}`}>
      <svg className="turbulent-svg-defs" aria-hidden="true" width="0" height="0">
        <defs>
          <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise1" seed="1" />
            <feOffset in="noise1" dx="0" dy="0" result="offsetNoise1" />
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise2" seed="1" />
            <feOffset in="noise2" dx="0" dy="0" result="offsetNoise2" />
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise3" seed="2" />
            <feOffset in="noise3" dx="0" dy="0" result="offsetNoise3" />
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="10" result="noise4" seed="2" />
            <feOffset in="noise4" dx="0" dy="0" result="offsetNoise4" />
            <feComposite in="offsetNoise1" in2="offsetNoise2" result="part1" />
            <feComposite in="offsetNoise3" in2="offsetNoise4" result="part2" />
            <feBlend in="part1" in2="part2" mode="color-dodge" result="combinedNoise" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="combinedNoise"
              scale="30"
              xChannelSelector="R"
              yChannelSelector="B"
            />
          </filter>
        </defs>
      </svg>

      <div className="turbulent-card-container">
        <div className="turbulent-inner-container">
          <div className="turbulent-border-outer">
            <div
              className="turbulent-main-card"
              style={{ filter: `url(#${filterId})` }}
            />
          </div>
          <div className="turbulent-glow-layer-1" />
          <div className="turbulent-glow-layer-2" />
        </div>
        <div className="turbulent-overlay-1" />
        <div className="turbulent-overlay-2" />
        <div className="turbulent-background-glow" />

        <div className="turbulent-content-container">
          <div className="turbulent-content-top">
            <div className="turbulent-visual-slot">{visual}</div>
            <div className="turbulent-scrollbar-glass">{badge}</div>
            <p className="turbulent-card-title">{title}</p>
          </div>
          <hr className="turbulent-divider" />
          <div className="turbulent-content-bottom">
            <p className="turbulent-description">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
