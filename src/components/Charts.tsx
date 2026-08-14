'use client';

import React from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

interface ChartDataProps {
  dailyTrends: { Date: string; revenue: number; orders: number }[];
  monthlyTrends: { Month: string; revenue: number; orders: number }[];
  outletPerf: { Outlet_Name: string; revenue: number; orders: number; quantity: number }[];
  groupPerf: { Group: string; revenue: number; quantity: number }[];
  topItems: { Item: string; Group: string; revenue: number; quantity: number; avg_price?: number }[];
  bottomItems: { Item: string; Group: string; revenue: number; quantity: number }[];
  orderTypePerf: { Order_Type: string; revenue: number; orders: number }[];
  settlementPerf: { Settlement: string; revenue: number; orders: number }[];
  hourlyTrends: { Hour: number; revenue: number; orders: number }[];
  dayOfWeekTrends: { DayOfWeek: string; revenue: number; orders: number }[];
  quantityDistribution: { Quantity: number; frequency: number }[];
  priceBuckets: { PriceRange: string; revenue: number; items_count: number }[];
  aovByOutlet: { Outlet_Name: string; aov: number }[];
  theme: 'dark' | 'light';
}

const DARK_COLORS = ['#f97316', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#06b6d4', '#f59e0b'];
const LIGHT_COLORS = ['#ea580c', '#059669', '#2563eb', '#7c3aed', '#db2777', '#0891b2', '#d97706'];

export const Charts: React.FC<ChartDataProps> = ({
  dailyTrends,
  monthlyTrends,
  outletPerf,
  groupPerf,
  topItems,
  bottomItems,
  orderTypePerf,
  settlementPerf,
  hourlyTrends,
  dayOfWeekTrends,
  quantityDistribution,
  priceBuckets,
  aovByOutlet,
  theme
}) => {
  const isDark = theme === 'dark';
  const colors = isDark ? DARK_COLORS : LIGHT_COLORS;

  const formatINR = (val: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  const cardStyle = isDark
    ? 'bg-neutral-900/90 border-neutral-800 text-white shadow-xl'
    : 'bg-white/90 border-slate-200 text-slate-900 shadow-md shadow-slate-200/50';

  const gridColor = isDark ? '#262626' : '#e2e8f0';
  const textColor = isDark ? '#d4d4d4' : '#475569';
  const tooltipStyle = isDark
    ? { backgroundColor: '#171717', borderColor: '#404040', borderRadius: '12px', color: '#fff', fontSize: '14px' }
    : { backgroundColor: '#ffffff', borderColor: '#cbd5e1', borderRadius: '12px', color: '#0f172a', fontSize: '14px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' };

  return (
    <div className="space-y-10">
      {/* Visual Section Header 1 */}
      <div className="flex items-center gap-3 border-b border-orange-500/20 pb-4">
        <span className="w-4 h-4 rounded-full bg-orange-500 animate-pulse"></span>
        <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Executive Revenue & Timeline Visualizations (Charts 1 - 4)
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Visual 1: Daily Revenue Area Trend */}
        <div className={`p-7 rounded-2xl border ${cardStyle} col-span-1 lg:col-span-2`}>
          <div className="mb-5">
            <h3 className="text-lg sm:text-xl font-black">1. Daily Revenue & Sales Volume Dynamics</h3>
            <p className={`text-sm ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
              365-day continuous timeline analysis showing macro sales trends
            </p>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyTrends}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={colors[0]} stopOpacity={0.4} />
                    <stop offset="95%" stopColor={colors[0]} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="Date" stroke={textColor} fontSize={13} tickFormatter={(s) => s.slice(5)} />
                <YAxis stroke={textColor} fontSize={13} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [formatINR(v), 'Revenue']} />
                <Area type="monotone" dataKey="revenue" stroke={colors[0]} strokeWidth={3} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Visual 2: Monthly Consolidated Revenue Bar Chart */}
        <div className={`p-7 rounded-2xl border ${cardStyle}`}>
          <h3 className="text-lg sm:text-xl font-black mb-1.5">2. Monthly Performance Comparison</h3>
          <p className={`text-sm mb-5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
            Aggregated monthly revenue output
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="Month" stroke={textColor} fontSize={13} />
                <YAxis stroke={textColor} fontSize={13} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [formatINR(v), 'Revenue']} />
                <Bar dataKey="revenue" fill={colors[1]} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Visual 3: Outlet Revenue Share Bar */}
        <div className={`p-7 rounded-2xl border ${cardStyle}`}>
          <h3 className="text-lg sm:text-xl font-black mb-1.5">3. Outlet Revenue Comparison</h3>
          <p className={`text-sm mb-5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
            Ranked performance across all 6 Bangalore outlets
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={outletPerf}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="Outlet_Name" stroke={textColor} fontSize={12} interval={0} />
                <YAxis stroke={textColor} fontSize={13} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [formatINR(v), 'Revenue']} />
                <Bar dataKey="revenue" radius={[6, 6, 0, 0]}>
                  {outletPerf.map((_, i) => (
                    <Cell key={i} fill={colors[i % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Visual 4: Outlet Average Order Value (AOV) Ranking */}
        <div className={`p-7 rounded-2xl border ${cardStyle} col-span-1 lg:col-span-2`}>
          <h3 className="text-lg sm:text-xl font-black mb-1.5">4. Average Order Value (AOV) by Outlet Location</h3>
          <p className={`text-sm mb-5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
            Identifying high-ticket outlets vs high-volume outlets
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={aovByOutlet} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis type="number" stroke={textColor} fontSize={13} tickFormatter={(v) => `₹${v.toFixed(0)}`} />
                <YAxis type="category" dataKey="Outlet_Name" stroke={textColor} fontSize={13} width={120} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [formatINR(v), 'Avg Order Value (AOV)']} />
                <Bar dataKey="aov" fill={colors[2]} radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Visual Section Header 2 */}
      <div className="flex items-center gap-3 border-b border-emerald-500/20 pb-4 pt-6">
        <span className="w-4 h-4 rounded-full bg-emerald-500"></span>
        <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Menu & Product Category Visualizations (Charts 5 - 8)
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Visual 5: Horizontal Food Group Category Revenue */}
        <div className={`p-7 rounded-2xl border ${cardStyle}`}>
          <h3 className="text-lg sm:text-xl font-black mb-1.5">5. Revenue Share by Food Category</h3>
          <p className={`text-sm mb-5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
            Burgers, Combos, Sides, Drinks, Wraps, Desserts
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={groupPerf} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis type="number" stroke={textColor} fontSize={13} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
                <YAxis type="category" dataKey="Group" stroke={textColor} fontSize={13} width={100} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [formatINR(v), 'Category Revenue']} />
                <Bar dataKey="revenue" fill={colors[3]} radius={[0, 6, 6, 0]}>
                  {groupPerf.map((_, i) => (
                    <Cell key={i} fill={colors[(i + 2) % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Visual 6: Food Group Category Quantity Radar Chart */}
        <div className={`p-7 rounded-2xl border ${cardStyle}`}>
          <h3 className="text-lg sm:text-xl font-black mb-1.5">6. Category Unit Volume Radar Map</h3>
          <p className={`text-sm mb-5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
            Distribution of physical items sold per food group
          </p>
          <div className="h-72 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={groupPerf}>
                <PolarGrid stroke={gridColor} />
                <PolarAngleAxis dataKey="Group" stroke={textColor} fontSize={13} />
                <PolarRadiusAxis stroke={textColor} fontSize={12} />
                <Radar name="Items Sold" dataKey="quantity" stroke={colors[4]} fill={colors[4]} fillOpacity={0.5} />
                <Tooltip contentStyle={tooltipStyle} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Visual 7: Price Range Distribution Bucket */}
        <div className={`p-7 rounded-2xl border ${cardStyle}`}>
          <h3 className="text-lg sm:text-xl font-black mb-1.5">7. Price Bracket Revenue Breakdown</h3>
          <p className={`text-sm mb-5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
            &lt;₹100, ₹100-₹199, ₹200-₹299, ₹300+ menu price tiers
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={priceBuckets} dataKey="revenue" nameKey="PriceRange" cx="50%" cy="50%" outerRadius={85} label>
                  {priceBuckets.map((_, i) => (
                    <Cell key={i} fill={colors[i % colors.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [formatINR(v), 'Revenue']} />
                <Legend wrapperStyle={{ fontSize: '13px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Visual 8: Item Quantity Purchased Frequency */}
        <div className={`p-7 rounded-2xl border ${cardStyle}`}>
          <h3 className="text-lg sm:text-xl font-black mb-1.5">8. Order Item Quantity Multipliers</h3>
          <p className={`text-sm mb-5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
            Single items (1x) vs Multi-pack orders (2x, 3x, 4x)
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={quantityDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="Quantity" stroke={textColor} fontSize={13} tickFormatter={(q) => `${q} Items`} />
                <YAxis stroke={textColor} fontSize={13} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [`${v} Line Items`, 'Frequency']} />
                <Bar dataKey="frequency" fill={colors[5]} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Visual Section Header 3 */}
      <div className="flex items-center gap-3 border-b border-blue-500/20 pb-4 pt-6">
        <span className="w-4 h-4 rounded-full bg-blue-500"></span>
        <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Operations, Channel & Best Sellers Visuals (Charts 9 - 14)
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Visual 9: Top 10 Best Sellers Table List */}
        <div className={`p-7 rounded-2xl border ${cardStyle}`}>
          <h3 className="text-lg sm:text-xl font-black mb-1.5">9. Top 10 Menu Items (Best Sellers)</h3>
          <p className={`text-sm mb-5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
            Ranked by overall generated line revenue
          </p>
          <div className="h-80 overflow-y-auto pr-2 space-y-3">
            {topItems.map((item, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between p-3.5 rounded-xl border ${
                  isDark ? 'bg-neutral-800/40 border-neutral-700/50' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-500 text-sm font-black flex items-center justify-center">
                    #{idx + 1}
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-extrabold">{item.Item}</div>
                    <div className={`text-xs ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                      {item.Group} • {item.quantity} units sold
                    </div>
                  </div>
                </div>
                <div className="text-sm sm:text-base font-black text-emerald-500">{formatINR(item.revenue)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual 10: Bottom 5 Slowest Moving Items */}
        <div className={`p-7 rounded-2xl border ${cardStyle}`}>
          <h3 className="text-lg sm:text-xl font-black mb-1.5">10. Bottom 5 Menu Items (Low Movers)</h3>
          <p className={`text-sm mb-5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
            Items generating lowest overall revenue (Menu review candidate)
          </p>
          <div className="h-80 overflow-y-auto pr-2 space-y-3">
            {bottomItems.map((item, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between p-3.5 rounded-xl border ${
                  isDark ? 'bg-neutral-800/40 border-neutral-700/50' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-500 text-sm font-black flex items-center justify-center">
                    !
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-extrabold">{item.Item}</div>
                    <div className={`text-xs ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                      {item.Group} • {item.quantity} units sold
                    </div>
                  </div>
                </div>
                <div className="text-sm sm:text-base font-bold text-rose-500">{formatINR(item.revenue)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual 11: Order Type Donut Chart */}
        <div className={`p-7 rounded-2xl border ${cardStyle}`}>
          <h3 className="text-lg sm:text-xl font-black mb-1.5">11. Fulfillment Method Mix</h3>
          <p className={`text-sm mb-5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
            Dine-In vs Takeaway vs Delivery revenue split
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={orderTypePerf} dataKey="revenue" nameKey="Order_Type" cx="50%" cy="50%" innerRadius={45} outerRadius={80} paddingAngle={4} label>
                  {orderTypePerf.map((_, i) => (
                    <Cell key={i} fill={colors[i % colors.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [formatINR(v), 'Revenue']} />
                <Legend wrapperStyle={{ fontSize: '13px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Visual 12: Settlement Channel Donut Chart */}
        <div className={`p-7 rounded-2xl border ${cardStyle}`}>
          <h3 className="text-lg sm:text-xl font-black mb-1.5">12. Payment Settlement Distribution</h3>
          <p className={`text-sm mb-5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
            Cash/Card, SwiggyPay, ZomatoPay, Dineout revenue share
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={settlementPerf} dataKey="revenue" nameKey="Settlement" cx="50%" cy="50%" innerRadius={45} outerRadius={80} paddingAngle={4} label>
                  {settlementPerf.map((_, i) => (
                    <Cell key={i} fill={colors[(i + 3) % colors.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [formatINR(v), 'Revenue']} />
                <Legend wrapperStyle={{ fontSize: '13px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Visual 13: 24-Hour Peak Hourly Bar Chart */}
        <div className={`p-7 rounded-2xl border ${cardStyle} col-span-1 lg:col-span-2`}>
          <h3 className="text-lg sm:text-xl font-black mb-1.5">13. Peak Operating Hours Heatmap (24-Hour Timeline)</h3>
          <p className={`text-sm mb-5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
            Kitchen preparation & staff scheduling demand curve
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="Hour" stroke={textColor} fontSize={13} tickFormatter={(h) => `${h}:00`} />
                <YAxis stroke={textColor} fontSize={13} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [formatINR(v), 'Hourly Revenue']} />
                <Bar dataKey="revenue" fill={colors[0]} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Visual 14: Day of Week Performance Bar Chart */}
        <div className={`p-7 rounded-2xl border ${cardStyle} col-span-1 lg:col-span-2`}>
          <h3 className="text-lg sm:text-xl font-black mb-1.5">14. Weekly Day-of-Week Revenue Distribution</h3>
          <p className={`text-sm mb-5 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
            Comparing Monday through Sunday sales patterns
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dayOfWeekTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="DayOfWeek" stroke={textColor} fontSize={13} />
                <YAxis stroke={textColor} fontSize={13} tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [formatINR(v), 'Day Revenue']} />
                <Bar dataKey="revenue" fill={colors[1]} radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
