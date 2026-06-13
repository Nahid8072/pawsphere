"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { professionalTypes } from "@/lib/data";
import { ArrowRight, Check } from "lucide-react";

export default function ForProfessionalsSection() {
  const handleScrollToWaitlist = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#waitlist");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="for-professionals" className="section-padding bg-background relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-[40%] -right-[15%] w-[45%] h-[45%] rounded-full bg-teal/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="B2B Ecosystem Partner"
          title="Grow Your Pet Business Digitally"
          subtitle="Are you a veterinarian, clinic owner, groomer, trainer, shelter group, or pet brand? Partner with PawSphere to access clients, streamline bookings, and scale your reach."
        />

        {/* Professionals Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {professionalTypes.map((prof, index) => {
            const Icon = prof.icon;
            return (
              <ScrollReveal
                key={index}
                delay={index * 0.08}
                className="bg-surface dark:bg-surface-secondary border border-border/10 rounded-2xl p-6 shadow-sm flex flex-col h-full card-hover"
              >
                {/* Icon Circle Container */}
                <div className="p-3 bg-teal/10 dark:bg-teal/20 text-teal dark:text-teal-light rounded-xl w-fit mb-5">
                  <Icon className="h-5 w-5" />
                </div>

                {/* Role Title */}
                <h3 className="font-heading font-extrabold text-navy dark:text-foreground text-lg mb-2">
                  {prof.title}
                </h3>

                {/* Description explanation */}
                <p className="text-xs text-navy-light font-body leading-relaxed mb-5 flex-grow">
                  {prof.description}
                </p>

                {/* Benefits sublist */}
                <div className="pt-4 border-t border-border/10 space-y-2">
                  {prof.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-[11px] font-semibold text-navy dark:text-foreground">
                      <div className="p-0.5 bg-teal/10 rounded-full text-teal dark:text-teal-light">
                        <Check className="h-3 w-3" />
                      </div>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Global Partner CTA */}
        <ScrollReveal delay={0.4} className="mt-12 text-center">
          <a
            href="#waitlist"
            onClick={handleScrollToWaitlist}
            className="inline-flex items-center px-8 py-4 text-base font-bold text-white bg-teal hover:bg-teal-dark dark:bg-teal-light dark:hover:bg-teal rounded-2xl shadow-lg shadow-teal/10 hover:shadow-teal/20 transition-all group"
            id="professionals-cta-btn"
          >
            Become a PawSphere Partner
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
