import {
  Heart,
  Shield,
  Stethoscope,
  ShoppingBag,
  Users,
  AlertTriangle,
  FileText,
  Bot,
  Video,
  MapPin,
  Store,
  MessageSquare,
  Sparkles,
  LayoutDashboard,
  Clock,
  Search,
  HelpCircle,
  TrendingUp,
  DollarSign,
  Percent,
  BarChart3,
  Database,
  Globe,
  Rocket,
  Star,
  Check,
  PawPrint,
  Syringe,
  Apple,
  Scissors,
  Gamepad2,
  GraduationCap,
  Home,
  HeartHandshake,
  type LucideIcon,
} from "lucide-react";

// ===== Problem Cards =====
export interface ProblemCard {
  icon: LucideIcon;
  title: string;
  description: string;
  impact: string;
}

export const problems: ProblemCard[] = [
  {
    icon: FileText,
    title: "Scattered Health Records",
    description: "Vaccination cards get lost, vet notes are forgotten, and medication history lives in scattered WhatsApp messages.",
    impact: "Missed vaccines and repeated tests cost time and money.",
  },
  {
    icon: HelpCircle,
    title: "Unverified Online Advice",
    description: "Pet owners rely on random Facebook groups and unverified forums for health advice, risking their pet's safety.",
    impact: "Wrong advice can delay treatment or cause harm.",
  },
  {
    icon: Clock,
    title: "Delayed Vet Access",
    description: "Finding a verified vet quickly — especially during emergencies — remains a frustrating, time-consuming process.",
    impact: "Critical hours lost during emergencies.",
  },
  {
    icon: Search,
    title: "Confusing Pet Product Shopping",
    description: "No trusted platform to compare pet food, medicine, or accessories with verified seller ratings and vet recommendations.",
    impact: "Pet owners buy wrong products or overpay.",
  },
  {
    icon: Users,
    title: "No Trusted Community",
    description: "Pet owners lack a dedicated, moderated space to share experiences, ask questions, and connect with verified experts.",
    impact: "Isolation and missed support opportunities.",
  },
];

// ===== Market Pain Points =====
export interface MarketPain {
  stat: string;
  description: string;
  source: string;
}

export const marketPains: MarketPain[] = [
  {
    stat: "67%",
    description: "of pet owners struggle to find reliable information when shopping for pet products online or offline.",
    source: "Industry Research",
  },
  {
    stat: "72%",
    description: "of pet parents face information-seeking barriers when their pets show unexpected symptoms.",
    source: "Pet Health Survey",
  },
  {
    stat: "54%",
    description: "of veterinary visits are delayed due to cost concerns, limited availability, or difficulty finding clinics.",
    source: "Veterinary Access Study",
  },
  {
    stat: "83%",
    description: "of pet businesses struggle to reach their target audience through digital channels effectively.",
    source: "Pet Industry Report",
  },
];

// ===== Solution Ecosystem =====
export interface SolutionPillar {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

export const solutionPillars: SolutionPillar[] = [
  {
    icon: Heart,
    title: "Health",
    description: "Digital health passport, records, and tracking",
    color: "text-red-500",
  },
  {
    icon: Stethoscope,
    title: "Vet Support",
    description: "Verified consultation and appointment booking",
    color: "text-teal",
  },
  {
    icon: ShoppingBag,
    title: "Marketplace",
    description: "Trusted products from verified sellers",
    color: "text-coral",
  },
  {
    icon: Users,
    title: "Community",
    description: "Connect, share, and learn together",
    color: "text-blue-500",
  },
  {
    icon: AlertTriangle,
    title: "Emergency",
    description: "Quick clinic finder and first-aid guidance",
    color: "text-amber-500",
  },
  {
    icon: LayoutDashboard,
    title: "Business Tools",
    description: "Dashboard for vets, clinics, and pet brands",
    color: "text-purple-500",
  },
];

// ===== Core Features =====
export interface Feature {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  highlights: string[];
}

export const features: Feature[] = [
  {
    id: "health-passport",
    icon: FileText,
    title: "Digital Health Passport",
    description: "Store vaccination records, vet visit history, medication, allergies, prescriptions, weight, diet, and health documents — all in one secure, shareable profile.",
    highlights: ["Vaccination tracking", "Medication history", "Allergy records", "Shareable with vets"],
  },
  {
    id: "ai-assistant",
    icon: Bot,
    title: "AI Pet Care Assistant",
    description: "Get basic guidance, symptom triage, nutrition suggestions, reminders, and next-step advice. Note: AI provides guidance only and does not replace a licensed veterinarian.",
    highlights: ["Symptom triage", "Nutrition tips", "Smart reminders", "24/7 availability"],
  },
  {
    id: "vet-consultation",
    icon: Video,
    title: "Verified Vet Consultation",
    description: "Book chat or video consultations with verified veterinarians. View clinic profiles, ratings, and maintain your consultation history.",
    highlights: ["Video & chat", "Verified vets only", "Clinic profiles", "Appointment scheduling"],
  },
  {
    id: "emergency-care",
    icon: MapPin,
    title: "Emergency Care Finder",
    description: "Find nearby clinics, emergency contacts, first-aid guidance, and urgent-care instructions when every minute counts.",
    highlights: ["Nearby clinic map", "Emergency contacts", "First-aid guides", "Urgent triage"],
  },
  {
    id: "marketplace",
    icon: Store,
    title: "Marketplace",
    description: "Buy trusted pet food, medicine, accessories, grooming products, and care essentials from verified sellers with vet-recommended badges.",
    highlights: ["Verified sellers", "Vet recommended", "Compare products", "Secure checkout"],
  },
  {
    id: "community",
    icon: MessageSquare,
    title: "Pet Community",
    description: "Create posts, ask questions, share pet stories, adoption posts, lost-and-found alerts, and access verified expert tips.",
    highlights: ["Expert answers", "Adoption board", "Lost & found", "Moderated content"],
  },
  {
    id: "recommendations",
    icon: Sparkles,
    title: "Personalized Recommendations",
    description: "Get tailored recommendations based on your pet's type, breed, age, weight, lifestyle, and health profile.",
    highlights: ["Breed-specific", "Age-appropriate", "Health-based", "Activity-matched"],
  },
  {
    id: "business-dashboard",
    icon: LayoutDashboard,
    title: "Business Dashboard",
    description: "For vets, clinics, groomers, trainers, shelters, and brands to manage profiles, bookings, leads, product listings, and analytics.",
    highlights: ["Profile management", "Booking system", "Lead tracking", "Analytics dashboard"],
  },
];

// ===== User Journey Steps =====
export interface JourneyStep {
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const journeySteps: JourneyStep[] = [
  { step: 1, title: "Create Account", description: "Sign up in seconds", icon: Users },
  { step: 2, title: "Add Pet Profile", description: "Enter your pet's details", icon: PawPrint },
  { step: 3, title: "Build Health Passport", description: "Upload records & history", icon: FileText },
  { step: 4, title: "Ask AI Assistant", description: "Get instant guidance", icon: Bot },
  { step: 5, title: "Consult a Vet", description: "Book verified consultation", icon: Stethoscope },
  { step: 6, title: "Shop Products", description: "Buy trusted essentials", icon: ShoppingBag },
  { step: 7, title: "Join Community", description: "Connect with pet parents", icon: MessageSquare },
  { step: 8, title: "Track Progress", description: "Monitor health over time", icon: TrendingUp },
];

// ===== App Preview Tabs =====
export interface AppPreviewTab {
  id: string;
  label: string;
  icon: LucideIcon;
  title: string;
  description: string;
  mockContent: {
    header: string;
    items: string[];
  };
}

export const appPreviewTabs: AppPreviewTab[] = [
  {
    id: "pet-profile",
    label: "Pet Profile",
    icon: PawPrint,
    title: "Meet Luna",
    description: "Complete pet profile with breed, age, weight, and personality traits.",
    mockContent: {
      header: "🐕 Luna — Golden Retriever",
      items: ["Age: 2 years 4 months", "Weight: 28 kg", "Vaccinations: Up to date", "Next checkup: July 15, 2026", "Activity level: High"],
    },
  },
  {
    id: "health-passport",
    label: "Health Passport",
    icon: FileText,
    title: "Health Records",
    description: "Complete vaccination and medical history at your fingertips.",
    mockContent: {
      header: "📋 Health Passport",
      items: ["✅ Rabies — June 2025", "✅ DHPP — March 2025", "✅ Bordetella — Jan 2025", "💊 Heartworm prevention — Monthly", "📄 Lab results — Normal"],
    },
  },
  {
    id: "vet-chat",
    label: "Vet Chat",
    icon: Video,
    title: "Vet Consultation",
    description: "Chat or video call with verified veterinarians.",
    mockContent: {
      header: "🩺 Dr. Rahman — Online",
      items: ["Specialization: Small Animals", "Rating: ⭐ 4.9 (230 reviews)", "Response time: ~5 min", "Consultation fee: ৳500", "Available now for chat"],
    },
  },
  {
    id: "marketplace",
    label: "Marketplace",
    icon: Store,
    title: "Shop Essentials",
    description: "Verified products with vet recommendations.",
    mockContent: {
      header: "🛒 Recommended for Luna",
      items: ["Royal Canin Golden Retriever — ৳3,200", "Joint supplement — ৳850", "Dental chew pack — ৳450", "Anti-tick collar — ৳1,200", "Grooming brush set — ৳680"],
    },
  },
  {
    id: "community",
    label: "Community",
    icon: MessageSquare,
    title: "Pet Community",
    description: "Connect with fellow pet parents and experts.",
    mockContent: {
      header: "🐾 Community Feed",
      items: ["🏠 Adoption: 3 kittens need home — Dhaka", "❓ Q: Best food for senior dogs?", "🩺 Dr. verified tip: Summer care guide", "📸 Luna's beach day — 42 likes", "🔍 Lost: Orange tabby — Gulshan"],
    },
  },
  {
    id: "emergency",
    label: "Emergency",
    icon: AlertTriangle,
    title: "Emergency Help",
    description: "Find nearby clinics and get first-aid guidance instantly.",
    mockContent: {
      header: "🚨 Emergency Support",
      items: ["📍 3 clinics within 2km", "☎️ Emergency hotline: 01XXX-XXXXXX", "🏥 Central Vet Clinic — Open 24/7", "📋 First aid: Choking guide", "🚑 Request emergency visit"],
    },
  },
];

// ===== Pet Owner Benefits =====
export const petOwnerBenefits: string[] = [
  "Save time finding reliable pet care information",
  "Reduce confusion about your pet's health needs",
  "Keep all records organized in one digital passport",
  "Access reliable, verified veterinary advice anytime",
  "Avoid unnecessary panic with AI-guided symptom triage",
  "Discover trusted products recommended by real vets",
  "Feel supported by a caring, moderated community",
];

// ===== Professional Types =====
export interface ProfessionalType {
  icon: LucideIcon;
  title: string;
  description: string;
  benefits: string[];
}

export const professionalTypes: ProfessionalType[] = [
  {
    icon: Stethoscope,
    title: "Veterinarians",
    description: "Expand your practice with digital consultations and better patient management.",
    benefits: ["Online consultations", "Patient records access", "Appointment management"],
  },
  {
    icon: Heart,
    title: "Clinics",
    description: "Get discovered by pet owners searching for trusted veterinary care nearby.",
    benefits: ["Clinic profile page", "Review management", "Online booking"],
  },
  {
    icon: Scissors,
    title: "Groomers",
    description: "Showcase your grooming services and build a loyal customer base.",
    benefits: ["Service listings", "Photo portfolio", "Booking system"],
  },
  {
    icon: GraduationCap,
    title: "Trainers",
    description: "Connect with pet owners looking for professional training support.",
    benefits: ["Training programs", "Progress tracking", "Client management"],
  },
  {
    icon: HeartHandshake,
    title: "Shelters",
    description: "List adoptable pets and reach caring families looking to adopt.",
    benefits: ["Adoption listings", "Donation support", "Volunteer coordination"],
  },
  {
    icon: Store,
    title: "Pet Shops",
    description: "Sell verified products to a targeted audience of pet owners.",
    benefits: ["Product listings", "Seller verification", "Order management"],
  },
  {
    icon: Star,
    title: "Brands",
    description: "Reach pet parents with your brand through a trusted marketplace.",
    benefits: ["Brand storefront", "Sponsored products", "Analytics & insights"],
  },
];

// ===== Marketplace Categories =====
export interface MarketplaceCategory {
  icon: LucideIcon;
  title: string;
  count: string;
}

export const marketplaceCategories: MarketplaceCategory[] = [
  { icon: Apple, title: "Food", count: "200+ products" },
  { icon: Syringe, title: "Medicine", count: "150+ products" },
  { icon: ShoppingBag, title: "Accessories", count: "300+ products" },
  { icon: Scissors, title: "Grooming", count: "120+ products" },
  { icon: Gamepad2, title: "Toys", count: "180+ products" },
  { icon: GraduationCap, title: "Training", count: "80+ services" },
  { icon: Home, title: "Boarding", count: "50+ facilities" },
  { icon: HeartHandshake, title: "Adoption", count: "100+ pets" },
];

// ===== Product Card Mockups =====
export interface ProductCard {
  name: string;
  price: string;
  badge: string;
  rating: number;
  reviews: number;
  category: string;
}

export const sampleProducts: ProductCard[] = [
  { name: "Royal Canin Adult Dog Food", price: "৳3,200", badge: "Vet Recommended", rating: 4.8, reviews: 124, category: "Food" },
  { name: "Premium Cat Scratching Post", price: "৳1,850", badge: "Best Seller", rating: 4.6, reviews: 89, category: "Accessories" },
  { name: "Organic Puppy Shampoo", price: "৳650", badge: "Verified Seller", rating: 4.7, reviews: 56, category: "Grooming" },
  { name: "Interactive Feather Toy", price: "৳380", badge: "Best for Kittens", rating: 4.9, reviews: 203, category: "Toys" },
];

// ===== Community Posts =====
export interface CommunityPost {
  type: "adoption" | "question" | "vet-answer" | "alert" | "review" | "story";
  author: string;
  badge?: string;
  content: string;
  engagement: string;
  time: string;
}

export const communityPosts: CommunityPost[] = [
  {
    type: "adoption",
    author: "Dhaka Rescue Network",
    badge: "Verified Shelter",
    content: "🏠 3 adorable kittens ready for adoption! All vaccinated and dewormed. Located in Dhanmondi.",
    engagement: "24 interested",
    time: "2h ago",
  },
  {
    type: "question",
    author: "Raihan M.",
    content: "My 6-month puppy refuses to eat dry food. Any tips from experienced pet parents?",
    engagement: "18 replies",
    time: "4h ago",
  },
  {
    type: "vet-answer",
    author: "Dr. Nusrat Jahan",
    badge: "Verified Veterinarian",
    content: "Try mixing a small amount of warm water or wet food with the kibble. Gradual transitions work best for puppies.",
    engagement: "42 helpful",
    time: "3h ago",
  },
  {
    type: "alert",
    author: "Sadia K.",
    content: "🔍 LOST: Orange tabby cat, last seen near Gulshan 2 circle. Please contact if found!",
    engagement: "67 shares",
    time: "1h ago",
  },
  {
    type: "review",
    author: "Tanzim A.",
    content: "Just tried the Royal Canin from PawSphere marketplace — genuine product, fast delivery! ⭐⭐⭐⭐⭐",
    engagement: "15 likes",
    time: "6h ago",
  },
  {
    type: "story",
    author: "Luna's Mom 🐕",
    content: "Luna's 2nd birthday today! From a tiny rescue pup to the happiest girl. Thank you PawSphere community! 🎂",
    engagement: "89 likes",
    time: "5h ago",
  },
];

// ===== Business Model =====
export interface RevenueStream {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const revenueStreams: RevenueStream[] = [
  {
    icon: DollarSign,
    title: "Premium Subscriptions",
    description: "Monthly plans for pet owners with advanced health tracking, AI recommendations, and priority support.",
  },
  {
    icon: Percent,
    title: "Marketplace Commission",
    description: "A small commission on each transaction through the verified marketplace, ensuring platform sustainability.",
  },
  {
    icon: Stethoscope,
    title: "Vet Consultation Fees",
    description: "Commission on each completed consultation, incentivizing quality vet participation.",
  },
  {
    icon: LayoutDashboard,
    title: "Partner Dashboards",
    description: "Premium business tools and dashboards for vets, clinics, groomers, trainers, and pet brands.",
  },
  {
    icon: BarChart3,
    title: "Data Insights",
    description: "Anonymized, ethical market insights for clinics and pet businesses to understand trends and demand.",
  },
];

// ===== Roadmap =====
export interface RoadmapPhase {
  phase: number;
  title: string;
  period: string;
  items: string[];
  status: "current" | "upcoming" | "future";
}

export const roadmapPhases: RoadmapPhase[] = [
  {
    phase: 1,
    title: "Foundation & Validation",
    period: "Q3–Q4 2026",
    items: ["Bangladesh MVP launch", "Early user onboarding", "Vet network building", "Community validation", "Core feature testing"],
    status: "current",
  },
  {
    phase: 2,
    title: "Growth & Partnerships",
    period: "Q1–Q2 2027",
    items: ["Marketplace partnerships", "Premium health tracking", "Clinic dashboard launch", "Expanded vet network", "Mobile app release"],
    status: "upcoming",
  },
  {
    phase: 3,
    title: "Regional Expansion",
    period: "Q3–Q4 2027",
    items: ["South Asian market entry", "Advanced AI personalization", "Business analytics suite", "API partnerships", "Franchise model exploration"],
    status: "future",
  },
  {
    phase: 4,
    title: "Global Ecosystem",
    period: "2028+",
    items: ["Global pet care platform", "Multi-language support", "International vet network", "Enterprise partnerships", "IoT pet device integrations"],
    status: "future",
  },
];

// ===== Pricing Tiers =====
export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
  badge?: string;
}

export const pricingTiers: PricingTier[] = [
  {
    name: "Free",
    price: "৳0",
    period: "forever",
    description: "Get started with essential pet care tools.",
    features: [
      "1 pet profile",
      "Basic health records",
      "Community access",
      "Marketplace browsing",
      "Emergency clinic finder",
    ],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    name: "Premium",
    price: "৳299",
    period: "/month",
    description: "Advanced care for dedicated pet parents.",
    features: [
      "Unlimited pet profiles",
      "Full Health Passport",
      "AI care recommendations",
      "Smart health reminders",
      "Priority vet booking",
      "Exclusive deals & discounts",
      "Priority support",
    ],
    cta: "Start Premium",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Pro / Partner",
    price: "৳999",
    period: "/month",
    description: "Built for veterinary and pet business professionals.",
    features: [
      "Professional profile & verification",
      "Booking & scheduling system",
      "Customer management dashboard",
      "Analytics & insights",
      "Marketplace listing tools",
      "Priority placement in search",
      "Dedicated account support",
    ],
    cta: "Become a Partner",
    highlighted: false,
  },
];

// ===== FAQ Items =====
export interface FAQItem {
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    question: "Is PawSphere only for Bangladesh?",
    answer: "PawSphere is launching first in Bangladesh as our home market, but the platform is designed for global scalability. We plan to expand across South Asia and beyond as we grow.",
  },
  {
    question: "Can I consult a verified veterinarian?",
    answer: "Yes! PawSphere connects you with verified, licensed veterinarians for chat and video consultations. All vets on our platform go through a verification process to ensure quality care.",
  },
  {
    question: "Does AI replace a veterinarian?",
    answer: "No. Our AI Pet Care Assistant provides basic guidance, symptom triage, and wellness tips only. It is not a substitute for professional veterinary care. For any health concerns, we always recommend consulting a licensed veterinarian.",
  },
  {
    question: "Can I store my pet's vaccination records?",
    answer: "Absolutely! The Digital Health Passport lets you store vaccination records, medication history, allergy information, vet visit notes, prescriptions, and more — all in one secure place.",
  },
  {
    question: "Can businesses join PawSphere?",
    answer: "Yes! Veterinarians, clinics, groomers, trainers, shelters, pet shops, and brands can all join PawSphere as partners to reach more customers, manage bookings, and grow their digital presence.",
  },
  {
    question: "Will PawSphere support adoption and rescue?",
    answer: "Yes! We have dedicated features for shelters and rescue organizations to list adoptable pets, coordinate with potential adopters, and raise awareness for animals in need.",
  },
  {
    question: "Is the marketplace verified?",
    answer: "All sellers on the PawSphere marketplace go through a verification process. Products marked as 'Vet Recommended' have been reviewed by veterinary professionals on our platform.",
  },
  {
    question: "When is the app launching?",
    answer: "We're currently building the MVP and onboarding early users. Join our waitlist to be among the first to experience PawSphere when we launch in Bangladesh.",
  },
];

// ===== Counter Stats =====
export interface CounterStat {
  label: string;
  value: number;
  suffix: string;
}

export const counterStats: CounterStat[] = [
  { label: "Waitlist Signups", value: 2847, suffix: "+" },
  { label: "Vets Onboarded", value: 126, suffix: "+" },
  { label: "Pet Profiles Created", value: 1583, suffix: "+" },
  { label: "Partner Businesses", value: 64, suffix: "+" },
];

// ===== AI Chat Demo Responses =====
export interface ChatMessage {
  question: string;
  answer: string;
}

export const aiChatResponses: ChatMessage[] = [
  {
    question: "My cat missed a vaccine. What should I do?",
    answer: "It's important to get your cat back on schedule. Contact your veterinarian to discuss which vaccines were missed and create a catch-up plan. Most vaccines can be administered after a delay, but timing matters. ⚠️ This is general guidance only — please consult a licensed veterinarian for your cat's specific needs.",
  },
  {
    question: "What food is good for a 3-month-old puppy?",
    answer: "At 3 months, puppies need high-quality puppy-specific food (not adult formula). Look for food labeled for 'growth' or 'puppies' with real meat as the first ingredient. Feed 3-4 small meals daily. Popular brands include Royal Canin Puppy and Hill's Science Diet Puppy. ⚠️ Consult your vet for breed-specific dietary recommendations.",
  },
  {
    question: "How do I find a vet near me?",
    answer: "With PawSphere, you'll be able to search for verified veterinarians and clinics near your location, view their profiles, read reviews, and book appointments directly. In the meantime, you can check local veterinary associations or ask for recommendations in our community section.",
  },
  {
    question: "My dog is vomiting. Is it urgent?",
    answer: "Occasional vomiting can be normal, but you should seek immediate veterinary care if: your dog vomits repeatedly, there's blood in the vomit, your dog appears lethargic or in pain, the vomiting is accompanied by diarrhea, or your dog may have ingested something toxic. 🚨 When in doubt, always err on the side of caution and contact a veterinarian or emergency clinic immediately.",
  },
];

// ===== Navigation Links =====
export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Problem", href: "#problem" },
  { label: "Solution", href: "#solution" },
  { label: "Features", href: "#features" },
  { label: "For Pet Owners", href: "#for-owners" },
  { label: "For Professionals", href: "#for-professionals" },
  { label: "Marketplace", href: "#marketplace" },
  { label: "Community", href: "#community" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

// ===== Footer Links =====
export const footerLinks = {
  platform: [
    { label: "Features", href: "#features" },
    { label: "Marketplace", href: "#marketplace" },
    { label: "Community", href: "#community" },
    { label: "Pricing", href: "#pricing" },
    { label: "Download App", href: "#waitlist" },
  ],
  forBusiness: [
    { label: "For Veterinarians", href: "#for-professionals" },
    { label: "For Clinics", href: "#for-professionals" },
    { label: "For Pet Shops", href: "#for-professionals" },
    { label: "Partner Program", href: "#for-professionals" },
    { label: "Business Dashboard", href: "#for-professionals" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "DMCA", href: "#" },
  ],
};

// ===== Form Options =====
export const userTypes = ["Pet Owner", "Veterinarian", "Pet Business", "Shelter", "Investor", "Other"];
export const petTypes = ["Dog", "Cat", "Bird", "Rabbit", "Fish", "Other"];
export const mainProblems = [
  "Vet access",
  "Health records",
  "Shopping",
  "Emergency",
  "Community",
  "Business growth",
  "Other",
];
