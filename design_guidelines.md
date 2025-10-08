# Design Guidelines: Nuance ADU Platform MVP

## Design Approach

**Framework**: Reference-Based Design combining elements from successful proptech and fintech platforms
- **Airbnb**: Card-based plan browsing, clean visual hierarchy, trust indicators
- **Stripe**: Payment clarity, transparent pricing breakdowns, professional polish
- **Zillow/Redfin**: Property data presentation, map integration, information density
- **Better.com**: Financial transparency, progress tracking, conversion-focused flows

**Design Principles**:
1. **Trust First**: Every interaction reinforces credibility for high-stakes financial decisions
2. **Transparent Complexity**: Make complex zoning/financial data digestible without oversimplification
3. **Progressive Disclosure**: Surface essentials first, details on demand
4. **Speed Perception**: Instant feedback during all API operations

---

## Core Design Elements

### A. Color Palette

**Light Mode**:
- **Primary**: 217 91% 25% (Deep professional blue - trust and stability)
- **Primary Hover**: 217 91% 20%
- **Accent**: 168 76% 42% (Teal - progress, growth, construction)
- **Success**: 142 71% 45% (Green - feasibility approved)
- **Warning**: 38 92% 50% (Amber - maybe/pending states)
- **Error**: 0 84% 60% (Red - not feasible)
- **Neutral Base**: 220 13% 96% (Soft off-white background)
- **Surface**: 0 0% 100% (Cards, elevated content)
- **Text Primary**: 220 9% 15%
- **Text Secondary**: 220 9% 46%
- **Border**: 220 13% 91%

**Dark Mode**:
- **Primary**: 217 91% 65%
- **Accent**: 168 76% 52%
- **Background**: 220 13% 9%
- **Surface**: 220 13% 13%
- **Text Primary**: 0 0% 98%
- **Border**: 220 13% 20%

### B. Typography

**Font Stack**:
- **Headings**: Inter (via Google Fonts) - weights 600, 700, 800
- **Body**: Inter - weights 400, 500, 600
- **Numbers/Data**: Tabular numerals variant for alignment

**Scale**:
- **Hero H1**: text-5xl md:text-6xl lg:text-7xl font-bold
- **Section H2**: text-3xl md:text-4xl font-bold
- **Card H3**: text-xl md:text-2xl font-semibold
- **Body**: text-base leading-relaxed
- **Small/Meta**: text-sm text-secondary
- **Financial Data**: text-2xl md:text-3xl font-bold (tabular-nums)

### C. Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- **Component padding**: p-4 to p-8
- **Section spacing**: py-16 md:py-24 lg:py-32
- **Card gaps**: gap-4 to gap-8
- **Form fields**: space-y-4

**Grid System**:
- **Container**: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
- **Plan catalog**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- **Feature sections**: grid-cols-1 lg:grid-cols-2
- **Dashboard**: grid-cols-1 lg:grid-cols-3 (sidebar + main content + activity)

### D. Component Library

**Navigation**:
- Sticky header with logo, main nav, and CTA (Login/Get Started)
- Mobile: Hamburger menu with slide-out drawer
- Progress stepper for multi-step flows (Address → Plans → Quote → Payment)

**Cards**:
- ADU Plan Cards: Image top, title, specs (sqft/beds), price range, "View Details" button
- Builder Cards: Profile photo, name, license badge, star rating, project count, location
- Quote Breakdown Cards: Line items with icons, subtotals, clear total with emphasis

**Forms**:
- Address input with autocomplete and validation
- Filters: Checkbox groups with counts, range sliders for price
- Payment form: Stripe Elements with floating labels
- All inputs: Proper focus states, error messaging inline

**Data Display**:
- Feasibility Results: Large status badge (✓/✗/⚠), zoning details in expandable sections
- Quote Table: Itemized rows, right-aligned numbers, bold total row with background tint
- Financial Calculator: Slider inputs with live-updating monthly estimates

**Buttons**:
- Primary: Solid primary color, white text, hover lift, shadow
- Secondary: Outline, primary border/text
- Ghost: Transparent, hover background tint
- On images: Blurred background (backdrop-blur-sm bg-white/10)

**Status Indicators**:
- Badges: Pill-shaped, color-coded (success/warning/error)
- Progress bars: Thin, animated, accent color
- Loading states: Skeleton screens for data fetching

**Trust Elements**:
- Security badges near payment forms
- Builder verification checkmarks
- "Vetted by Nuance" labels
- Customer review stars and counts

### E. Animations

Use **sparingly** and purposefully:
- Fade-in on scroll for section reveals (once)
- Loading spinners for API calls
- Smooth transitions for tab/accordion content
- Hover lift on interactive cards (translate-y-1)
- NO gratuitous parallax or scroll-jacking

---

## Page-Specific Guidelines

### Landing Page
**Hero Section**: 
- Full-width, gradient background (primary to primary-dark)
- Large heading: "Build Your Dream ADU" + subheading
- Address input form prominently centered
- Trust indicators below: "15,000+ ADUs built" + builder logos

**Sections** (5-7 total):
1. How It Works (3-step visual timeline)
2. Featured ADU Plans (3-card grid preview)
3. Why Homeowners Choose Us (icon grid: instant quotes, vetted builders, transparent pricing)
4. Builder Network showcase
5. Testimonials (2-column with photos)
6. Final CTA (split: form left, benefits list right)

### Plan Catalog
- Filter sidebar (left, sticky)
- Grid of plan cards with hover effects
- Quick view modal for plan details
- "Get Quote" CTA on each card

### Quote Page
- Summary card (sticky right on desktop)
- Breakdown table (left/full-width mobile)
- Financing options below
- Dual CTA: "Download PDF" + "Pay Deposit"

### Dashboard
- 3-column layout: Sidebar nav, main content, activity feed
- Status cards at top (project phase, next steps)
- Tabs for: Overview, Payments, Messages, Documents

---

## Images

**Hero Image**: YES - Use high-quality modern ADU exterior (backyard cottage, warm lighting, welcoming)
- Placement: Background with gradient overlay
- Alternative: Split hero with image right, content left

**Plan Catalog**: Each plan requires 2-3 images (exterior render, floor plan, interior render)

**Builder Profiles**: Headshot photos + project portfolio images

**Trust Section**: Logo wall of partner builders (grayscale, hover color)

**No images needed**: Forms, data tables, dashboard widgets (use illustrations/icons instead)

---

## Mobile Responsiveness

- Single column layouts on mobile
- Sticky CTAs at bottom on mobile
- Collapsible filters (drawer)
- Touch-friendly tap targets (min 44px)
- Simplified navigation (hamburger)