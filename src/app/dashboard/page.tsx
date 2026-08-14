'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { KPICards } from '@/components/KPICards';
import { FilterBar } from '@/components/FilterBar';
import { Charts } from '@/components/Charts';
import { AIInsights } from '@/components/AIInsights';
import { MediaShowcase } from '@/components/MediaShowcase';
import { AIChatbot } from '@/components/AIChatbot';
import { OrderSimulator } from '@/components/OrderSimulator';
import { OutletRadar } from '@/components/OutletRadar';
import { Download, RefreshCw, CheckCircle, Flame, Sun, Moon, Rocket, Bot, ArrowUp, LogOut, UserCircle } from 'lucide-react';

export default function Dashboard() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [username, setUsername] = useState('');

  // Auth guard: redirect to /login if no session
  useEffect(() => {
    const user = sessionStorage.getItem('cb_user');
    if (!user) {
      router.replace('/login');
    } else {
      setUsername(user);
    }
  }, [router]);

  const handleLogout = () => {
    sessionStorage.removeItem('cb_user');
    router.replace('/login');
  };

  // Theme: Light mode default
  const [theme, setTheme] = useState<'dark' | 'light'>('light');

  // Filter state
  const [outlet, setOutlet] = useState('All Outlets');
  const [group, setGroup] = useState('All Categories');
  const [orderType, setOrderType] = useState('All Order Types');
  const [settlement, setSettlement] = useState('All Settlements');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToBurritoGPT = () => {
    const el = document.getElementById('burritogpt-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const fetchAnalytics = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (outlet !== 'All Outlets') params.append('outlet', outlet);
      if (group !== 'All Categories') params.append('group', group);
      if (orderType !== 'All Order Types') params.append('orderType', orderType);
      if (settlement !== 'All Settlements') params.append('settlement', settlement);
      if (startDate) params.append('startDate', startDate);
      if (endDate) params.append('endDate', endDate);

      const res = await fetch(`/api/analytics?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to load analytics data');
      const json = await res.json();
      setData(json);
    } catch (err: any) {
      setError(err.message || 'Error connecting to analytics engine');
    } finally {
      setLoading(false);
    }
  }, [outlet, group, orderType, settlement, startDate, endDate]);

  useEffect(() => { fetchAnalytics(); }, [fetchAnalytics]);

  const handleFilterChange = (filters: any) => {
    if (filters.outlet !== undefined) setOutlet(filters.outlet);
    if (filters.group !== undefined) setGroup(filters.group);
    if (filters.orderType !== undefined) setOrderType(filters.orderType);
    if (filters.settlement !== undefined) setSettlement(filters.settlement);
    if (filters.startDate !== undefined) setStartDate(filters.startDate);
    if (filters.endDate !== undefined) setEndDate(filters.endDate);
  };

  const handleReset = () => {
    setOutlet('All Outlets');
    setGroup('All Categories');
    setOrderType('All Order Types');
    setSettlement('All Settlements');
    setStartDate('');
    setEndDate('');
  };

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const handleExportCSV = () => {
    if (!data) return;
    const csvRows: string[] = [];
    csvRows.push(['Metric', 'Value'].join(','));
    csvRows.push(['Total Revenue', data.summary.total_revenue].join(','));
    csvRows.push(['Total Orders', data.summary.total_orders].join(','));
    csvRows.push(['Avg Order Value', data.summary.avg_order_value].join(','));
    csvRows.push(['Items Sold', data.summary.total_items_sold].join(','));
    csvRows.push('');
    csvRows.push(['Outlet', 'Revenue', 'Orders'].join(','));
    data.outlet_perf.forEach((o: any) => {
      csvRows.push([`"${o.Outlet_Name}"`, o.revenue, o.orders].join(','));
    });
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `california_burrito_analytics_${Date.now()}.csv`);
    a.click();
  };

  const isDark = theme === 'dark';

  // Shared class for all three floating buttons — identical size & shape
  const floatBtn = 'w-14 h-14 rounded-full flex items-center justify-center shadow-2xl border-2 transition-all duration-300 hover:scale-110 cursor-pointer';

  return (
    <main
      className={`min-h-screen font-sans transition-colors duration-300 relative ${
        isDark
          ? 'bg-neutral-950 text-neutral-100 selection:bg-orange-500 selection:text-white'
          : 'bg-slate-50 text-slate-900 selection:bg-orange-500 selection:text-white'
      } p-3 sm:p-6 lg:p-8`}
    >



      <div className="fixed right-6 bottom-6 z-50 flex flex-col-reverse gap-3 items-end">
        {/* Ask BurritoGPT pill — always visible at bottom */}
        <button
          onClick={scrollToBurritoGPT}
          title="Jump to BurritoGPT AI Analyst"
          className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm shadow-2xl shadow-orange-500/40 border-2 border-white/20 hover:scale-105 transition-all duration-300 max-w-[160px]"
        >
          <Bot size={20} className="flex-shrink-0" />
          <span className="whitespace-nowrap overflow-hidden text-ellipsis">Ask BurritoGPT</span>
        </button>

        {/* Scroll-to-Top — stacks above BurritoGPT pill when user scrolls */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            title="Scroll Back to Top"
            className="w-14 h-14 rounded-full bg-neutral-900 border-2 border-orange-500/40 text-orange-400 hover:bg-orange-500 hover:text-white shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center"
          >
            <ArrowUp size={26} />
          </button>
        )}
      </div>

      <div className="max-w-7xl mx-auto space-y-6">

        {/* ── STICKY HEADER ── */}
        <header
          className={`sticky top-0 z-40 p-4 sm:p-5 rounded-2xl border backdrop-blur-xl shadow-xl transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            isDark
              ? 'bg-neutral-900/95 border-neutral-800 text-white'
              : 'bg-white/95 border-slate-200 text-slate-900 shadow-slate-200/60'
          }`}
        >
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-14 h-14 flex-shrink-0">
              <img
                src="/logo_transparent.png"
                alt="California Burrito Logo"
                className="w-full h-full object-contain drop-shadow-md"
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight">California Burrito</h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-red-500/15 text-red-600 border border-red-500/30 flex items-center gap-1 flex-shrink-0">
                  <Flame size={11} className="text-red-500" /> C*B Analytics Engine
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <p className={`text-xs ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                  Executive Assessment Dashboard · 300,000 Sales Records
                </p>
                <span
                  onClick={toggleTheme}
                  className="cursor-pointer text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-600 border border-amber-500/30 hover:bg-amber-500/25 transition-all flex items-center gap-1 flex-shrink-0"
                >
                  <Moon size={10} /> Use Dark Mode for best experience!
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={toggleTheme}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-all duration-200 ${
                isDark
                  ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border-amber-500/30'
                  : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200'
              }`}
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
              <span className="hidden sm:inline">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
            </button>

            <button
              onClick={handleExportCSV}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all duration-200 ${
                isDark
                  ? 'bg-neutral-800 hover:bg-neutral-700 text-white border-neutral-700'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300'
              }`}
            >
              <Download size={13} className="text-orange-500" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>

            <button
              onClick={fetchAnalytics}
              className={`p-2 rounded-xl border transition-all ${
                isDark
                  ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white border-neutral-700'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border-slate-300'
              }`}
              title="Refresh Analytics Data"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            </button>

            {/* Profile avatar + username + logout */}
            {username && (
              <div className={`flex items-center gap-2 pl-2 border-l ${
                isDark ? 'border-neutral-700' : 'border-slate-200'
              }`}>
                <div className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold ${
                  isDark ? 'bg-neutral-800 text-neutral-300' : 'bg-slate-100 text-slate-700'
                }`}>
                  <UserCircle size={16} className="text-orange-500" />
                  <span className="hidden sm:inline max-w-[80px] truncate">{username}</span>
                </div>
                <button
                  onClick={handleLogout}
                  title="Logout"
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/30 transition-all"
                >
                  <LogOut size={14} />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            )}
          </div>
        </header>

        {/* ── FILTER BAR ── */}
        <FilterBar
          outlets={data?.outlets || []}
          groups={data?.groups || []}
          orderTypes={data?.order_types || []}
          settlements={data?.settlements || []}
          selectedOutlet={outlet}
          selectedGroup={group}
          selectedOrderType={orderType}
          selectedSettlement={settlement}
          startDate={startDate}
          endDate={endDate}
          theme={theme}
          onThemeToggle={toggleTheme}
          onFilterChange={handleFilterChange}
          onReset={handleReset}
        />

        {/* ── LOADING STATE ── */}
        {loading && !data && (
          <div className={`p-12 text-center rounded-2xl border ${
            isDark ? 'bg-neutral-900/50 border-neutral-800' : 'bg-white border-slate-200'
          }`}>
            <RefreshCw size={24} className="animate-spin text-orange-500 mx-auto mb-3" />
            <p className="text-sm font-bold">Querying 300,000 Sales Line Items…</p>
            <p className={`text-xs mt-1 ${isDark ? 'text-neutral-500' : 'text-slate-400'}`}>
              Executing SQL aggregations across all outlets
            </p>
          </div>
        )}

        {/* ── ERROR STATE ── */}
        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs">
            {error}
          </div>
        )}

        {/* ── MAIN DASHBOARD ── */}
        {data && (
          <div className="space-y-8">

            {/* KPI Cards */}
            <KPICards
              summary={data.summary}
              topOutlet={data.outlet_perf?.[0]}
              topCategory={data.group_perf?.[0]}
              peakHour={data.hourly_trends?.[0]?.Hour}
              theme={theme}
            />

            {/* Standout Recruiter Features */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 border-b border-orange-500/30 pb-2">
                <Rocket className="text-orange-500" size={18} />
                <h2 className="text-base font-black tracking-tight">
                  Recruiter Special: Standout AI & Predictive Features
                </h2>
              </div>

              <AIChatbot
                summary={data.summary}
                outletPerf={data.outlet_perf}
                groupPerf={data.group_perf}
                topItems={data.top_items}
                hourlyTrends={data.hourly_trends}
                theme={theme}
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <OrderSimulator summary={data.summary} theme={theme} />
                <OutletRadar outletPerf={data.outlet_perf} theme={theme} />
              </div>
            </div>

            {/* Media Showcase */}
            <MediaShowcase theme={theme} />

            {/* AI Insights */}
            <AIInsights
              outletPerf={data.outlet_perf}
              groupPerf={data.group_perf}
              topItems={data.top_items}
              settlementPerf={data.settlement_perf}
              hourlyTrends={data.hourly_trends}
              totalRevenue={data.summary.total_revenue}
              theme={theme}
            />

            {/* 14 Charts */}
            <Charts
              dailyTrends={data.daily_trends || []}
              monthlyTrends={data.monthly_trends || []}
              outletPerf={data.outlet_perf || []}
              groupPerf={data.group_perf || []}
              topItems={data.top_items || []}
              bottomItems={data.bottom_items || []}
              orderTypePerf={data.order_type_perf || []}
              settlementPerf={data.settlement_perf || []}
              hourlyTrends={data.hourly_trends || []}
              dayOfWeekTrends={data.day_of_week_trends || []}
              quantityDistribution={data.quantity_distribution || []}
              priceBuckets={data.price_buckets || []}
              aovByOutlet={data.aov_by_outlet || []}
              theme={theme}
            />

            {/* Footer */}
            <footer className={`pt-8 pb-4 border-t text-xs flex flex-col sm:flex-row items-center justify-between gap-2 ${
              isDark ? 'border-neutral-900 text-neutral-500' : 'border-slate-200 text-slate-500'
            }`}>
              <div className="flex items-center gap-2">
                <CheckCircle size={13} className="text-emerald-500" />
                <span>Software Developer Intern Assessment · California Burrito</span>
              </div>
              <div>300,000 Records · BurritoGPT Voice AI · Simulator · Benchmarking Radar</div>
            </footer>
          </div>
        )}
      </div>
    </main>
  );
}
