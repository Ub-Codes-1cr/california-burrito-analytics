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
