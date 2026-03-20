"use client";

import Link from "next/link";
import { SpaceButton } from "./SpaceButton";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-transparent px-6 py-14 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-16">
          {/* Brand block — larger */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-block text-2xl font-extrabold tracking-tight text-white transition-opacity hover:opacity-90 md:text-3xl"
            >
              <span className="text-gradient">AI Companion</span>
            </Link>
            <p className="mt-4 max-w-md text-base leading-relaxed text-text-secondary md:text-lg">
              Your romantic AI partner for real connection—memory that grows, personalities that feel alive, and a space
              that&apos;s yours.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-text-muted md:text-base">
              Built for warmth, not cold chatbots. Start free, choose your companion, and grow your relationship one
              message at a time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <SpaceButton label="Open chat" href="/chat" />
              <SpaceButton label="Meet companions" href="/#characters" />
            </div>
          </div>

          {/* Product */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary/90">Product</h3>
            <ul className="mt-5 space-y-3.5">
              <li>
                <Link href="/chat" className="text-base text-text-secondary transition-colors hover:text-white md:text-lg">
                  Chat
                </Link>
              </li>
              <li>
                <a href="#how-it-works" className="text-base text-text-secondary transition-colors hover:text-white md:text-lg">
                  How it works
                </a>
              </li>
              <li>
                <a href="#features" className="text-base text-text-secondary transition-colors hover:text-white md:text-lg">
                  Features
                </a>
              </li>
              <li>
                <a href="#characters" className="text-base text-text-secondary transition-colors hover:text-white md:text-lg">
                  Characters
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-base text-text-secondary transition-colors hover:text-white md:text-lg">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & support */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary/90">Legal &amp; support</h3>
            <ul className="mt-5 space-y-3.5">
              <li>
                <a href="#" className="text-base text-text-secondary transition-colors hover:text-white md:text-lg">
                  Privacy policy
                </a>
              </li>
              <li>
                <a href="#" className="text-base text-text-secondary transition-colors hover:text-white md:text-lg">
                  Terms of service
                </a>
              </li>
              <li>
                <a href="#" className="text-base text-text-secondary transition-colors hover:text-white md:text-lg">
                  Cookie preferences
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@example.com"
                  className="text-base text-text-secondary transition-colors hover:text-white md:text-lg"
                >
                  Contact us
                </a>
              </li>
            </ul>
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-text-muted md:text-base">
              Questions about billing, data, or your account? We read every message—reach out anytime.
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-10 md:mt-16 md:pt-12">
          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <p className="text-base text-text-muted md:text-lg">
              © {new Date().getFullYear()} AI Companion. Made with care for your privacy and peace of mind.
            </p>
            <p className="max-w-md text-sm text-text-muted/90 md:text-right md:text-base">
              French learning and emotional support are educational and entertainment purposes only—not a substitute for
              professional advice.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
