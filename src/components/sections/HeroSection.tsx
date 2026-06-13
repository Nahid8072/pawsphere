"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Shield, Stethoscope, ShoppingBag, Heart } from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { counterStats } from "@/lib/data";

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  const handleScrollToWaitlist = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#waitlist");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToSolution = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#solution");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-teal/5 blur-[120px] dark:bg-teal/10" />
        <div className="absolute top-[40%] -right-[10%] w-[45%] h-[45%] rounded-full bg-coral/5 blur-[120px] dark:bg-coral/10" />
        {/* Soft grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(13,110,110,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(13,110,110,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <motion.div
            className="lg:col-span-7 text-left space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Tagline */}
            <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-teal/10 dark:bg-teal/20 border border-teal/15">
              <Sparkles className="h-4 w-4 text-coral animate-pulse-soft" />
              <span className="text-xs font-bold text-teal dark:text-teal-light tracking-wide uppercase">
                The World for Pets. All in One Sphere.
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-navy dark:text-foreground tracking-tight leading-[1.1]"
            >
              Smarter Healthcare, Shopping & Community for{" "}
              <span className="gradient-text bg-gradient-to-r from-teal via-teal-light to-coral">
                Every Pet Parent.
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-navy-light dark:text-navy-light font-body leading-relaxed max-w-2xl"
            >
              PawSphere brings verified vet support, digital health passports, trusted pet products, emergency care, and a loving community into one seamless platform.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <a
                href="#waitlist"
                onClick={handleScrollToWaitlist}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white gradient-coral hover:brightness-110 active:scale-98 rounded-2xl shadow-lg hover:shadow-coral/30 shadow-coral/10 transition-all group"
                id="hero-primary-cta"
              >
                Join Early Access
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#solution"
                onClick={handleScrollToSolution}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-navy dark:text-foreground bg-surface dark:bg-surface-secondary hover:bg-cream-dark dark:hover:bg-cream-dark border border-border/20 active:scale-98 rounded-2xl shadow-sm transition-all"
                id="hero-secondary-cta"
              >
                Explore the Platform
              </a>
            </motion.div>

            {/* Micro-Trust Badges */}
            <motion.div
              variants={itemVariants}
              className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-border/10 mt-6"
            >
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-teal/10 rounded-lg text-teal dark:text-teal-light">
                  <Shield className="h-4 w-4" />
                </div>
                <span className="text-xs font-semibold text-navy dark:text-foreground">Verified Vet Network</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-teal/10 rounded-lg text-teal dark:text-teal-light">
                  <Stethoscope className="h-4 w-4" />
                </div>
                <span className="text-xs font-semibold text-navy dark:text-foreground">Digital Passport</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-teal/10 rounded-lg text-teal dark:text-teal-light">
                  <Heart className="h-4 w-4" />
                </div>
                <span className="text-xs font-semibold text-navy dark:text-foreground">24/7 Care Support</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-teal/10 rounded-lg text-teal dark:text-teal-light">
                  <ShoppingBag className="h-4 w-4" />
                </div>
                <span className="text-xs font-semibold text-navy dark:text-foreground">Trusted Marketplace</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Right Content (Mockup Visual & Counters) */}
          <div className="lg:col-span-5 relative w-full flex flex-col items-center">
            
            {/* Main Mockup Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="w-full max-w-[400px] aspect-[9/16] bg-navy-light/5 dark:bg-surface-secondary/50 rounded-[48px] p-3 border-4 border-navy dark:border-surface shadow-2xl relative overflow-hidden"
            >
              {/* Phone Status Bar Screen */}
              <div className="w-full h-full bg-cream dark:bg-surface rounded-[40px] flex flex-col p-4 space-y-4 overflow-hidden relative">
                
                {/* Simulated Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-navy rounded-b-2xl z-20" />

                {/* Mock Phone App Header */}
                <div className="flex justify-between items-center pt-4 border-b border-border/10 pb-3">
                  <div className="flex items-center space-x-1.5">
                    <Sparkles className="h-4 w-4 text-coral animate-pulse-soft" />
                    <span className="font-heading font-extrabold text-xs text-navy dark:text-foreground">PawSphere</span>
                  </div>
                  <div className="h-6 w-6 rounded-full bg-teal/10 flex items-center justify-center">
                    <span className="text-[10px] text-teal font-bold">L</span>
                  </div>
                </div>

                {/* Pet Passport Card */}
                <div className="p-3.5 bg-teal text-white rounded-2xl relative overflow-hidden shadow-md">
                  <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-teal-light/20 rounded-full" />
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider opacity-80">Digital Passport</span>
                      <h4 className="font-heading font-extrabold text-sm leading-tight">Luna (Golden Retriever)</h4>
                    </div>
                    <span className="px-2 py-0.5 bg-white/20 text-[8px] font-bold rounded-full">ACTIVE</span>
                  </div>
                  <div className="flex justify-between items-end mt-4">
                    <span className="text-[8px] opacity-80">ID: PS-982-L</span>
                    <span className="text-[9px] font-semibold">Vaccines: Up to Date</span>
                  </div>
                </div>

                {/* Quick Consultation widget */}
                <div className="p-3 bg-surface dark:bg-surface-secondary border border-border/10 rounded-2xl shadow-sm flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-9 w-9 rounded-xl bg-teal/10 flex items-center justify-center text-teal dark:text-teal-light">
                      <Stethoscope className="h-5 w-5" />
                    </div>
                    <div>
                      <h5 className="font-heading font-bold text-xs text-navy dark:text-foreground">Consult Verified Vet</h5>
                      <p className="text-[9px] text-navy-light">Average response: 5 mins</p>
                    </div>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-green-500 animate-ping" />
                </div>

                {/* AI Assistant Chat Preview */}
                <div className="p-3 bg-teal/5 dark:bg-teal/10 border border-teal/10 rounded-2xl space-y-2">
                  <div className="flex items-center space-x-2 text-[10px] font-bold text-teal dark:text-teal-light">
                    <Sparkles className="h-3.5 w-3.5 text-coral" />
                    <span>PawSphere AI</span>
                  </div>
                  <p className="text-[10px] text-navy-light leading-snug">
                    "Luna's breed matches standard growth. Next vaccination is due in 12 days."
                  </p>
                </div>

                {/* Marketplace Card */}
                <div className="p-3 bg-surface dark:bg-surface-secondary border border-border/10 rounded-2xl shadow-sm flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-9 w-9 rounded-xl bg-coral/10 flex items-center justify-center text-coral">
                      <ShoppingBag className="h-5 w-5" />
                    </div>
                    <div>
                      <h5 className="font-heading font-bold text-xs text-navy dark:text-foreground">Vet Recommended Diet</h5>
                      <p className="text-[9px] text-navy-light">12% off for Premium members</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-coral">Shop</span>
                </div>

                {/* Community Feed Preview */}
                <div className="p-3 bg-surface dark:bg-surface-secondary border border-border/10 rounded-2xl flex-1 flex flex-col justify-center">
                  <div className="flex items-center space-x-2">
                    <div className="h-5 w-5 rounded-full bg-navy-light flex items-center justify-center text-[8px] text-white">R</div>
                    <span className="text-[9px] font-bold text-navy dark:text-foreground">Rashed</span>
                  </div>
                  <p className="text-[9px] text-navy-light mt-1.5 leading-snug">
                    "Highly recommend Dr. Nusrat's advice for summer care! 🐕"
                  </p>
                </div>
              </div>

              {/* Decorative floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-10 top-1/4 p-3 bg-surface dark:bg-surface-secondary border border-border/10 rounded-2xl shadow-lg flex items-center space-x-2"
              >
                <div className="p-1 bg-green-100 rounded-full text-green-600">
                  <Shield className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-bold text-navy dark:text-foreground">Verified</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-8 bottom-1/4 p-3 bg-surface dark:bg-surface-secondary border border-border/10 rounded-2xl shadow-lg flex items-center space-x-2"
              >
                <div className="p-1 bg-coral/15 rounded-full text-coral">
                  <Sparkles className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-bold text-navy dark:text-foreground">AI Triage</span>
              </motion.div>
            </motion.div>

            {/* Counters display below phone mockup */}
            <div className="grid grid-cols-2 gap-4 mt-8 w-full max-w-[400px]">
              {counterStats.map((stat, i) => (
                <div
                  key={i}
                  className="p-4 bg-surface/60 dark:bg-surface-secondary/40 backdrop-blur-sm border border-border/10 rounded-2xl text-center shadow-sm"
                >
                  <div className="text-2xl font-extrabold text-teal dark:text-teal-light font-heading mb-1">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-[11px] font-bold text-navy-light uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
