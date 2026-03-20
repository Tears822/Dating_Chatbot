"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

function IconHome({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
      <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
    </svg>
  );
}

function IconSteps({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19.5 21a3 3 0 0 0 3-3v-4.5a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3V18a3 3 0 0 0 3 3h15ZM1.5 10.146V6a3 3 0 0 1 3-3h5.379a2.25 2.25 0 0 1 1.59.659l2.122 2.121c.14.141.331.22.53.22H19.5a3 3 0 0 1 3 3v1.146A4.483 4.483 0 0 0 19.5 9h-15a4.483 4.483 0 0 0-3 1.146Z" />
    </svg>
  );
}

function IconCalendar({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path
        fillRule="evenodd"
        d="M6.75 2.25A.75.75 0 0 1 7.5 3v1.5h9V3A.75.75 0 0 1 18 3v1.5h.75a3 3 0 0 1 3 3v11.25a3 3 0 0 1-3 3H5.25a3 3 0 0 1-3-3V7.5a3 3 0 0 1 3-3H6V3a.75.75 0 0 1 .75-.75Zm13.5 9a1.5 1.5 0 0 0-1.5-1.5H5.25a1.5 1.5 0 0 0-1.5 1.5v7.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5v-7.5Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function IconUsers({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M4.5 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM14.25 8.625a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0ZM1.5 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM17.25 19.128l-.001.144a2.25 2.25 0 0 1 .233.721 6.532 6.532 0 0 0 4.97-3.113.75.75 0 0 0 .527-.71 8.25 8.25 0 0 0-16.06 0 .75.75 0 0 0 .527.71 6.532 6.532 0 0 0 4.97 3.113 2.25 2.25 0 0 1 .233-.721V18a11.943 11.943 0 0 1-.5-3.75V9.749c0-1.106.496-2.097 1.276-2.765a15.03 15.03 0 0 1 4.726-2.573c.218-.076.53-.282.693-.422a6.515 6.515 0 0 1 4.118-1.42c1.85 0 3.62.671 4.118 1.42.163.14.475.346.693.422a15.03 15.03 0 0 1 4.726 2.573c.78.668 1.276 1.659 1.276 2.765v.195a12.082 12.082 0 0 1-.5 3.75Z" />
    </svg>
  );
}

function IconChat({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path
        fillRule="evenodd"
        d="M4.848 2.771A49.144 49.144 0 0 1 12 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.678-3.348 3.97a48.901 48.901 0 0 1-3.476.365.39.39 0 0 0-.297.17l-2.755 4.133a.75.75 0 0 1-1.154.114l-2.064-2.06a.39.39 0 0 0-.266-.112 47.19 47.19 0 0 1-3.028-.256c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  useEffect(() => {
    setHash(typeof window !== "undefined" ? window.location.hash : "");
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [pathname]);

  const onHome = pathname === "/" && hash === "";
  const onHow = pathname === "/" && hash === "#how-it-works";
  const onFeatures = pathname === "/" && hash === "#features";
  const onCharacters = pathname === "/" && hash === "#characters";
  const onChat = pathname.startsWith("/chat");

  return (
    <div className="sticky top-0 z-50 w-full bg-transparent px-2.5 pt-4 md:pt-6 pb-2">
      <div className="mx-auto flex w-full max-w-[min(720px,calc(100vw-20px))] flex-col items-center gap-3">
        <Link
          href="/"
          className="text-sm font-bold text-gradient sm:text-base tracking-tight hover:opacity-90 transition-opacity"
        >
          AI Companion
        </Link>

        <div className="nav-pill-wrap">
          <nav className="nav-pill-menu" aria-label="Main navigation">
            <Link href="/" className={`nav-pill-item ${onHome ? "active" : ""}`}>
              <IconHome />
              <span>Home</span>
            </Link>
            <a href="/#how-it-works" className={`nav-pill-item ${onHow ? "active" : ""}`}>
              <IconSteps />
              <span>How it works</span>
            </a>
            <a href="/#features" className={`nav-pill-item ${onFeatures ? "active" : ""}`}>
              <IconCalendar />
              <span>Features</span>
            </a>
            <a href="/#characters" className={`nav-pill-item ${onCharacters ? "active" : ""}`}>
              <IconUsers />
              <span>Characters</span>
            </a>
            <Link href="/chat" className={`nav-pill-item ${onChat ? "active" : ""}`}>
              <IconChat />
              <span>Chat</span>
            </Link>
          </nav>
        </div>
      </div>
    </div>
  );
}
