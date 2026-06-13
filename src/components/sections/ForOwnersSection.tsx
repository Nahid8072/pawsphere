"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { petOwnerBenefits } from "@/lib/data";
import { Check, ArrowRight } from "lucide-react";

export default function ForOwnersSection() {
  const handleScrollToWaitlist = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#waitlist");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="for-owners" className="section-padding bg-surface-secondary dark:bg-cream-dark/50 relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-[30%] -right-[10%] w-[35%] h-[35%] rounded-full bg-teal/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Illustration / Values */}
          <div className="lg:col-span-5 relative flex justify-center">
            <ScrollReveal className="w-full max-w-[380px] bg-surface dark:bg-surface-secondary border border-border/10 rounded-3xl p-6 shadow-md relative overflow-hidden">
              <div className="absolute -top-10 -left-10 w-24 h-24 bg-coral/15 rounded-full" />
              <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-teal/15 rounded-full" />

              <h4 className="font-heading font-extrabold text-navy dark:text-foreground text-lg mb-4 text-center">
                Peace of Mind Checklist
              </h4>

              <div className="space-y-4">
                <div className="p-3 bg-teal/5 border border-teal/10 rounded-xl flex items-center space-x-3 text-xs">
                  <div className="p-1 bg-teal text-white rounded-full"><Check className="h-3 w-3" /></div>
                  <span className="font-semibold">Vaccine records backed up digitally</span>
                </div>
                <div className="p-3 bg-teal/5 border border-teal/10 rounded-xl flex items-center space-x-3 text-xs">
                  <div className="p-1 bg-teal text-white rounded-full"><Check className="h-3 w-3" /></div>
                  <span className="font-semibold">AI triage helper in your pocket</span>
                </div>
                <div className="p-3 bg-teal/5 border border-teal/10 rounded-xl flex items-center space-x-3 text-xs">
                  <div className="p-1 bg-teal text-white rounded-full"><Check className="h-3 w-3" /></div>
                  <span className="font-semibold">Verified vet network accessible 24/7</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Side: Copy & Benefits list */}
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              id="owners-heading"
              badge="For Pet Owners"
              title="Empowering Pet Parents Everywhere"
              subtitle="Stop guessing about your pet's health. PawSphere gives you the verified answers, professional access, and community support you need to be a better pet parent."
              centered={false}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {petOwnerBenefits.map((benefit, idx) => (
                <ScrollReveal
                  key={idx}
                  delay={idx * 0.08}
                  className="flex items-start space-x-2.5 text-sm font-semibold text-navy dark:text-foreground"
                >
                  <div className="p-1 bg-teal/10 rounded-full text-teal dark:text-teal-light mt-0.5">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  <span>{benefit}</span>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.4} className="pt-4">
              <a
                href="#waitlist"
                onClick={handleScrollToWaitlist}
                className="inline-flex items-center px-6 py-3.5 text-sm font-bold text-white gradient-coral hover:brightness-110 rounded-xl shadow-md transition-all group"
                id="owners-cta-btn"
              >
                Start Your Pet's Digital Care Journey
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
