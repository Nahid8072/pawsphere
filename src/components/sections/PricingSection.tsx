"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { pricingTiers } from "@/lib/data";
import { Check, ArrowRight } from "lucide-react";

export default function PricingSection() {
  const handleScrollToWaitlist = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#waitlist");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="section-padding bg-surface-secondary dark:bg-cream-dark/50 relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-[30%] -right-[10%] w-[35%] h-[35%] rounded-full bg-teal/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Pricing Plans"
          title="Simple, Flexible Plans"
          subtitle="Choose the tier that fits your needs. Prices are placeholder validations for early MVP signups."
        />

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {pricingTiers.map((tier, idx) => {
            const isPopular = tier.highlighted;

            return (
              <ScrollReveal
                key={idx}
                delay={idx * 0.1}
                className={`bg-surface dark:bg-surface-secondary border rounded-3xl p-8 shadow-sm flex flex-col justify-between h-full relative ${
                  isPopular ? "border-coral border-2 scale-102 z-20 shadow-lg shadow-coral/5" : "border-border/10"
                }`}
              >
                {/* Popular Badge */}
                {isPopular && tier.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-3.5 py-1 text-[10px] font-black bg-coral text-white rounded-full uppercase tracking-wider shadow-sm">
                      {tier.badge}
                    </span>
                  </div>
                )}

                {/* Plan Info */}
                <div>
                  <h3 className="font-heading font-black text-lg text-navy dark:text-foreground mb-1 uppercase tracking-wide">
                    {tier.name}
                  </h3>
                  <p className="text-xs text-navy-light mb-6 leading-normal min-h-[36px]">
                    {tier.description}
                  </p>

                  {/* Price */}
                  <div className="flex items-baseline space-x-1 mb-6 border-b border-border/10 pb-6">
                    <span className="text-4xl font-heading font-black text-teal dark:text-teal-light">
                      {tier.price}
                    </span>
                    <span className="text-sm font-semibold text-navy-light">
                      {tier.period}
                    </span>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-4 mb-8">
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start space-x-3 text-xs text-navy dark:text-foreground font-semibold">
                        <Check className="h-4.5 w-4.5 text-teal dark:text-teal-light flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing CTA Button link to waitlist */}
                <a
                  href="#waitlist"
                  onClick={handleScrollToWaitlist}
                  className={`w-full py-3.5 text-center font-bold text-sm rounded-xl transition-all flex items-center justify-center space-x-1 border ${
                    isPopular
                      ? "bg-coral border-coral hover:brightness-110 text-white shadow-md shadow-coral/10"
                      : "bg-surface-secondary dark:bg-cream-dark border-border/10 hover:border-teal/20 text-navy hover:text-teal"
                  }`}
                  id={`pricing-cta-${tier.name.toLowerCase().replace(/\s/g, "-")}`}
                >
                  <span>{tier.cta}</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </a>

              </ScrollReveal>
            );
          })}
        </div>

        {/* Validation Disclaimer Tag */}
        <ScrollReveal delay={0.4} className="mt-8 text-center text-[10px] text-navy-light italic font-medium">
          Note: Early signups via the waitlist will unlock a free trial extension of Premium and Pro tiers upon app launch.
        </ScrollReveal>

      </div>
    </section>
  );
}
