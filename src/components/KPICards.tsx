import React from 'react';
import { DollarSign, ShoppingBag, TrendingUp, Layers, Store, Award, Clock, DollarSign as CashIcon } from 'lucide-react';

interface KPICardsProps {
  summary: {
    total_records: number;
    total_orders: number;
    total_revenue: number;
    avg_order_value: number;
    total_items_sold: number;
    date_min?: string;
    date_max?: string;
  };
  topOutlet?: { Outlet_Name: string; revenue: number };
  topCategory?: { Group: string; revenue: number };
  peakHour?: number;
  theme: 'dark' | 'light';
}

export const KPICards: React.FC<KPICardsProps> = ({ summary, topOutlet, topCategory, peakHour, theme }) => {
  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  const formatNumber = (val: number) => new Intl.NumberFormat('en-IN').format(val);

  const cards = [
    {
      title: 'Total Revenue',
      value: formatCurrency(summary.total_revenue),
      subtext: `From ${formatNumber(summary.total_records)} line items`,
      icon: DollarSign,
      darkBg: 'from-amber-500/20 to-orange-500/20 text-orange-400 border-orange-500/30',
      lightBg: 'from-amber-50 to-orange-100 text-orange-700 border-orange-200'
    },
    {
      title: 'Total Orders (Bills)',
      value: formatNumber(summary.total_orders),
      subtext: `Avg items/bill: ${(summary.total_items_sold / (summary.total_orders || 1)).toFixed(1)}`,
      icon: ShoppingBag,
      darkBg: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30',
      lightBg: 'from-emerald-50 to-teal-100 text-teal-700 border-teal-200'
    },
    {
      title: 'Avg Order Value (AOV)',
      value: formatCurrency(summary.avg_order_value),
      subtext: 'Revenue per unique bill',
      icon: TrendingUp,
      darkBg: 'from-blue-500/20 to-indigo-500/20 text-blue-400 border-blue-500/30',
      lightBg: 'from-blue-50 to-indigo-100 text-blue-700 border-blue-200'
    },
    {
      title: 'Total Items Sold',
      value: formatNumber(summary.total_items_sold),
      subtext: 'Across all 7 food categories',
      icon: Layers,
      darkBg: 'from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30',
      lightBg: 'from-purple-50 to-pink-100 text-purple-700 border-purple-200'
    },
    {
      title: 'Top Outlet',
      value: topOutlet ? topOutlet.Outlet_Name : 'HSR Layout',
      subtext: topOutlet ? formatCurrency(topOutlet.revenue) : '',
      icon: Store,
      darkBg: 'from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30',
      lightBg: 'from-cyan-50 to-sky-100 text-cyan-700 border-cyan-200'
    },
    {
      title: 'Peak Sales Hour',
      value: peakHour !== undefined ? `${peakHour}:00 HRS` : '20:00 HRS',
      subtext: 'Highest volume operating window',
      icon: Clock,
      darkBg: 'from-rose-500/20 to-red-500/20 text-rose-400 border-rose-500/30',
      lightBg: 'from-rose-50 to-red-100 text-rose-700 border-rose-200'
    }
  ];

  const isDark = theme === 'dark';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((c, i) => {
        const Icon = c.icon;
        const styleClass = isDark ? c.darkBg : c.lightBg;
        const cardBg = isDark
          ? 'bg-neutral-900/90 border-neutral-800 text-white'
          : 'bg-white/90 border-slate-200 text-slate-900 shadow-md shadow-slate-200/50';

        return (
          <div
            key={i}
            className={`p-5 rounded-2xl border ${cardBg} backdrop-blur-xl flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] hover:shadow-xl`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className={`text-[11px] font-bold uppercase tracking-wider ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                {c.title}
              </span>
              <div className={`p-2.5 rounded-xl border ${styleClass}`}>
                <Icon size={18} />
              </div>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-black tracking-tight">{c.value}</div>
              <div className={`text-xs mt-1 truncate ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                {c.subtext}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
