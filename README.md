# PawSphere — Premium Pet Care Ecosystem Landing Website

An all-in-one pet care ecosystem landing page, pitch website, and validation tool designed to bring fragmented pet care services together. Specifically optimized for the Bangladesh market, with global scaling in mind.

## 🚀 Live Demo & Development Server
The development server is currently configured and running. You can open it in your browser:
- **Local URL**: [http://localhost:3000](http://localhost:3000)

---

## 🛠️ Technology Stack
- **Framework**: Next.js 15 (App Router, React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (inline theme parameters, customized for premium healthcare aesthetics)
- **Animations**: Framer Motion (premium entering and scroll-reveal transitions)
- **Icons**: Lucide React
- **Validation & Storage**: Custom localStorage waitlist capture with clear comments for future backend integrations.

---

## 🎨 Visual System & Aesthetics
- **Teal / Deep Forest Green (`#0D6E6E`)**: Represents trust, healthcare, and authority.
- **Coral / Warm Orange (`#FF6B4A`)**: Represents action, friendliness, and warmth.
- **Cream (`#FFF8F0`)**: Premium light background matching warm organic tones.
- **Navy (`#1B2A4A`)**: Deep high-contrast text styling for premium readability.
- **Glassmorphism (`.glass`, `.glass-strong`)**: Used on the sticky header navbar and modal overlays.
- **Micro-Animations**: Hover states, interactive ecosystem circular layout, phone mockup screen selectors, and smooth FAQ accordions.

---

## 📁 Project Structure
- `src/app/` — Next.js routing, styling configuration, and global HTML layouts.
  - [layout.tsx](file:///c:/Users/USERAS/pawsphere/src/app/layout.tsx) — Unified SEO tag optimization and fonts integration (Manrope + Inter).
  - [globals.css](file:///c:/Users/USERAS/pawsphere/src/app/globals.css) — Custom theme tokens, keyframes, scrollbar aesthetics, and focus markers.
  - [page.tsx](file:///c:/Users/USERAS/pawsphere/src/app/page.tsx) — Main landing assembly containing the 18 sections.
- `src/components/` — Global UI and page component sections.
  - [Navbar.tsx](file:///c:/Users/USERAS/pawsphere/src/components/Navbar.tsx) — Sticky header with toggleable dark/light themes and hamburger controls.
  - [Footer.tsx](file:///c:/Users/USERAS/pawsphere/src/components/Footer.tsx) — Bottom links, legal pages, newsletter trigger, and email anchor.
  - [AIChatWidget.tsx](file:///c:/Users/USERAS/pawsphere/src/components/AIChatWidget.tsx) — Floating chat helper with wellness triaging simulation and safety disclaimers.
  - `sections/` — Grid, cards, timeline, and interactive pages.
    - [HeroSection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/HeroSection.tsx) — Large headings, primary/secondary CTAs, trust badges, phone visual, and scroll counter metrics.
    - [ProblemSection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/ProblemSection.tsx) — 5 problem cards highlighting fragmentation.
    - [MarketPainSection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/MarketPainSection.tsx) — "Why Now?" data stats and research citations.
    - [SolutionSection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/SolutionSection.tsx) — Ecosystem circular orbit diagram representation.
    - [FeaturesSection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/FeaturesSection.tsx) — Detailed cards with selector side controls.
    - [UserJourneySection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/UserJourneySection.tsx) — Step-by-step account progression maps.
    - [AppPreviewSection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/AppPreviewSection.tsx) — Interactive tabs updating phone mockup display.
    - [ForOwnersSection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/ForOwnersSection.tsx) — Checklist benefits list for pet parents.
    - [ForProfessionalsSection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/ForProfessionalsSection.tsx) — Partnership benefits outline for vets and pet businesses.
    - [MarketplaceSection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/MarketplaceSection.tsx) — Category buttons and product mockup cards.
    - [CommunitySection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/CommunitySection.tsx) — Adoption and vet response feed boards.
    - [BusinessModelSection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/BusinessModelSection.tsx)Monetization channels overview.
    - [RoadmapSection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/RoadmapSection.tsx)Timeline roadmap from MVP to Global.
    - [PricingSection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/PricingSection.tsx)Free, Premium, and Pro partner options.
    - [WaitlistSection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/WaitlistSection.tsx)Capture form and success modal popups.
    - [FAQSection.tsx](file:///c:/Users/USERAS/pawsphere/src/components/sections/FAQSection.tsx)Accordion panels for frequently asked questions.
- `src/lib/`
  - [data.ts](file:///c:/Users/USERAS/pawsphere/src/lib/data.ts) — Unified dictionary constants for copywriting.
  - [utils.ts](file:///c:/Users/USERAS/pawsphere/src/lib/utils.ts) — LocalStorage validators and API integration pointers.

---

## 📈 Integration with Backend (e.g. Supabase, Firebase)
For future scaling, replace the helper methods in `src/lib/utils.ts` with API calls:
```typescript
// Example Supabase integration snippet in src/lib/utils.ts
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function saveWaitlistEntry(entry) {
  const { data, error } = await supabase
    .from('waitlist')
    .insert([entry])
  if (error) throw error;
  return data;
}
```
All UI elements are equipped with unique accessibility IDs (`id`) to allow end-to-end testing (Cypress, Playwright).

---

## 💻 Running the Project Manually
If you ever need to stop and restart the development server manually, navigate to the `pawsphere` directory and run:
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Compile production build
npm run build
```
The server will bind to port `3000` (or the next available port) by default.
