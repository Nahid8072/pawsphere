"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { saveWaitlistEntry, getWaitlistCount } from "@/lib/utils";
import { userTypes, petTypes, mainProblems } from "@/lib/data";
import { Sparkles, CheckCircle2, User, Mail, Phone, MapPin } from "lucide-react";

export default function WaitlistSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    userType: "",
    petType: "",
    mainProblem: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [waitlistCount, setWaitlistCount] = useState(2847); // Fallback start counter + dynamic submissions

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email format is invalid";
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^[0-9+\s-]{10,15}$/.test(formData.phone)) {
      tempErrors.phone = "Phone number is invalid";
    }
    if (!formData.city.trim()) tempErrors.city = "City is required";
    if (!formData.userType) tempErrors.userType = "Please select user type";
    if (!formData.petType) tempErrors.petType = "Please select pet type";
    if (!formData.mainProblem) tempErrors.mainProblem = "Please select primary problem";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      saveWaitlistEntry(formData);
      setIsSubmitted(true);
      // Increment waitlist visual stats counter
      setWaitlistCount((prev) => prev + 1);
      
      // Clear form
      setFormData({
        name: "",
        email: "",
        phone: "",
        city: "",
        userType: "",
        petType: "",
        mainProblem: "",
      });
    }
  };

  const handleCloseModal = () => {
    setIsSubmitted(false);
  };

  return (
    <section id="waitlist" className="section-padding bg-background relative overflow-hidden">
      {/* Background shape */}
      <div className="absolute top-[40%] -right-[15%] w-[45%] h-[45%] rounded-full bg-teal/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] -left-[10%] w-[35%] h-[35%] rounded-full bg-coral/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Join the Movement"
          title="Secure Your Early Access"
          subtitle="Be part of Bangladesh's first complete pet care ecosystem. Get early access rewards, priority bookings, and exclusive launch offers."
        />

        {/* Waitlist Box */}
        <ScrollReveal className="bg-surface dark:bg-surface-secondary border border-border/10 rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden">
          
          {/* Circular floating accent */}
          <div className="absolute -top-16 -right-16 w-32 h-32 bg-teal/5 rounded-full" />

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10 font-body">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Name */}
              <div>
                <label htmlFor="waitlist-name" className="block text-xs font-bold text-navy dark:text-foreground uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-light" />
                  <input
                    type="text"
                    id="waitlist-name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full pl-10 pr-4 py-3 bg-surface-secondary dark:bg-cream-dark border rounded-xl text-sm focus:outline-none focus:border-teal/50 ${
                      errors.name ? "border-red-500" : "border-border/10"
                    }`}
                  />
                </div>
                {errors.name && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="waitlist-email" className="block text-xs font-bold text-navy dark:text-foreground uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-light" />
                  <input
                    type="email"
                    id="waitlist-email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`w-full pl-10 pr-4 py-3 bg-surface-secondary dark:bg-cream-dark border rounded-xl text-sm focus:outline-none focus:border-teal/50 ${
                      errors.email ? "border-red-500" : "border-border/10"
                    }`}
                  />
                </div>
                {errors.email && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="waitlist-phone" className="block text-xs font-bold text-navy dark:text-foreground uppercase tracking-wider mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-light" />
                  <input
                    type="tel"
                    id="waitlist-phone"
                    placeholder="017XXXXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className={`w-full pl-10 pr-4 py-3 bg-surface-secondary dark:bg-cream-dark border rounded-xl text-sm focus:outline-none focus:border-teal/50 ${
                      errors.phone ? "border-red-500" : "border-border/10"
                    }`}
                  />
                </div>
                {errors.phone && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.phone}</p>}
              </div>

              {/* City */}
              <div>
                <label htmlFor="waitlist-city" className="block text-xs font-bold text-navy dark:text-foreground uppercase tracking-wider mb-2">
                  City / Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-navy-light" />
                  <input
                    type="text"
                    id="waitlist-city"
                    placeholder="Dhaka, Chittagong, etc."
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className={`w-full pl-10 pr-4 py-3 bg-surface-secondary dark:bg-cream-dark border rounded-xl text-sm focus:outline-none focus:border-teal/50 ${
                      errors.city ? "border-red-500" : "border-border/10"
                    }`}
                  />
                </div>
                {errors.city && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.city}</p>}
              </div>

              {/* User Type */}
              <div>
                <label htmlFor="waitlist-user-type" className="block text-xs font-bold text-navy dark:text-foreground uppercase tracking-wider mb-2">
                  You are a...
                </label>
                <select
                  id="waitlist-user-type"
                  value={formData.userType}
                  onChange={(e) => setFormData({ ...formData, userType: e.target.value })}
                  className={`w-full px-4 py-3 bg-surface-secondary dark:bg-cream-dark border rounded-xl text-sm focus:outline-none focus:border-teal/50 appearance-none ${
                    errors.userType ? "border-red-500" : "border-border/10"
                  }`}
                >
                  <option value="">Select user type</option>
                  {userTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                {errors.userType && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.userType}</p>}
              </div>

              {/* Pet Type */}
              <div>
                <label htmlFor="waitlist-pet-type" className="block text-xs font-bold text-navy dark:text-foreground uppercase tracking-wider mb-2">
                  Primary Pet Type
                </label>
                <select
                  id="waitlist-pet-type"
                  value={formData.petType}
                  onChange={(e) => setFormData({ ...formData, petType: e.target.value })}
                  className={`w-full px-4 py-3 bg-surface-secondary dark:bg-cream-dark border rounded-xl text-sm focus:outline-none focus:border-teal/50 appearance-none ${
                    errors.petType ? "border-red-500" : "border-border/10"
                  }`}
                >
                  <option value="">Select pet type</option>
                  {petTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                {errors.petType && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.petType}</p>}
              </div>

            </div>

            {/* Main Problem */}
            <div>
              <label htmlFor="waitlist-problem" className="block text-xs font-bold text-navy dark:text-foreground uppercase tracking-wider mb-2">
                Your Primary Pet Care Challenge
              </label>
              <select
                id="waitlist-problem"
                value={formData.mainProblem}
                onChange={(e) => setFormData({ ...formData, mainProblem: e.target.value })}
                className={`w-full px-4 py-3 bg-surface-secondary dark:bg-cream-dark border rounded-xl text-sm focus:outline-none focus:border-teal/50 appearance-none ${
                  errors.mainProblem ? "border-red-500" : "border-border/10"
                }`}
              >
                <option value="">Select your main challenge</option>
                {mainProblems.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              {errors.mainProblem && <p className="text-xs text-red-500 mt-1 font-semibold">{errors.mainProblem}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-4 text-base font-bold text-white gradient-coral hover:brightness-110 active:scale-[0.99] rounded-xl shadow-lg hover:shadow-coral/25 shadow-coral/10 transition-all cursor-pointer"
              id="waitlist-submit-btn"
            >
              Join Early Access Waitlist
            </button>
          </form>

        </ScrollReveal>
      </div>

      {/* Success Modal */}
      {isSubmitted && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/60 backdrop-blur-sm animate-fade-in"
          id="waitlist-success-modal"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-surface dark:bg-surface-secondary border border-border/10 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-center relative animate-slide-up">
            <div className="mx-auto w-16 h-16 bg-teal/10 rounded-full flex items-center justify-center text-teal dark:text-teal-light mb-4">
              <CheckCircle2 className="h-10 w-10" />
            </div>

            <h3 className="font-heading font-black text-xl text-navy dark:text-foreground mb-2">
              Success! You're On The List
            </h3>
            
            <p className="text-xs text-navy-light leading-relaxed mb-6 font-body">
              Welcome to PawSphere. You're now part of Bangladesh's next pet care movement. We've recorded your details and will notify you as soon as early access begins.
            </p>

            {/* Note on LocalStorage info */}
            <div className="p-3 bg-surface-secondary dark:bg-cream-dark/50 border border-border/5 rounded-2xl mb-6 text-[10px] text-navy-light italic font-semibold">
              Demo entry successfully cached in localStorage.
            </div>

            <button
              onClick={handleCloseModal}
              className="w-full py-3 bg-teal hover:bg-teal-dark dark:bg-teal-light dark:hover:bg-teal text-white font-bold text-sm rounded-xl transition-all cursor-pointer"
              id="waitlist-modal-close-btn"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </section>
  );
}
