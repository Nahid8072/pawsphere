"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { features } from "@/lib/data";
import { ArrowRight, AlertTriangle, Check } from "lucide-react";

export default function FeaturesSection() {
  const [activeFeature, setActiveFeature] = useState(features[0].id);

  const handleScrollToWaitlist = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#waitlist");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="features" className="section-padding bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[30%] -right-[10%] w-[35%] h-[35%] rounded-full bg-teal/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Product Capabilities"
          title="Core Features Built for Care"
          subtitle="Explore the advanced toolkit we've designed to make pet ownership simpler, safer, and completely connected."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Feature Quick Selector (Left) */}
          <div className="lg:col-span-4 space-y-2">
            {features.map((feat) => {
              const Icon = feat.icon;
              const isActive = activeFeature === feat.id;
              return (
                <button
                  key={feat.id}
                  onClick={() => setActiveFeature(feat.id)}
                  className={`w-full flex items-center space-x-3.5 p-4 rounded-xl text-left font-body font-bold transition-all ${
                    isActive
                      ? "bg-teal text-white shadow-md shadow-teal/10"
                      : "bg-surface-secondary dark:bg-surface-secondary/40 text-navy hover:bg-cream-dark dark:hover:bg-cream-dark/50"
                  }`}
                  aria-expanded={isActive}
                  id={`feature-selector-${feat.id}`}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  <span className="text-sm">{feat.title}</span>
                </button>
              );
            })}
          </div>

          {/* Active Feature Detail Presentation Panel (Right) */}
          <div className="lg:col-span-8 bg-surface dark:bg-surface-secondary border border-border/10 rounded-3xl p-6 sm:p-8 shadow-sm">
            {features.map((feat) => {
              if (feat.id !== activeFeature) return null;
              const Icon = feat.icon;
              const isAIAssistant = feat.id === "ai-assistant";

              return (
                <div key={feat.id} className="space-y-6 animate-fade-in">
                  
                  {/* Title & Icon */}
                  <div className="flex items-center space-x-4 pb-4 border-b border-border/10">
                    <div className="p-3 bg-teal/10 dark:bg-teal/20 text-teal dark:text-teal-light rounded-xl">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-heading font-extrabold text-navy dark:text-foreground text-xl sm:text-2xl">
                      {feat.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-navy-light font-body leading-relaxed text-base">
                    {feat.description}
                  </p>

                  {/* AI Assistant Disclaimer Warning Banner */}
                  {isAIAssistant && (
                    <div className="p-4 bg-coral/10 dark:bg-coral/20 border border-coral/20 text-sm text-coral dark:text-coral-light rounded-2xl flex items-start space-x-3">
                      <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                      <p className="leading-relaxed font-semibold">
                        Medical Safety Notice: The AI assistant is intended for general informational purposes, symptom checks, and triaging support. It is NOT a replacement for qualified vet diagnosis or emergency interventions.
                      </p>
                    </div>
                  )}

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {feat.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-sm text-navy dark:text-foreground">
                        <div className="p-1 bg-teal/10 rounded-full text-teal dark:text-teal-light">
                          <Check className="h-3.5 w-3.5" />
                        </div>
                        <span className="font-semibold">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Link to waitlist */}
                  <div className="pt-6 border-t border-border/10 flex items-center justify-between">
                    <span className="text-xs text-navy-light">Ready to experience this feature?</span>
                    <a
                      href="#waitlist"
                      onClick={handleScrollToWaitlist}
                      className="inline-flex items-center text-teal dark:text-teal-light font-bold text-sm hover:underline"
                    >
                      Get Early Access
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </a>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
