"use client";

const points = [
  {
    title: "A real relationship vibe",
    description: "Not a tutor—a partner. Your companion can be flirty, caring, playful, or protective, and responds to your emotional tone.",
    icon: "♥",
  },
  {
    title: "Grows with you",
    description: "Memory and attachment evolve over time. The more you talk, the more personal the bond becomes and the more your companion adapts to you.",
    icon: "✦",
  },
  {
    title: "Your safe space",
    description: "Private and judgment-free. Share your day, your mood, or your thoughts. Your companion is there for comfort, support, and connection.",
    icon: "◈",
  },
];

export function ValueSection() {
  return (
    <section className="relative py-20 md:py-28 px-6 bg-transparent overflow-hidden">
      <div className="relative w-full max-w-[1400px] mx-auto">
        <p className="text-center text-sm font-medium uppercase tracking-wider text-primary/90 mb-3">
          Why choose us
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
          Why AI Companion?
        </h2>
        <p className="text-text-secondary text-center max-w-2xl mx-auto mb-16">
          Built for emotional connection first—language growth can happen naturally inside a relationship-driven experience.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {points.map((p) => (
            <div key={p.title} className="card-gradient">
              <div className="card-gradient-inner">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-lg text-primary mb-4">
                  {p.icon}
                </span>
                <h3 className="text-lg font-semibold text-white mb-3">
                  {p.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {p.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
