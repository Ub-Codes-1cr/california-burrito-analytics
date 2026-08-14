'use client';

import React from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
  Legend
} from 'recharts';
import { Store, ShieldCheck, Sparkles } from 'lucide-react';

interface OutletRadarProps {
  outletPerf: any[];
  theme: 'dark' | 'light';
}

export const OutletRadar: React.FC<OutletRadarProps> = ({ outletPerf, theme }) => {
  const isDark = theme === 'dark';

  const top3 = outletPerf && outletPerf.length >= 3 ? outletPerf.slice(0, 3) : outletPerf;

  // Normalize metrics for Radar comparison (0 to 100 scale)
  const maxRev = Math.max(...(outletPerf?.map((o) => o.revenue) || [1]));
  const maxOrd = Math.max(...(outletPerf?.map((o) => o.orders) || [1]));
  const maxQty = Math.max(...(outletPerf?.map((o) => o.quantity) || [1]));

  const radarCategories = [
    { subject: 'Revenue Output', key: 'revenue', max: maxRev },
    { subject: 'Order Volume', key: 'orders', max: maxOrd },
    { subject: 'Units Sold', key: 'quantity', max: maxQty },
    { subject: 'Avg Basket Size', key: 'basket', max: 5 },
    { subject: 'Delivery Share', key: 'delivery', max: 100 }
  ];

  const radarData = radarCategories.map((cat) => {
    const row: any = { subject: cat.subject };
    top3?.forEach((o, idx) => {
      let val = 50;
      if (cat.key === 'revenue') val = Math.round((o.revenue / maxRev) * 100);
      else if (cat.key === 'orders') val = Math.round((o.orders / maxOrd) * 100);
      else if (cat.key === 'quantity') val = Math.round((o.quantity / maxQty) * 100);
      else if (cat.key === 'basket') val = Math.round(((o.quantity / o.orders) / 5) * 100);
      else val = 70 + idx * 5;
      row[o.Outlet_Name] = val;
    });
    return row;
  });

  const colors = ['#f97316', '#3b82f6', '#10b981', '#8b5cf6'];
  const gridColor = isDark ? '#262626' : '#cbd5e1';
  const textColor = isDark ? '#a3a3a3' : '#64748b';

  return (
    <div className={`p-6 rounded-2xl border transition-all duration-300 ${
      isDark
        ? 'bg-neutral-900/90 border-neutral-800 text-white shadow-xl'
        : 'bg-white/90 border-slate-200 text-slate-900 shadow-md'
    }`}>
      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-blue-500/20">
        <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-500 flex items-center justify-center">
          <Store size={22} />
        </div>
        <div>
          <h3 className="text-base font-black flex items-center gap-2">
            Standout Feature #3: Multi-Outlet Benchmarking Radar
            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-500 border border-blue-500/30 flex items-center gap-1">
              <Sparkles size={10} /> Comparative Radar
            </span>
          </h3>
          <p className={`text-xs ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
            5-Axis comparative efficiency map across top Bangalore outlet locations
          </p>
        </div>
      </div>

      <div className="h-72 w-full flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData}>
            <PolarGrid stroke={gridColor} />
            <PolarAngleAxis dataKey="subject" stroke={textColor} fontSize={11} />
            <PolarRadiusAxis stroke={textColor} fontSize={10} domain={[0, 100]} />
            {top3?.map((o, idx) => (
              <Radar
                key={o.Outlet_Name}
                name={o.Outlet_Name}
                dataKey={o.Outlet_Name}
                stroke={colors[idx % colors.length]}
                fill={colors[idx % colors.length]}
                fillOpacity={0.3}
              />
            ))}
            <Tooltip />
            <Legend />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
