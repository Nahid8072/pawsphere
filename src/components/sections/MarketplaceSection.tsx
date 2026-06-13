"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { marketplaceCategories, sampleProducts } from "@/lib/data";
import { ShoppingBag, Star, Shield, ArrowRight } from "lucide-react";

export default function MarketplaceSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All"
    ? sampleProducts
    : sampleProducts.filter((p) => p.category === activeCategory);

  const categories = ["All", ...marketplaceCategories.map((c) => c.title)];

  const handleScrollToWaitlist = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#waitlist");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="marketplace" className="section-padding bg-surface-secondary dark:bg-cream-dark/50 relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-[30%] -left-[10%] w-[35%] h-[35%] rounded-full bg-coral/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="PawSphere Shop"
          title="Verified Marketplace for Trusted Care"
          subtitle="Shop premium food, accessories, toys, medicines, and grooming services from licensed, verified sellers with vet-recommended approval."
        />

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 text-xs font-bold font-body rounded-full transition-all border ${
                activeCategory === category
                  ? "bg-teal border-teal text-white shadow-sm shadow-teal/10"
                  : "bg-surface dark:bg-surface-secondary border-border/10 text-navy hover:border-teal/30"
              }`}
              id={`marketplace-cat-btn-${category.toLowerCase()}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Categories Icons Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 mb-12">
          {marketplaceCategories.map((cat, idx) => {
            const Icon = cat.icon;
            const isFilterActive = activeCategory === cat.title;

            return (
              <button
                key={idx}
                onClick={() => setActiveCategory(cat.title)}
                className={`p-4 rounded-2xl border text-center transition-all ${
                  isFilterActive
                    ? "bg-teal/5 border-teal dark:border-teal-light text-teal"
                    : "bg-surface dark:bg-surface-secondary border-border/10 hover:border-teal/20"
                }`}
                aria-label={`Filter by ${cat.title}`}
                id={`marketplace-icon-cat-${cat.title.toLowerCase()}`}
              >
                <div className={`mx-auto p-2.5 rounded-xl w-fit mb-3 ${
                  isFilterActive ? "bg-teal text-white" : "bg-teal/10 text-teal dark:text-teal-light"
                }`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="font-heading font-extrabold text-xs text-navy dark:text-foreground mb-1">
                  {cat.title}
                </h4>
                <span className="text-[9px] text-navy-light block">
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {filteredProducts.map((prod, idx) => (
            <ScrollReveal
              key={idx}
              delay={idx * 0.08}
              className="bg-surface dark:bg-surface-secondary border border-border/10 rounded-3xl p-5 shadow-sm flex flex-col justify-between h-full relative group overflow-hidden"
            >
              {/* Product Badge Tag */}
              <div className="absolute top-4 left-4 z-20">
                <span className="px-2.5 py-1 text-[9px] font-extrabold bg-coral text-white rounded-full uppercase tracking-wider shadow-sm">
                  {prod.badge}
                </span>
              </div>

              {/* Mock Product Image visual representation */}
              <div className="w-full aspect-square bg-surface-secondary dark:bg-cream-dark/50 rounded-2xl flex items-center justify-center relative mb-4 overflow-hidden border border-border/5">
                <ShoppingBag className="h-10 w-10 text-teal/20 dark:text-teal-light/20" />
              </div>

              {/* Details */}
              <div className="space-y-2.5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] font-bold text-navy-light uppercase tracking-wider">
                    {prod.category}
                  </span>
                  <h3 className="font-heading font-extrabold text-navy dark:text-foreground text-sm group-hover:text-teal transition-colors leading-snug mt-1">
                    {prod.name}
                  </h3>
                </div>

                <div className="pt-2 border-t border-border/10">
                  {/* Rating reviews */}
                  <div className="flex items-center space-x-1 mb-2">
                    <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                    <span className="text-[10px] font-bold text-navy dark:text-foreground">
                      {prod.rating}
                    </span>
                    <span className="text-[9px] text-navy-light">
                      ({prod.reviews} reviews)
                    </span>
                  </div>

                  {/* Price Row */}
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-black text-sm text-teal dark:text-teal-light">
                      {prod.price}
                    </span>
                    <div className="flex items-center space-x-1 text-[9px] font-bold text-green-500">
                      <Shield className="h-3.5 w-3.5" />
                      <span>Verified</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Global Waitlist Shop CTA */}
        <ScrollReveal delay={0.3} className="text-center">
          <a
            href="#waitlist"
            onClick={handleScrollToWaitlist}
            className="inline-flex items-center text-teal dark:text-teal-light font-bold text-sm hover:underline"
            id="marketplace-bottom-cta"
          >
            Join Waitlist to Shop Trusted Products
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </a>
        </ScrollReveal>

      </div>
    </section>
  );
}
