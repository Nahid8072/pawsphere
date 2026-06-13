"use client";

import { footerLinks } from "@/lib/data";
import { Sparkles, Mail, Send, Code, Globe, Briefcase, Link as LinkIcon } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 5000);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-surface-secondary dark:bg-cream-dark border-t border-border/10 pt-16 pb-8 font-body">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          
          {/* Brand & Mission */}
          <div className="lg:col-span-2">
            <a href="#home" onClick={(e) => handleLinkClick(e, "#home")} className="flex items-center space-x-2 text-teal dark:text-teal-light mb-6">
              <div className="p-2 bg-teal/10 dark:bg-teal/20 rounded-xl">
                <Sparkles className="h-6 w-6 text-coral" />
              </div>
              <span className="font-heading font-extrabold text-2xl tracking-tight text-navy dark:text-foreground">
                Paw<span className="text-teal dark:text-teal-light">Sphere</span>
              </span>
            </a>
            <p className="text-navy-light dark:text-navy-light mb-6 leading-relaxed max-w-sm">
              The trusted world for pets in one sphere. Bringing verified vet support, digital health records, trusted products, and a loving community to pet parents worldwide, starting in Bangladesh.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 text-navy-light hover:text-teal dark:hover:text-teal-light hover:bg-teal/5 dark:hover:bg-teal/10 rounded-xl transition-all" aria-label="Facebook">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 text-navy-light hover:text-teal dark:hover:text-teal-light hover:bg-teal/5 dark:hover:bg-teal/10 rounded-xl transition-all" aria-label="Twitter">
                <Send className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 text-navy-light hover:text-teal dark:hover:text-teal-light hover:bg-teal/5 dark:hover:bg-teal/10 rounded-xl transition-all" aria-label="LinkedIn">
                <Briefcase className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 text-navy-light hover:text-teal dark:hover:text-teal-light hover:bg-teal/5 dark:hover:bg-teal/10 rounded-xl transition-all" aria-label="GitHub">
                <Code className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h3 className="font-heading font-bold text-navy dark:text-foreground text-sm uppercase tracking-wider mb-4">
              Platform
            </h3>
            <ul className="space-y-3">
              {footerLinks.platform.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-navy-light dark:text-navy-light hover:text-teal dark:hover:text-teal-light text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h3 className="font-heading font-bold text-navy dark:text-foreground text-sm uppercase tracking-wider mb-4">
              For Business
            </h3>
            <ul className="space-y-3">
              {footerLinks.forBusiness.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-navy-light dark:text-navy-light hover:text-teal dark:hover:text-teal-light text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div>
            <h3 className="font-heading font-bold text-navy dark:text-foreground text-sm uppercase tracking-wider mb-4">
              Stay Updated
            </h3>
            <p className="text-navy-light dark:text-navy-light text-sm mb-4 leading-relaxed">
              Subscribe to our newsletter for early feature releases, vet tips, and ecosystem updates.
            </p>
            <form onSubmit={handleSubscribe} className="relative mb-4">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-4 pr-12 py-3 bg-surface dark:bg-surface-secondary text-sm rounded-xl border border-border/20 focus:border-teal/50 focus:outline-none dark:focus:border-teal-light/50 shadow-sm"
                required
              />
              <button
                type="submit"
                className="absolute right-1 top-1 p-2 bg-teal hover:bg-teal-dark dark:bg-teal-light dark:hover:bg-teal text-white rounded-lg transition-all"
                aria-label="Subscribe"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-green-500 font-semibold mb-2">
                🎉 Successfully subscribed!
              </p>
            )}
            <div className="flex items-center space-x-2 text-navy-light dark:text-navy-light text-sm">
              <Mail className="h-4 w-4 text-teal" />
              <a href="mailto:info@pawsphere.co" className="hover:text-teal transition-colors">
                info@pawsphere.co
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/10 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <p className="text-navy-light dark:text-navy-light text-sm">
            © 2026 PawSphere. All rights reserved. Made for pet parents everywhere.
          </p>
          <div className="flex space-x-6">
            {footerLinks.legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-navy-light dark:text-navy-light hover:text-teal dark:hover:text-teal-light text-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
