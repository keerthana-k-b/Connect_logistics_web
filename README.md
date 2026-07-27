# Connect Logistics Dubai — Enterprise Website Platform

Welcome to the official **Connect Logistics Dubai** enterprise web application repository. This platform is built as a pure static HTML5/CSS3/JavaScript website engineered for global logistics leadership, performance, accessibility, and modular reusability.

---

## 📁 Enterprise Project Architecture

```
D:\connect_logistics\
│
├── index.html                           # Enterprise Homepage
├── about.html                           # Company Overview & Enterprise Statistics
├── services.html                        # Central Service Matrix Hub
├── industries.html                     # Specialized Industry Verticals
├── global-network.html                 # Trade Corridors & Global Network Hubs
├── tracking.html                       # Control Tower Live Shipment Tracking
├── request-quote.html                  # Multi-Step Freight Quote Generator
├── contact.html                        # Dubai HQ & GCC Contact Directory
│
├── services/                            # Sub-Service Detail Pages
│   ├── air-freight.html                 # Air Freight Solutions
│   ├── ocean-freight.html               # Ocean Cargo & Container Management
│   ├── road-freight.html                # GCC Cross-Border Land Transport
│   ├── warehousing.html                 # Free Zone Warehousing & Fulfillment
│   ├── customs-clearance.html           # Dubai Customs Brokerage & Compliance
│   └── supply-chain.html                # 4PL Supply Chain Control Tower
│
├── assets/                              # Central Shared Assets
│   ├── css/
│   │   ├── main.css                    # Design Tokens, Typography & Base Resets
│   │   ├── components.css              # Buttons, Cards, Header, Footer, Stepper, Accordion
│   │   ├── utilities.css               # Containers, Shadows & Glassmorphism
│   │   └── responsive.css              # Viewport & Breakpoint Overrides
│   ├── js/
│   │   ├── main.js                     # Application Bootstrap & Initializer
│   │   ├── navigation.js              # Sticky Navigation & Mobile Drawer
│   │   ├── animations.js              # Scroll Reveal IntersectionObserver
│   │   ├── tracking.js                # Live Tracking Query Logic
│   │   ├── forms.js                   # Quote Form Stepper & Validation
│   │   └── faq.js                     # Accordion Behavior
│   ├── images/                         # Categorized Asset Directories
│   │   ├── hero/
│   │   ├── services/
│   │   ├── industries/
│   │   ├── backgrounds/
│   │   ├── partners/
│   │   ├── certifications/
│   │   └── logos/
│   ├── icons/
│   └── fonts/
│
├── global_logic_system/
│   └── DESIGN.md                       # Single Source of Truth Design System Tokens
│
└── README.md                           # Enterprise Technical Documentation
```

---

## 🎨 Design System Summary (`global_logic_system/DESIGN.md`)

- **Primary Color:** Professional Blue (`#004ccd` / `#0f62fe`)
- **Background:** Crisp Soft Surface (`#f7f9fb`)
- **Typography:** **Manrope** for authoritative headlines, **Inter** for dense freight data & UI copy
- **Elevation:** Soft enterprise shadows (`0px 4px 20px rgba(15, 23, 42, 0.05)`)
- **Radius:** Standardized 12px (0.75rem) to 16px (1.0rem) rounded corners

---

## 🚀 Key Features

1. **Pure Static Architecture:** Zero framework bloat (HTML5/CSS3/Vanilla JS) — fast load times without NPM dependencies.
2. **Unified Enterprise Branding:** Synchronized Header, Footer, Button System, Cards, and Forms across all 14 pages.
3. **Multi-Step Quote Generator:** Stepper calculation form on `request-quote.html`.
4. **Live Shipment Tracking Tower:** Real-time container & AWB status updates on `tracking.html`.
