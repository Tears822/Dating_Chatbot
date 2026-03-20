"use client";

import { SocialClock } from "@/components/landing/SocialClock";
import { usePathname } from "next/navigation";

export function FixedSocialClock() {
  const pathname = usePathname();
  if (pathname.startsWith("/chat")) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-[100]"
      aria-hidden="false"
    >
      <SocialClock />
    </div>
  );
}
