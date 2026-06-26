# FLUX — Enterprise AI Automation Platform

> "Where AI Workflows Flow Naturally."

FLUX is a production-ready, high-fidelity enterprise landing page and interactive platform showcase built for high-throughput engineering teams. It demonstrates a state-isolated pricing engine, complex interactive layouts, custom GPU-accelerated motion systems, and staff-level accessibility and SEO integrations.

---

## 🛠️ Tech Stack

- **Core Framework**: React 19 (TypeScript)
- **Build Tooling**: Vite 8 (Ultra-fast Hot Module Replacement)
- **Styling Engine**: Pure Semantic Vanilla CSS (Zero-dependency layout)
- **Icon Library**: Lucide React
- **Runtime Environment**: Node.js & npm

---

## 🏗️ Architecture & Component Design

The application is structured to follow strict modular separation of concerns. All styles are decoupled into custom design tokens in a central sheet, and component logic is isolated:

```text
src/
├── assets/         # Main logos & static SVG icons
├── components/     # Focus-isolated React UI components
│   ├── BusinessProblems.tsx       # Interactive problem-to-solution cards
│   ├── DashboardShowcase.tsx      # Real-time console mock and SVG graph flow
│   ├── FAQ.tsx                    # WCAG-compliant collapsible Q&A
│   ├── FeatureShowcase.tsx        # Responsive bento-to-accordion layout
│   ├── FinalCTA.tsx               # RAF-throttled magnetic registration trigger
│   ├── Footer.tsx                 # Spaced footer with company links & SVGs
│   ├── Hero.tsx                   # Fluid typography, drifting blurs & floating stats
│   ├── Navbar.tsx                 # Sticky navigation and active scroll intersection
│   ├── PricingEngine.tsx          # Pub-sub decoupled pricing selector
│   ├── Testimonials.tsx           # Customer review grid with glow backdrops
│   ├── TrustedCompanies.tsx       # Hardware-accelerated infinite marquee
│   └── WorkflowVisualization.tsx  # Scroll-reveal execution timeline
├── data/           # Pricing matrix configuration database
├── hooks/          # Custom hooks (IntersectionObserver, Resize listener)
├── types/          # Strict TypeScript interface declarations
├── index.css       # Core design tokens, layouts, and animations
└── main.tsx        # React mounting entry point
```

---

## 🚀 Key Technical Implementation Details

### 1. State-Isolated Pricing Engine (Pub-Sub Architecture)
- Swapped React Context state for a decoupled, vanilla `PricingStore` publisher-subscriber model class.
- Click events update variables (`currency`, `billingPeriod`) and manually mutate button active attributes inside selectors via `useRef`, completely bypassing React re-render cycles.
- Only the individual `<PriceText>` labels subscribe to the store, guaranteeing that updates to plans or periods trigger **zero** re-renders in parent panels, selectors, or adjacent cards.

### 2. Bento Grid to Mobile Accordion Flawless Sync
- Renders a multi-span Bento Grid layout on desktop resolutions and folds into a collapsible accordion on mobile viewports (`<768px`).
- Preserves the active feature index (`activeIndex`) across resize events by maintaining state within the parent container context.

### 3. GPU-Accelerated CSS Motion
- **Backdrop Blurs**: Drifting liquid blur circles breathe and translate organically in the background via CSS scale/translate keyframes.
- **Out-of-Sync floats**: Floating stats panels in the Hero float on decoupled X, Y, and rotation timelines.
- **SVG Data flows**: Dashed path connection lines animate continuously using `stroke-dashoffset` translation loops.
- Pulsing circular rings scale out dynamically behind active graph nodes using CSS SVG properties.

---

## 📈 Performance, Accessibility & SEO Metrics

### Performance (Target: 95+)
- Compiles in under **150ms** and compiles into minimal vendor chunks.
- Avoids large motion frameworks (like GSAP or Framer-Motion) to minimize main-thread execution time.
- Implemented `requestAnimationFrame` coordinate throttling on mouse move hover listeners inside the final CTA magnetic button.

### Accessibility (Target: 100)
- **bypass navigation skip-link**: keyboard bypass link is placed at the top of the body tree, allowing screen-readers to bypass menus.
- **ARIA Specifications**: declared `role="radiogroup"`, `role="radio"`, `role="tablist"`, `role="tab"`, and `role="tabpanel"` across menus, accordions, and selectors.
- Telemetry logs inside the dashboard cluster declare `aria-live="polite"` and `aria-atomic="false"` for announcements.

### SEO (Target: 100)
- Configured programmatic metadata, OpenGraph cards, Twitter cards, and canonical links inside `index.html`.
- Placed crawler directive `robots.txt` and domain index schema mappings `sitemap.xml` inside the distribution assets root folder.
- Embedded double-nested JSON-LD structured schemas (`SoftwareApplication` and `FAQPage`) to facilitate rich snippets in search result layouts.

---

## 💻 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### Setup & Installation
1. Install project dependencies:
   ```bash
   npm install
   ```
2. Launch the local development preview server:
   ```bash
   npm run dev
   ```
3. Compile the production bundle assets:
   ```bash
   npm run build
   ```
4. Preview the compiled production build locally:
   ```bash
   npm run preview
   ```

---

## 📄 License & Credits
Developed and engineered by **Sharique**. All rights reserved.
