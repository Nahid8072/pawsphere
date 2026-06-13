"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { solutionPillars } from "@/lib/data";

export default function SolutionSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="solution" className="section-padding bg-surface-secondary dark:bg-cream-dark/50 relative overflow-hidden">
      {/* Background radial soft gradient */}
      <div className="absolute top-[20%] -left-[10%] w-[40%] h-[40%] rounded-full bg-teal/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-coral/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Our Solution"
          title="One Platform. Every Pet Need."
          subtitle="PawSphere brings scattered, fragmented pet care services together into one integrated ecosystem, simplifying every part of your pet ownership journey."
        />

        {/* Dynamic Connected Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 order-2 lg:order-1">
            {solutionPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              const isHovered = hoveredIndex === index;
              return (
                <ScrollReveal
                  key={index}
                  delay={index * 0.1}
                  className={`p-6 bg-surface dark:bg-surface-secondary border rounded-2xl cursor-pointer transition-all duration-300 ${
                    isHovered
                      ? "border-teal/50 shadow-md transform -translate-y-1 dark:border-teal-light/50"
                      : "border-border/10 shadow-sm"
                  }`}
                >
                  <div
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className="flex flex-col space-y-4"
                  >
                    <div className={`p-3 rounded-xl w-fit ${pillar.color} bg-teal/10`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-heading font-extrabold text-navy dark:text-foreground text-lg">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-navy-light font-body leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Right Column: Visual Spherical Ecosystem mockup */}
          <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
            <ScrollReveal className="relative w-full max-w-[380px] aspect-square flex items-center justify-center">
              
              {/* Central Sphere */}
              <div className="absolute w-[180px] h-[180px] rounded-full bg-teal text-white flex flex-col items-center justify-center p-4 text-center shadow-xl border border-teal-light/25 animate-pulse-soft z-20">
                <span className="font-heading font-extrabold text-lg leading-tight uppercase tracking-widest mb-1">
                  PawSphere
                </span>
                <span className="text-[10px] uppercase tracking-wide opacity-80">
                  Ecosystem
                </span>
              </div>

              {/* Orbit Lines & Floating Pillows */}
              <div className="absolute inset-0 rounded-full border border-teal/10 dark:border-teal-light/10 animate-spin-slow pointer-events-none" />

              {/* Floating Orbit Items */}
              {solutionPillars.map((pillar, index) => {
                const Icon = pillar.icon;
                const angles = [0, 60, 120, 180, 240, 300];
                const angle = angles[index];
                const radius = 135; // px from center
                const x = radius * Math.cos((angle * Math.PI) / 180);
                const y = radius * Math.sin((angle * Math.PI) / 180);

                const isHovered = hoveredIndex === index;

                return (
                  <div
                    key={index}
                    className={`absolute p-3 rounded-full bg-surface dark:bg-surface-secondary shadow-md border transition-all duration-300 z-30 cursor-pointer ${
                      isHovered
                        ? "scale-115 border-teal/50 dark:border-teal-light/50 shadow-lg text-teal"
                        : "border-border/10 text-navy-light"
                    }`}
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                    }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    aria-label={`Interactive ${pillar.title} pillar`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                );
              })}

            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
