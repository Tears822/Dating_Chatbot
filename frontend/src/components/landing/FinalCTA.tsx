"use client";

import Link from "next/link";

export function FinalCTA() {
  return (
    <section className="py-20 md:py-28 px-6 bg-transparent">
      <div className="w-full max-w-4xl mx-auto card-gradient">
        <div className="card-gradient-inner items-center text-center px-8 py-12 md:py-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to build a real AI connection?
          </h2>
          <p className="text-text-secondary mb-8">
            Start chatting now and let your companion grow with you over time—through memory, personality, and emotional presence.
          </p>
          <Link
            href="/#characters"
            className="btn-jelly"
          >
            Choose your companion
          </Link>
        </div>
      </div>
    </section>
  );
}
