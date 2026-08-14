'use client';

import React, { useState } from 'react';
import { Sliders, TrendingUp, DollarSign, RefreshCcw, Sparkles } from 'lucide-react';

interface OrderSimulatorProps {
  summary: any;
  theme: 'dark' | 'light';
}

export const OrderSimulator: React.FC<OrderSimulatorProps> = ({ summary, theme }) => {
  const isDark = theme === 'dark';

  const baseRevenue = summary?.total_revenue || 69480952;
  const baseOrders = summary?.total_orders || 110478;

  // Sliders State
  const [promoDiscount, setPromoDiscount] = useState<number>(10);
  const [deliveryBoost, setDeliveryBoost] = useState<number>(15);
  const [combopackAttach, setCombopackAttach] = useState<number>(20);

  const formatINR = (val: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  // Simulation Math Model
  const projectedOrderVolume = Math.round(baseOrders * (1 + (promoDiscount * 0.8 + deliveryBoost * 0.6) / 100));
  const projectedAOV = Math.round((baseRevenue / baseOrders) * (1 + (combopackAttach * 0.5 - promoDiscount * 0.3) / 100));
  const projectedRevenue = projectedOrderVolume * projectedAOV;
  const revenueDifference = projectedRevenue - baseRevenue;

  const handleResetSim = () => {
    setPromoDiscount(10);
    setDeliveryBoost(15);
    setCombopackAttach(20);
  };

  return (
    <div className={`p-6 rounded-2xl border transition-all duration-300 ${
      isDark
        ? 'bg-neutral-900/90 border-neutral-800 text-white shadow-xl'
        : 'bg-white/90 border-slate-200 text-slate-900 shadow-md'
    }`}>
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-emerald-500/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
            <Sliders size={22} />
          </div>
          <div>
            <h3 className="text-base font-black flex items-center gap-2">
              Standout Feature #2: Executive Revenue What-If Simulator
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-500 border border-emerald-500/30 flex items-center gap-1">
                <Sparkles size={10} /> Predictive Model
              </span>
            </h3>
            <p className={`text-xs ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
              Simulate strategic levers (Promotions, Delivery Expansion, Combo Attach Rate) on revenue
            </p>
          </div>
        </div>

        <button
          onClick={handleResetSim}
          className="flex items-center gap-1 text-xs font-bold text-emerald-500 hover:underline"
        >
          <RefreshCcw size={12} /> Reset Levers
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sliders Control Panel */}
        <div className="space-y-5">
          <div>
            <div className="flex justify-between items-center text-xs font-bold mb-1.5">
              <span>Promo Aggregator Discount Level</span>
              <span className="text-emerald-500">{promoDiscount}% Off</span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              value={promoDiscount}
              onChange={(e) => setPromoDiscount(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <p className={`text-[10px] mt-1 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
              Drives order volume +0.8% per 1% discount, slightly lowers AOV
            </p>
          </div>

          <div>
            <div className="flex justify-between items-center text-xs font-bold mb-1.5">
              <span>Swiggy & Zomato Delivery Expansion</span>
              <span className="text-emerald-500">+{deliveryBoost}% Delivery Radius</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              value={deliveryBoost}
              onChange={(e) => setDeliveryBoost(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <p className={`text-[10px] mt-1 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
              Increases delivery bill volume across all 6 outlets
            </p>
          </div>

          <div>
            <div className="flex justify-between items-center text-xs font-bold mb-1.5">
              <span>Side & Drink Combo Attach Rate</span>
              <span className="text-emerald-500">+{combopackAttach}% Combo Upsell</span>
            </div>
            <input
              type="range"
              min="0"
              max="50"
              value={combopackAttach}
              onChange={(e) => setCombopackAttach(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
            <p className={`text-[10px] mt-1 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
              Increases Average Order Value (AOV) by attaching sides to mains
            </p>
          </div>
        </div>

        {/* Projected Simulation Results */}
        <div className={`p-5 rounded-2xl border flex flex-col justify-between ${
          isDark
            ? 'bg-gradient-to-br from-neutral-950 via-neutral-900 to-emerald-950/30 border-emerald-500/30'
            : 'bg-gradient-to-br from-emerald-50/50 via-white to-teal-50/30 border-emerald-200'
        }`}>
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-emerald-500 mb-1">
              Simulated Financial Forecast
            </div>
            <div className="text-2xl md:text-3xl font-black text-emerald-500 tracking-tight">
              {formatINR(projectedRevenue)}
            </div>
            <div className={`text-xs mt-1 font-bold ${revenueDifference >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
              {revenueDifference >= 0 ? '▲ +' : '▼ '}
              {formatINR(revenueDifference)} ({((revenueDifference / baseRevenue) * 100).toFixed(1)}% vs Current)
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-emerald-500/20">
            <div className={`p-3 rounded-xl border ${isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-slate-200'}`}>
              <div className="text-[10px] font-bold text-neutral-400 uppercase">Simulated Bills</div>
              <div className="text-base font-black mt-0.5">{projectedOrderVolume.toLocaleString()}</div>
            </div>
            <div className={`p-3 rounded-xl border ${isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-slate-200'}`}>
              <div className="text-[10px] font-bold text-neutral-400 uppercase">Simulated AOV</div>
              <div className="text-base font-black mt-0.5">{formatINR(projectedAOV)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
