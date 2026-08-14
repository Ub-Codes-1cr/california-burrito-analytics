import React from 'react';
import { Filter, RotateCcw, Calendar, Store, Layers, Truck, CreditCard, Sun, Moon } from 'lucide-react';

interface FilterBarProps {
  outlets: string[];
  groups: string[];
  orderTypes: string[];
  settlements: string[];
  selectedOutlet: string;
  selectedGroup: string;
  selectedOrderType: string;
  selectedSettlement: string;
  startDate: string;
  endDate: string;
  theme: 'dark' | 'light';
  onThemeToggle: () => void;
  onFilterChange: (filters: {
    outlet?: string;
    group?: string;
    orderType?: string;
    settlement?: string;
    startDate?: string;
    endDate?: string;
  }) => void;
  onReset: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  outlets,
  groups,
  orderTypes,
  settlements,
  selectedOutlet,
  selectedGroup,
  selectedOrderType,
  selectedSettlement,
  startDate,
  endDate,
  theme,
  onThemeToggle,
  onFilterChange,
  onReset
}) => {
  const isDark = theme === 'dark';

  const containerBg = isDark
    ? 'bg-neutral-900/90 border-neutral-800 text-white'
    : 'bg-white/90 border-slate-200 text-slate-900 shadow-md';

  const selectBg = isDark
    ? 'bg-neutral-800/80 border-neutral-700/60 text-white'
    : 'bg-slate-100 border-slate-300 text-slate-800';

  const optionBg = isDark ? 'bg-neutral-900 text-white' : 'bg-white text-slate-900';

  return (
    <div className={`p-5 rounded-2xl border backdrop-blur-md transition-all duration-300 flex flex-wrap gap-4 items-center justify-between ${containerBg}`}>
      <div className="flex items-center gap-2 text-orange-500 font-black text-base sm:text-lg">
        <Filter size={20} />
        <span>Executive Filter Engine:</span>
      </div>

      <div className="flex flex-wrap gap-3 items-center flex-1">
        {/* Outlet Filter */}
        <div className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border ${selectBg}`}>
          <Store size={17} className={isDark ? 'text-neutral-400' : 'text-slate-500'} />
          <select
            value={selectedOutlet}
            onChange={(e) => onFilterChange({ outlet: e.target.value })}
            className="bg-transparent text-sm font-bold focus:outline-none cursor-pointer"
          >
            <option value="All Outlets" className={optionBg}>All Outlets</option>
            {outlets.map((o) => (
              <option key={o} value={o} className={optionBg}>{o}</option>
            ))}
          </select>
        </div>

        {/* Category Group Filter */}
        <div className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border ${selectBg}`}>
          <Layers size={17} className={isDark ? 'text-neutral-400' : 'text-slate-500'} />
          <select
            value={selectedGroup}
            onChange={(e) => onFilterChange({ group: e.target.value })}
            className="bg-transparent text-sm font-bold focus:outline-none cursor-pointer"
          >
            <option value="All Categories" className={optionBg}>All Categories</option>
            {groups.map((g) => (
              <option key={g} value={g} className={optionBg}>{g}</option>
            ))}
          </select>
        </div>

        {/* Order Type Filter */}
        <div className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border ${selectBg}`}>
          <Truck size={17} className={isDark ? 'text-neutral-400' : 'text-slate-500'} />
          <select
            value={selectedOrderType}
            onChange={(e) => onFilterChange({ orderType: e.target.value })}
            className="bg-transparent text-sm font-bold focus:outline-none cursor-pointer"
          >
            <option value="All Order Types" className={optionBg}>All Fulfillment Types</option>
            {orderTypes.map((ot) => (
              <option key={ot} value={ot} className={optionBg}>{ot}</option>
            ))}
          </select>
        </div>

        {/* Settlement Filter */}
        <div className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border ${selectBg}`}>
          <CreditCard size={17} className={isDark ? 'text-neutral-400' : 'text-slate-500'} />
          <select
            value={selectedSettlement}
            onChange={(e) => onFilterChange({ settlement: e.target.value })}
            className="bg-transparent text-sm font-bold focus:outline-none cursor-pointer"
          >
            <option value="All Settlements" className={optionBg}>All Payment Channels</option>
            {settlements.map((s) => (
              <option key={s} value={s} className={optionBg}>{s}</option>
            ))}
          </select>
        </div>

        {/* Date Filter */}
        <div className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl border ${selectBg}`}>
          <Calendar size={17} className={isDark ? 'text-neutral-400' : 'text-slate-500'} />
          <input
            type="date"
            value={startDate}
            onChange={(e) => onFilterChange({ startDate: e.target.value })}
            className="bg-transparent text-sm font-bold focus:outline-none cursor-pointer"
          />
          <span className={isDark ? 'text-neutral-500' : 'text-slate-400'}>-</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => onFilterChange({ endDate: e.target.value })}
            className="bg-transparent text-sm font-bold focus:outline-none cursor-pointer"
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          onClick={onThemeToggle}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-extrabold transition-all duration-200 ${
            isDark
              ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border-amber-500/30'
              : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200'
          }`}
        >
          {isDark ? <Sun size={17} /> : <Moon size={17} />}
          <span>{isDark ? 'Light Theme' : 'Dark Theme'}</span>
        </button>

        <button
          onClick={onReset}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-500/10 hover:bg-orange-500/20 text-orange-500 text-sm font-extrabold border border-orange-500/30 transition-all duration-200"
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </div>
    </div>
  );
};
