# 🌯 California Burrito - Business Analytics Dashboard

An executive-level, web-based analytics dashboard built for **California Burrito** (analyzing the **Burger Town** brand dataset of **300,000 line items** across 6 Bangalore outlets over 1 full year).

---

## 🚀 Live Demo & Repository
- **Live Production URL**: [https://california-burrito-analytics.vercel.app](https://california-burrito-analytics.vercel.app)
- **Public GitHub Repository**: [https://github.com/Ub-Codes-1cr/california-burrito-analytics](https://github.com/Ub-Codes-1cr/california-burrito-analytics)

---

## 📌 Executive Summary & Key Highlights
- **Dataset Size**: 300,000 sales line items (~110,478 distinct bills/orders).
- **Date Range**: June 17, 2025 – June 16, 2026.
- **Outlets Covered**: HSR Layout, Koramangala, Indiranagar, JP Nagar, MG Road, Whitefield.
- **Menu Categories**: Burgers, Combos, Sides, Drinks, Wraps, Desserts, Extras.
- **Fulfillment & Payment Channels**: Dine-In, Takeaway, Delivery | Cash/Card/Coupon, SwiggyPay, ZomatoPay, Dineout.

---

## 🛠️ Tech Stack & Architecture Decisions

### 1. Data Ingestion & Storage Architecture (ETL Pipeline + SQLite Database)
- **Challenge**: Parsing a raw Excel file of 300,000 records on every web request causes high latency and memory bloat.
- **Solution**: We created a Python-based ETL pipeline (`scripts/etl.py`):
  1. Cleaned raw line items and computed line item revenue (`Price * Quantity`).
  2. Built an indexed **SQLite Database (`analytics.db`)** with composite indexes on `Order_Datetime`, `Outlet_Name`, `Group`, `Order_Type`, `Settlement`, and `BillNo`.
  3. Precomputed a fast JSON summary (`summary.json`) for zero-latency initial page loads (<10ms).
  4. Executed dynamic SQL queries with parameterized filters when user filters by date, outlet, or category.

### 2. Frontend Framework & Design System
- **Framework**: **Next.js 14 (App Router)** with **TypeScript**.
- **Styling & Aesthetics**: Tailwind CSS with custom glassmorphism design system, dark mode executive theme, micro-animations, and curated color swatches.
- **Visualizations**: **Recharts** interactive charting library:
  - Daily Revenue & Order Volume Trends (Area Chart)
  - Outlet Revenue Breakdown (Bar Chart)
  - Category Revenue Share (Horizontal Bar Chart)
  - Top 10 Best Seller Items (Ranked Leaderboard)
  - Fulfillment & Payment Channel Mix (Donut Charts)
  - 24-Hour Peak Hourly Heatmap (Operational Bar Chart)

### 3. Bonus Features Included
- 🤖 **AI-Powered Automated Insights Engine**: Dynamically analyzes dataset anomalies, identifies top performing outlets, highlights peak operating hours for kitchen staffing, and points out lagging locations.
- 📊 **1-Click CSV Data Export**: Download executive summary CSV files directly from filtered views.
- ⚡ **Multi-Dimensional Dynamic Filtering**: Live updates across all KPIs and charts when changing Outlet, Food Group, Order Type, Settlement Channel, or Date Range.
- 📱 **Fully Responsive Layout**: Designed for seamless viewing across Desktop, Tablet, and Mobile screens.

---

## 🚶 App Walkthrough

### 1. Login Page (`/login`)
- **Slow marquee ticker**: The top banner scrolls at a kid-friendly, easy-to-read pace (~100 seconds per cycle) so every message is readable on mobile and desktop.
- **Fixed header**: The marquee and mini nav bar stay pinned at the top — they no longer scroll away when interacting on mobile.
- **No-scroll mobile layout**: The login page fits within one screen height (`100dvh`) on phones — no vertical scrolling needed to reach the sign-in button.
- **Demo login**: Credentials are pre-filled. Click **"Just press me"** to enter the dashboard instantly.
- **Taco footer**: A fun bottom banner reads *"I love taco · California Burrito tacos are elite · I want to eat taco daily"* — because even analysts deserve a sense of humor 🌮

### 2. Dashboard (`/dashboard`)
- **KPI cards** at the top show total revenue, orders, AOV, and items sold.
- **Filter bar** lets you slice by outlet, category, order type, settlement channel, and date range — all charts update live.
- **14 Recharts visualizations** including daily trends, outlet breakdown, category share, top sellers, payment mix, and hourly heatmap.
- **BurritoGPT** — voice-enabled AI chatbot for natural-language analytics questions.
- **What-If Simulator** — adjust variables to forecast revenue impact.
- **CSV export** — download filtered data in one click.

### 3. Profile Page (`/profile`)
- View your session username and toggle light/dark theme.
- Quick links back to dashboard or logout.

### Quick Start Flow
```
Open /login → Click "Just press me" → Explore dashboard → Ask BurritoGPT → Export CSV → Profile → Logout
```

---

## ⚙️ Setup & Local Running Instructions

### Prerequisites
- Node.js 18+ installed
- Python 3.10+ installed

### Step-by-Step Local Setup

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/your-username/california-burrito-assessment.git
   cd california-burrito-assessment
   ```

2. **Install Node Dependencies**:
   ```bash
   npm install
   ```

3. **Run Data ETL Pipeline (Optional if `analytics.db` exists)**:
   ```bash
   python scripts/etl.py
   ```

4. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

---

## 💡 Key Trade-offs & Assumptions

1. **Database vs. In-Memory Aggregation**:
   - *Trade-off*: We used a dual approach — pre-computed JSON summaries for default page loads + indexed SQLite for filtered queries. This provides maximum speed on edge/serverless platforms like Vercel.
2. **Line Revenue Calculation**:
   - *Assumption*: Line item revenue is calculated as `Price * Quantity`. Order-level revenue is aggregated by grouping distinct `BillNo` entries.

---

## 📂 Project Structure
```
├── data.xlsx                 # Raw assessment dataset (300k rows)
├── analytics.db              # Indexed SQLite database
├── summary.json              # Fast precomputed analytics summary
├── scripts/
│   └── etl.py                # Python ETL script
├── src/
│   ├── app/
│   │   ├── api/analytics/    # Dynamic SQL query route
│   │   ├── page.tsx          # Main dashboard container
│   │   └── layout.tsx        # Global layout & metadata
│   └── components/
│       ├── KPICards.tsx      # Executive stat tiles
│       ├── FilterBar.tsx     # Dynamic filter controls
│       ├── Charts.tsx        # Recharts visualizations
│       └── AIInsights.tsx    # AI insights card engine
└── README.md                 # Technical documentation
```

<!-- UB-MONEY-PLAN-2027 -->
## 25 Money-Making Improvements (2027)

*Tailored to `california-burrito-analytics` from its repository inventory (next, node, tracker). Static hosting via Freebuff + Cloudflare Pages; payments via Stripe/Lemon Squeezy + Cloudflare Workers.*

1. **Positioning** - Write a single paid-grade positioning line for `california-burrito-analytics` that names the buyer, the exact outcome, and why the TypeScript implementation beats a generic alternative; put it in the README hero and the Freebuff landing page above the fold. **Specific angle:** TypeScript codebase with 53 tracked files (.png (16), .tsx (14), .svg (5)) on `master`.
2. **Offer ladder** - Define a free tier plus a paid Pro tier for `california-burrito-analytics` using its existing 53-file scope: free = core local use, Pro = exports/cloud sync/team seats; document the exact boundary in a pricing table. **Specific angle:** entry/config files already present: README.md, next.config.ts, package.json.
3. **Pricing page** - Ship a static `/pricing.html` on Freebuff/Cloudflare with 3 plans (Free, Pro, Team) and annual discount, linked from the `california-burrito-analytics` README and app menu; use real numbers, not 'contact us'. **Specific angle:** npm scripts defined: build, dev, start.
4. **Payments** - Connect Stripe Checkout or Lemon Squeezy to `california-burrito-analytics` and sell a single `Pro` product + a yearly subscription; keep all payment logic serverless (Cloudflare Worker) so there is no server to maintain. **Specific angle:** dependencies include better-sqlite3, clsx, lucide-react, next.
5. **License keys** - Add offline-friendly license key validation for `california-burrito-analytics` using signed tokens in a Worker + KV, with a 7-day trial and clear restore-purchase flow by email. **Specific angle:** 21 image asset(s) ready for product shots/OG cards.
6. **Freebuff + Cloudflare** - Deploy the static front end of `california-burrito-analytics` via Freebuff with Cloudflare Pages DNS, enable HTTPS/HTTP3, set `_redirects` for SPA routes, and put the live URL in the GitHub homepage field. **Specific angle:** homepage currently set to https://california-burrito-analytics.vercel.app.
7. **Serverless backend** - Move any stateful feature of `california-burrito-analytics` to Cloudflare Workers + KV/D1/R2 (or Supabase free tier) so sync, history, and uploads work without renting a VPS. **Specific angle:** README exists and can host the offer + install path.
8. **SEO** - Add unique `<title>`, meta description, Open Graph image, canonical URL, `sitemap.xml`, `robots.txt`, and JSON-LD SoftwareApplication schema to `california-burrito-analytics`'s hosted page. **Specific angle:** no GitHub Actions workflow detected yet.
9. **Lead capture** - Place an email waitlist / 'get the Pro update' form on `california-burrito-analytics`'s landing page backed by a Cloudflare Worker + Resend (or Buttondown), and confirm opt-in in the README. **Specific angle:** no dedicated test folder detected yet.
10. **Analytics** - Add privacy-first Cloudflare Web Analytics or Plausible to `california-burrito-analytics` (no cookie banner, no GA), and track only 3 events: landing view, signup, checkout start. **Specific angle:** no `.env.example` detected yet.
11. **First-60-seconds win** - Build an interactive or one-click demo for `california-burrito-analytics` that shows the core payoff within 60 seconds, reusing existing 21 asset(s)/config instead of a README-only description. **Specific angle:** 6 external URL reference(s) to audit for privacy/telemetry.
12. **Visual proof** - Record a 30-45 second silent screen capture of `california-burrito-analytics` in action, convert to WebP/GIF, and embed it in the README and Freebuff hero; add 3 annotated screenshots of the paid feature. **Specific angle:** none license, public visibility, ~16.7 KB repo size.
13. **Docs & quickstart** - Add `docs/quickstart.md`, `docs/features.md`, and `docs/faq.md` for `california-burrito-analytics` with copy-paste commands for TypeScript; answer the top 5 pre-purchase objections inside the FAQ. **Specific angle:** tracker data is valuable for exportable reports, reminders, and team dashboards.
14. **Trust & legal** - Publish `PRIVACY.md`, `TERMS.md`, and a 14-day refund note for `california-burrito-analytics`; state explicitly what data stays local (important for public repos) and what, if anything, leaves the browser. **Specific angle:** TypeScript codebase with 53 tracked files (.png (16), .tsx (14), .svg (5)) on `master`.
15. **Accessibility** - Audit `california-burrito-analytics` for keyboard navigation, focus rings, contrast, ARIA labels, and reduced-motion support; fix the top 5 issues and claim WCAG 2.1 AA readiness on the landing page. **Specific angle:** entry/config files already present: README.md, next.config.ts, package.json.
16. **Performance** - Set a budget for `california-burrito-analytics`: <150 KB initial JS/CSS, WebP images, lazy-loaded routes, Cloudflare cache rules; measure with Lighthouse and publish the score in the README. **Specific angle:** npm scripts defined: build, dev, start.
17. **Reliability** - Add explicit empty/error/offline states to `california-burrito-analytics` (especially around failed third-party requests), plus a 'reset to defaults' action so a bad config never strands a paying user. **Specific angle:** dependencies include better-sqlite3, clsx, lucide-react, next.
18. **Security hygiene** - Audit `california-burrito-analytics` for hardcoded secrets, unsafe external URLs (6 URL reference(s) found), CSP headers on Cloudflare, and `npm audit`/`pip-audit`; add `.env.example` if missing. **Specific angle:** 21 image asset(s) ready for product shots/OG cards.
19. **CI/CD** - Add `.github/workflows/deploy.yml` for `california-burrito-analytics` that lints/tests on PR and deploys the static build to Freebuff/Cloudflare Pages on push to `master`. **Specific angle:** homepage currently set to https://california-burrito-analytics.vercel.app.
20. **Tests** - Add an automated smoke test for the money path of `california-burrito-analytics`: app loads, core action succeeds, pricing/CTA renders, checkout link resolves; gate releases on it. **Specific angle:** README exists and can host the offer + install path.
21. **Changelog** - Maintain `CHANGELOG.md` for `california-burrito-analytics` with dated 'Pro feature shipped' entries; turn the 0 open issue(s) into public roadmap cards so buyers see momentum. **Specific angle:** no GitHub Actions workflow detected yet.
22. **Support** - Add GitHub issue templates (bug / feature / billing) and a support email/FAQ link for `california-burrito-analytics`; publish an SLA expectation ('reply within 48h') to justify a paid tier. **Specific angle:** no dedicated test folder detected yet.
23. **Upsell** - Design one high-margin add-on for `california-burrito-analytics`: paid templates, team seats, priority support, or a done-for-you setup call; surface it only after the user's first successful result. **Specific angle:** no `.env.example` detected yet.
24. **Distribution** - List `california-burrito-analytics` on Product Hunt, GitHub Topics, Indie Hackers, AlternativeTo, and relevant niche directories; write one launch post tied to the Freebuff live URL and the TypeScript stack. **Specific angle:** 6 external URL reference(s) to audit for privacy/telemetry.
25. **30-day revenue test** - Run a 30-day experiment for `california-burrito-analytics`: target 100 landing visits, 10 email signups, 3 paid checkouts; publish the numbers in `docs/revenue-log.md` and double down on the highest-converting channel. **Specific angle:** none license, public visibility, ~16.7 KB repo size.
<!-- /UB-MONEY-PLAN-2027 -->
