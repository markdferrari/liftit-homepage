"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { appUrl as APP_URL } from "./site";
interface PricingTier {
  name: string;
  price: string;
  annualPrice?: string;
  annualPeriod?: string;
  period: string;
  badge?: string;
  description: string;
  features: string[];
  cta: string;
  ctaHref: string;
  highlighted?: boolean;
  disabled?: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    name: "Free",
    price: "£0",
    period: "forever",
    description:
      "Real-time progress tracking with Beat Your Best — see your last session as you lift, free forever.",
    features: [
      "Unlimited workout logging",
      "Workout history & stats",
      "Basic analytics",
      "Weekly volume targets",
      "Form guides for 1000+ exercises",
      "Community workout plans",
      "Plate calculator & rest timer",
      "1 rep max calculator",
      "Ad-free, forever",
    ],
    cta: "Get Started",
    ctaHref: APP_URL,
  },
  {
    name: "Premium",
    price: "£2.99",
    annualPrice: "£29.99",
    annualPeriod: "/year",
    period: "/month",
    badge: "Popular",
    description:
      "Science-backed programming to break through plateaus and train with purpose.",
    features: [
      "Everything in Free",
      "Private workout plan sharing",
      "Advanced analytics",
      "Science-backed workout recommendations",
      "4-week free trial included",
      "Recovery meal suggestions",
      "Garmin/Fitbit integration",
    ],
    cta: "Start 28-day Elite trial",
    ctaHref: APP_URL,
    highlighted: true,
  },
  {
    name: "Elite",
    price: "£8.99",
    annualPrice: "£79.99",
    annualPeriod: "/year",
    period: "/month",
    badge: "Personalised programming",
    description:
      "A fully custom program built from peer-reviewed sports science — designed around your body, your goals, and your life.",
    features: [
      "Everything in Premium",
      "Custom long-term programs backed by peer-reviewed research",
      "Auto session generation based on your recovery & schedule",
      "Weekly target optimisation",
      "Recovery meal suggestions",
      "Unlimited private plan sharing",
    ],
    cta: "Start 28-day Elite trial",
    ctaHref: APP_URL,
    disabled: false,
  },
];

function PricingCard({ tier, annual }: { tier: PricingTier; annual: boolean }) {
  return (
    <div
      className={`relative rounded-2xl border p-8 flex flex-col transition-all h-full ${
        tier.highlighted
          ? "border-primary bg-card scale-[1.02] shadow-[0_0_40px_oklch(0.65_0.24_25/0.15)]"
          : "border-border bg-card/60"
      }`}
    >
      {/* Badge */}
      {tier.badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-4 py-1 text-xs font-semibold whitespace-nowrap ${
              tier.badge === "AI-Powered"
                ? "bg-secondary text-primary"
                : "bg-primary text-primary-foreground"
            }`}
          >
            {tier.badge === "AI-Powered" && <Sparkles className="w-3 h-3" />}
            {tier.badge}
          </span>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold tracking-tight">
            {annual && tier.annualPrice ? tier.annualPrice : tier.price}
          </span>
          <span className="text-muted-foreground text-sm">
            {annual && tier.annualPeriod ? tier.annualPeriod : tier.period}
          </span>
        </div>
        <p className="text-muted-foreground text-sm mt-2">{tier.description}</p>
      </div>

      {/* Features */}
      <ul className="flex-1 space-y-3 mb-8">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm">
            <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <span className="text-foreground/80">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href={tier.disabled ? undefined : tier.ctaHref}
        className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold transition-all ${
          tier.highlighted
            ? "bg-primary text-primary-foreground hover:brightness-110 hover:scale-[1.02] active:scale-100"
            : tier.disabled
              ? "bg-secondary text-muted-foreground cursor-not-allowed"
              : "bg-secondary text-foreground hover:bg-secondary/80 hover:scale-[1.02] active:scale-100"
        }`}
        {...(tier.disabled
          ? { "aria-disabled": true }
          : { target: "_blank", rel: "noopener noreferrer" })}
      >
        {tier.cta}
        {!tier.disabled && <ArrowRight className="w-4 h-4" />}
      </a>
    </div>
  );
}

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "center",
    containScroll: "trimSnaps",
    startIndex: 1,
  });
  const [selectedIndex, setSelectedIndex] = useState(1);

  // Subscribe to select events
  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section id="pricing" className="relative py-16 sm:py-24">
      <Image
        src="/images/hero-gym.webp"
        alt=""
        fill
        className="object-cover opacity-[0.05]"
      />
      <div className="absolute inset-0 bg-background/85" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Simple, honest <span className="text-primary">pricing</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Log workouts free forever or try Elite for 28 days.
          </p>

          {/* Billing toggle */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <span
              className={`text-sm font-medium transition-colors ${
                !annual ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-label="Annual billing"
              aria-checked={annual}
              onClick={() => setAnnual(!annual)}
              className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                annual ? "bg-primary" : "bg-secondary"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5.5 w-5.5 rounded-full bg-white shadow-lg ring-0 transition-transform ${
                  annual ? "translate-x-5" : "translate-x-0.5"
                } mt-[1px]`}
              />
            </button>
            <span
              className={`text-sm font-medium transition-colors ${
                annual ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              Annual
            </span>
            {annual && (
              <span className="text-xs font-semibold text-primary bg-primary/10 rounded-full px-2.5 py-0.5">
                Save up to 26%
              </span>
            )}
          </div>
        </div>

        {/* Mobile carousel */}
        <div className="lg:hidden">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4 pt-4">
              {pricingTiers.map((tier) => (
                <div key={tier.name} className="flex-[0_0_85%] min-w-0">
                  <PricingCard tier={tier} annual={annual} />
                </div>
              ))}
            </div>
          </div>
          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {pricingTiers.map((tier, index) => (
              <button
                key={tier.name}
                type="button"
                aria-label={`Go to ${tier.name} plan`}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === selectedIndex
                    ? "bg-primary w-6"
                    : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop grid */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {pricingTiers.map((tier) => (
            <PricingCard key={tier.name} tier={tier} annual={annual} />
          ))}
        </div>
      </div>
    </section>
  );
}
