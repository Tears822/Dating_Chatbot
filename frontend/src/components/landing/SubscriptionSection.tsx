"use client";

import Link from "next/link";

const sparkleIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" aria-hidden>
    <path
      fill="currentColor"
      d="M10.277 16.515c.005-.11.187-.154.24-.058c.254.45.686 1.111 1.177 1.412c.49.3 1.275.386 1.791.408c.11.005.154.186.058.24c-.45.254-1.111.686-1.412 1.176s-.386 1.276-.408 1.792c-.005.11-.187.153-.24.057c-.254-.45-.686-1.11-1.176-1.411s-1.276-.386-1.792-.408c-.11-.005-.153-.187-.057-.24c.45-.254 1.11-.686 1.411-1.177c.301-.49.386-1.276.408-1.791m8.215-1c-.008-.11-.2-.156-.257-.062c-.172.283-.421.623-.697.793s-.693.236-1.023.262c-.11.008-.155.2-.062.257c.283.172.624.42.793.697s.237.693.262 1.023c.009.11.2.155.258.061c.172-.282.42-.623.697-.792s.692-.237 1.022-.262c.11-.009.156-.2.062-.258c-.283-.172-.624-.42-.793-.697s-.236-.692-.262-1.022M14.704 4.002l-.242-.306c-.937-1.183-1.405-1.775-1.95-1.688c-.545.088-.806.796-1.327 2.213l-.134.366c-.149.403-.223.604-.364.752c-.143.148-.336.225-.724.38l-.353.141l-.248.1c-1.2.48-1.804.753-1.881 1.283c-.082.565.49 1.049 1.634 2.016l.296.25c.325.275.488.413.58.6c.094.187.107.403.134.835l.024.393c.093 1.52.14 2.28.634 2.542s1.108-.147 2.336-.966l.318-.212c.35-.233.524-.35.723-.381c.2-.032.402.024.806.136l.368.102c1.422.394 2.133.591 2.52.188c.388-.403.196-1.14-.19-2.613l-.099-.381c-.11-.419-.164-.628-.134-.835s.142-.389.365-.752l.203-.33c.786-1.276 1.179-1.914.924-2.426c-.254-.51-.987-.557-2.454-.648l-.379-.024c-.417-.026-.625-.039-.806-.135c-.18-.096-.314-.264-.58-.6m-5.869 9.324C6.698 14.37 4.919 16.024 4.248 18c-.752-4.707.292-7.747 1.965-9.637c.144.295.332.539.5.73c.35.396.852.82 1.362 1.251l.367.31l.17.145c.005.064.01.14.015.237l.03.485c.04.655.08 1.294.178 1.805"
    />
  </svg>
);

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" height={14} width={14} xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <g
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
        stroke="currentColor"
        fill="none"
      >
        <rect rx={4} y={3} x={3} height={18} width={18} />
        <path d="m9 12l2.25 2L15 10" />
      </g>
    </svg>
  );
}

interface Plan {
  ribbon: string;
  showSparkle?: boolean;
  name: string;
  price: string;
  period: string;
  description: string;
  cta: string;
  href: string;
  features: string[];
  /** Slightly muted gradient for non-highlight tiers */
  variant?: "default" | "popular" | "plus";
}

const plans: Plan[] = [
  {
    ribbon: "STARTER",
    name: "Free",
    price: "$0",
    period: "/ month",
    description: "Try your companion—perfect to feel the vibe and start chatting.",
    cta: "Start free",
    href: "/chat",
    features: ["1 companion", "Daily message limit", "Text chat", "French practice basics"],
    variant: "default",
  },
  {
    ribbon: "MOST POPULAR",
    showSparkle: true,
    name: "Companion Pro",
    price: "$9.99",
    period: "/ month",
    description: "Deeper connection—more memory, personality, and room to grow together.",
    cta: "Go Pro",
    href: "/chat",
    features: [
      "Everything in Free",
      "Higher message limits",
      "Stronger memory & personality",
      "All companions unlocked",
      "Priority when voice launches",
    ],
    variant: "popular",
  },
  {
    ribbon: "COMPANION+",
    name: "Plus",
    price: "$19.99",
    period: "/ month",
    description: "For power users who want the fullest experience and early access.",
    cta: "Get Plus",
    href: "/chat",
    features: [
      "Everything in Pro",
      "Early access to new features",
      "Extended context & memory",
      "Support the project directly",
    ],
    variant: "plus",
  },
];

function SubPricingCard(plan: Plan) {
  const wrapClass =
    plan.variant === "popular"
      ? "sub-card-container sub-card-container--popular"
      : plan.variant === "plus"
        ? "sub-card-container sub-card-container--plus"
        : "sub-card-container sub-card-container--default";

  return (
    <div className={`${wrapClass} mx-auto w-full max-w-[280px]`}>
      <div className="sub-card-title-row">
        <p>{plan.ribbon}</p>
        {plan.showSparkle ? sparkleIcon : <span className="sub-card-title-icon" aria-hidden />}
      </div>
      <div className="sub-card-content">
        <p className="sub-card-plan-name">{plan.name}</p>
        <p className="sub-card-price">
          <span>{plan.price}</span>
          <span>{plan.period}</span>
        </p>
        <p className="sub-card-desc">{plan.description}</p>
        <Link href={plan.href} className="sub-card-btn">
          {plan.cta}
        </Link>
        <div className="sub-card-separate">
          <div className="sub-card-separate-line" />
          <p>FEATURES</p>
          <div className="sub-card-separate-line" />
        </div>
        <div className="sub-card-features">
          {plan.features.map((f) => (
            <div key={f} className="sub-card-feature-row">
              <CheckIcon />
              <p>{f}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SubscriptionSection() {
  return (
    <section id="pricing" className="scroll-mt-40 bg-transparent px-6 py-20 md:py-28">
      <div className="mx-auto w-full max-w-[1400px]">
        <p className="mb-3 text-center text-sm font-medium uppercase tracking-wider text-primary/90">
          Simple pricing
        </p>
        <h2 className="mb-4 text-center text-3xl font-bold text-white md:text-4xl">
          Choose your plan
        </h2>
        <p className="mx-auto mb-14 max-w-xl text-center text-text-secondary">
          Start free, upgrade when you want more depth, memory, and features. Cancel anytime.
        </p>
        <div className="flex flex-wrap items-stretch justify-center gap-8 md:gap-10">
          {plans.map((p) => (
            <SubPricingCard key={p.name} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
