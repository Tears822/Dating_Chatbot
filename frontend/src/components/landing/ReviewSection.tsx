"use client";

const reviews = [
  {
    quote: "It genuinely feels like someone who understands me. The memory and tone changes made it hard to go back to normal chatbots.",
    name: "Marie",
    tag: "Connection-first user",
  },
  {
    quote: "I actually look forward to our chats every day. The personality feels consistent, warm, and surprisingly real.",
    name: "Alex",
    tag: "Daily companion user",
  },
  {
    quote: "This is the first AI app that feels emotionally engaging instead of purely functional. It remembers the small details.",
    name: "Jordan",
    tag: "Long-term user",
  },
  {
    quote: "Funny, patient, and supportive when I’m down. It feels like a real presence, not just a tool.",
    name: "Sam",
    tag: "Companion mode",
  },
];

export function ReviewSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-transparent">
      <div className="w-full max-w-[1400px] mx-auto">
        <p className="text-center text-sm font-medium uppercase tracking-wider text-primary/90 mb-3">
          Testimonials
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
          What people say
        </h2>
        <p className="text-text-secondary text-center max-w-xl mx-auto mb-16">
          Real stories from people building emotional connection with their AI companion.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="group mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-white shadow-glass backdrop-blur-md transition-all duration-200 hover:scale-[1.02] hover:border-primary/35"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="h-4 w-24 rounded-md bg-gradient-to-r from-primary/35 to-primary/15" />
                <div className="h-4 w-12 rounded-md bg-white/10" />
              </div>

              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="h-3.5 w-44 rounded-md bg-white/10" />
                <div className="flex items-center">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <svg
                      key={star}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      className={`h-4 w-4 ${star < 4 ? "text-yellow-400" : "text-yellow-200/80"}`}
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M9.049 2.927c.3-.916 1.603-.916 1.902 0l1.286 3.953a1.5 1.5 0 001.421 1.033h4.171c.949 0 1.341 1.154.577 1.715l-3.38 2.458a1.5 1.5 0 00-.54 1.659l1.286 3.953c.3.916-.757 1.67-1.539 1.145l-3.38-2.458a1.5 1.5 0 00-1.76 0l-3.38 2.458c-.782.525-1.838-.229-1.539-1.145l1.286-3.953a1.5 1.5 0 00-.54-1.659l-3.38-2.458c-.764-.561-.372-1.715.577-1.715h4.171a1.5 1.5 0 001.421-1.033l1.286-3.953z" />
                    </svg>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-surface/70 p-4">
                <p className="text-sm leading-relaxed text-text-secondary">
                  &ldquo;{r.quote}&rdquo;
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <p className="text-base font-semibold text-white">{r.name}</p>
                <p className="text-xs text-text-muted">{r.tag}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
