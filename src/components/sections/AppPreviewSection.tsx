"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { appPreviewTabs } from "@/lib/data";
import { Sparkles, Shield, AlertTriangle } from "lucide-react";

export default function AppPreviewSection() {
  const [activeTab, setActiveTab] = useState(appPreviewTabs[0].id);

  const activeContent = appPreviewTabs.find((t) => t.id === activeTab) || appPreviewTabs[0];

  return (
    <section id="app-preview" className="section-padding bg-background relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-[40%] -right-[15%] w-[45%] h-[45%] rounded-full bg-teal/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] -left-[10%] w-[35%] h-[35%] rounded-full bg-coral/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Product Demo"
          title="Experience the PawSphere App"
          subtitle="Explore our interactive preview. Switch between tabs to see how our app simplifies health management, shopping, and support on your phone."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Tab Selector Column (Left) */}
          <div className="lg:col-span-5 space-y-3 order-2 lg:order-1">
            {appPreviewTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-start space-x-4 p-5 rounded-2xl text-left border transition-all ${
                    isActive
                      ? "bg-surface dark:bg-surface-secondary border-teal/50 dark:border-teal-light/50 shadow-md transform -translate-y-0.5"
                      : "bg-surface-secondary/40 dark:bg-surface-secondary/10 border-border/10 hover:border-teal/20"
                  }`}
                  aria-expanded={isActive}
                  id={`app-preview-tab-${tab.id}`}
                >
                  {/* Icon */}
                  <div className={`p-2.5 rounded-xl flex-shrink-0 ${
                    isActive ? "bg-teal text-white" : "bg-teal/10 text-teal dark:text-teal-light"
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  {/* Info */}
                  <div>
                    <h4 className="font-heading font-extrabold text-navy dark:text-foreground text-sm mb-1">
                      {tab.label}
                    </h4>
                    <p className="text-xs text-navy-light font-body leading-relaxed">
                      {tab.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Phone Mockup Column (Right) */}
          <div className="lg:col-span-7 flex justify-center items-center order-1 lg:order-2">
            <ScrollReveal className="w-full max-w-[340px] aspect-[9/18] bg-navy-light/5 dark:bg-surface-secondary/40 rounded-[50px] p-3.5 border-4 border-navy dark:border-surface shadow-2xl relative">
              
              {/* Internal Screen Container */}
              <div className="w-full h-full bg-cream dark:bg-surface rounded-[38px] flex flex-col p-4 overflow-hidden relative font-body text-navy dark:text-foreground">
                
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5.5 bg-navy rounded-b-xl z-20" />

                {/* Header */}
                <div className="flex justify-between items-center pt-3 border-b border-border/10 pb-2.5 mb-3">
                  <div className="flex items-center space-x-1.5">
                    <Sparkles className="h-4 w-4 text-coral" />
                    <span className="font-heading font-extrabold text-xs">PawSphere</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 bg-teal/10 text-teal dark:text-teal-light font-bold rounded-full">
                    DEMO
                  </span>
                </div>

                {/* Main Dynamic View Content */}
                <div className="flex-1 flex flex-col space-y-3.5 animate-fade-in overflow-y-auto">
                  
                  {/* Tab Title */}
                  <div className="text-center pb-2">
                    <h5 className="font-heading font-black text-sm text-teal dark:text-teal-light uppercase tracking-wide">
                      {activeContent.title}
                    </h5>
                  </div>

                  {/* Mock content representation */}
                  <div className="bg-surface dark:bg-surface-secondary border border-border/10 rounded-2xl p-3 shadow-sm font-semibold text-xs text-center">
                    {activeContent.mockContent.header}
                  </div>

                  {/* List Items */}
                  <div className="space-y-2.5 flex-1">
                    {activeContent.mockContent.items.map((item, idx) => {
                      const isAlert = activeTab === "emergency" && item.startsWith("🚨");
                      return (
                        <div
                          key={idx}
                          className={`p-3 rounded-xl border text-[11px] leading-snug flex items-center space-x-2.5 ${
                            isAlert
                              ? "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900/30 text-red-600 dark:text-red-400 font-bold"
                              : "bg-surface-secondary dark:bg-cream-dark/50 border-border/10 text-navy-light"
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-teal flex-shrink-0" />
                          <span>{item}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Context Disclaimer for AI Vet chats */}
                  {activeTab === "vet-chat" && (
                    <div className="p-2.5 bg-coral/15 rounded-xl border border-coral/10 text-[9px] text-coral flex items-start space-x-1.5">
                      <AlertTriangle className="h-3.5 w-3.5 flex-shrink-0 mt-0.5" />
                      <span>Licensed veterinarians only. AI assistant is for basic triaging only.</span>
                    </div>
                  )}

                </div>

                {/* Simulated Phone Home Bar indicator */}
                <div className="w-24 h-1 bg-navy/40 dark:bg-white/40 rounded-full mx-auto mt-2" />
              </div>

              {/* Float decor badge */}
              <div className="absolute -left-12 bottom-12 p-3 bg-surface dark:bg-surface-secondary border border-border/10 rounded-2xl shadow-lg flex items-center space-x-2">
                <Shield className="h-4 w-4 text-teal" />
                <span className="text-[10px] font-bold">100% Secure</span>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
