"use client";

import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Sparkles } from "lucide-react";
import { navLinks } from "@/lib/data";
import { useTheme } from "./providers/ThemeProvider";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass-strong py-4 shadow-md"
          : "bg-transparent py-6"
      }`}
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, "#home")}
            className="flex items-center space-x-2 text-teal dark:text-teal-light group"
            id="nav-logo"
          >
            <div className="relative p-2 bg-teal/10 dark:bg-teal/20 rounded-xl group-hover:scale-105 transition-transform">
              <Sparkles className="h-6 w-6 text-coral" />
            </div>
            <span className="font-heading font-extrabold text-xl sm:text-2xl tracking-tight text-navy dark:text-foreground">
              Paw<span className="text-teal dark:text-teal-light">Sphere</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-3 py-2 text-sm font-medium text-navy-light dark:text-navy-light hover:text-teal dark:hover:text-teal-light rounded-md hover:bg-teal/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 text-navy-light dark:text-navy-light hover:text-teal dark:hover:text-teal-light hover:bg-teal/10 dark:hover:bg-teal/20 rounded-xl transition-all"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              id="theme-toggle-btn"
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>

            {/* Waitlist CTA */}
            <a
              href="#waitlist"
              onClick={(e) => handleLinkClick(e, "#waitlist")}
              className="px-5 py-2.5 text-sm font-bold text-white gradient-coral hover:brightness-110 active:scale-95 rounded-xl shadow-sm hover:shadow-coral/25 shadow-coral/10 transition-all border border-coral/10"
              id="nav-waitlist-cta"
            >
              Join Waitlist
            </a>
          </div>

          {/* Mobile hamburger menu button */}
          <div className="flex xl:hidden items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="sm:hidden p-2 text-navy-light dark:text-navy-light hover:bg-teal/10 rounded-lg"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-navy-light dark:text-navy-light hover:text-teal dark:hover:text-teal-light hover:bg-teal/10 dark:hover:bg-teal/20 rounded-xl transition-all"
              aria-expanded={isOpen}
              aria-label="Toggle main menu"
              id="mobile-menu-btn"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`xl:hidden transition-all duration-300 ease-in-out ${
          isOpen
            ? "max-h-screen opacity-100 visible border-b border-border/10"
            : "max-h-0 opacity-0 invisible overflow-hidden"
        }`}
        id="mobile-nav-menu"
      >
        <div className="px-4 pt-2 pb-6 space-y-1 bg-surface/95 dark:bg-surface-secondary/95 backdrop-blur-lg">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="block px-4 py-3 text-base font-semibold text-navy-light dark:text-navy-light hover:text-teal dark:hover:text-teal-light hover:bg-teal/10 dark:hover:bg-teal/20 rounded-xl transition-all"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4 flex flex-col sm:hidden gap-3 border-t border-border/10 mt-3 px-4">
            <a
              href="#waitlist"
              onClick={(e) => handleLinkClick(e, "#waitlist")}
              className="w-full text-center py-3 text-sm font-bold text-white gradient-coral hover:brightness-110 rounded-xl transition-all"
            >
              Join Waitlist
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
