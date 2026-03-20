"use client";

import type { ReactNode } from "react";

interface CyberCardProps {
  title: string;
  subtitle?: string;
  image?: ReactNode;
  prompt?: string;
  className?: string;
  children?: ReactNode;
}

export function CyberCard({ title, subtitle, image, prompt = "HOVER ME", className = "" }: CyberCardProps) {
  return (
    <div className={`cyber-card-container ${className}`}>
      <div className="cyber-card-canvas">
        <div className="cyber-card-tracker tr-1" />
        <div className="cyber-card-tracker tr-2" />
        <div className="cyber-card-tracker tr-3" />
        <div className="cyber-card-tracker tr-4" />
        <div className="cyber-card-tracker tr-5" />
        <div className="cyber-card-tracker tr-6" />
        <div className="cyber-card-tracker tr-7" />
        <div className="cyber-card-tracker tr-8" />
        <div className="cyber-card-tracker tr-9" />
        <div className="cyber-card-inner">
          <div className="cyber-card-content">
            <div className="cyber-card-glare" />
            <div className="cyber-card-lines">
              <span /><span /><span />
            </div>
            <p className="cyber-card-prompt">{prompt}</p>
            {image && <div className="mb-3 flex shrink-0 justify-center">{image}</div>}
            <div className="cyber-card-title">{title}</div>
            <div className="cyber-card-glow-1" />
            <div className="cyber-card-glow-2" />
            <div className="cyber-card-glow-3" />
            {subtitle && <div className="cyber-card-subtitle">{subtitle}</div>}
            <div className="cyber-card-particles">
              <span /><span /><span /><span /><span /><span />
            </div>
            <div className="cyber-card-corners">
              <span /><span /><span /><span />
            </div>
            <div className="cyber-card-scanline" />
          </div>
        </div>
      </div>
    </div>
  );
}
