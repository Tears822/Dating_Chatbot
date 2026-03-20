"use client";

import Link from "next/link";

interface SpaceButtonProps {
  label: string;
  href: string;
  nativeAnchor?: boolean;
  className?: string;
}

export function SpaceButton({ label, href, nativeAnchor = false, className = "" }: SpaceButtonProps) {
  return (
    <div className={`space-btn-wrap ${className}`}>
      {nativeAnchor ? (
        <a href={href} className="space-btn-plain">
          <span>{label}</span>
        </a>
      ) : (
        <Link href={href} className="space-btn-plain">
          <span>{label}</span>
        </Link>
      )}
    </div>
  );
}

