'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bot, Flame, BarChart3, Zap, Store, Lock, User, Eye, EyeOff, Sparkles, TrendingUp, Database, ArrowRight, Sun, Moon } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('analyst@californiaburrito.in');
  const [password, setPassword] = useState('CB@Analytics2025');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('light');

  const isDark = theme === 'dark';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const displayName = username.split('@')[0] || username || 'analyst';
    sessionStorage.setItem('cb_user', displayName);
    sessionStorage.setItem('cb_theme', theme);
    setTimeout(() => {
      router.push('/dashboard');
    }, 800);
  };

  const features = [
    { icon: Database, label: '300,000 Sales Records', desc: 'Full ETL pipeline on real data' },
    { icon: BarChart3, label: '14 Live Recharts', desc: 'Daily, hourly & outlet trends' },
    { icon: Bot, label: 'BurritoGPT Voice AI', desc: 'Female voice TTS + mic input' },
    { icon: TrendingUp, label: 'What-If Simulator', desc: 'Executive revenue forecasting' },
    { icon: Store, label: '6 Outlet Benchmarking', desc: 'Multi-outlet radar analytics' },
    { icon: Zap, label: 'Instant Insights', desc: 'Zero-latency AI responses' },
  ];

  return (
    <div className={`h-[100dvh] overflow-hidden flex flex-col transition-colors duration-300 ${isDark ? 'bg-neutral-950 text-white' : 'bg-slate-50 text-slate-900'}`}>

      {/* Fixed header — marquee + nav stay pinned, no scroll-away */}
      <header className="flex-shrink-0 z-50">
        <div className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white text-[11px] sm:text-xs font-bold py-1 overflow-hidden">
          <div className="flex animate-marquee-slow whitespace-nowrap">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="mx-6 sm:mx-8">
                🌟 For a mind-blowing experience, open this website on your mobile!
                &nbsp;·&nbsp;
                🔥 California Burrito Analytics — 300,000 Records, 14 Live Charts, BurritoGPT AI
                &nbsp;·&nbsp;
                📱 Try it now on mobile for the best experience!
              </span>
            ))}
          </div>
        </div>

        <div className={`flex items-center justify-between px-4 sm:px-6 py-2 sm:py-3 border-b ${isDark ? 'border-neutral-800 bg-neutral-900/95' : 'border-slate-200 bg-white/95'} backdrop-blur-xl`}>
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 flex-shrink-0">
              <img src="/logo_transparent.png" alt="CB Logo" className="w-full h-full object-contain" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-black truncate">California Burrito</p>
              <p className="text-[9px] sm:text-[10px] text-orange-500 font-bold flex items-center gap-1">
                <Flame size={9} /> C*B Analytics Engine
              </p>
            </div>
          </div>
          <button
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            className={`p-1.5 sm:p-2 rounded-xl border text-xs font-bold transition-all flex-shrink-0 ${
              isDark
                ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border-amber-500/30'
                : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border-indigo-200'
            }`}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>

      {/* Main — fits remaining viewport, no page scroll on mobile */}
      <main className="flex flex-1 min-h-0 overflow-hidden">

        {/* LEFT PANEL — desktop only */}
        <div className={`hidden lg:flex flex-col justify-between w-[55%] relative overflow-hidden p-12 ${
          isDark ? '' : 'bg-gradient-to-br from-orange-50 via-white to-amber-50'
        }`}>
          {isDark ? (
            <>
              <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 via-neutral-950 to-amber-900/20" />
              <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -translate-x-32 -translate-y-32" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl translate-x-32 translate-y-32" />
              <div className="absolute inset-0 opacity-[0.03]"
                style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
              />
            </>
          ) : (
            <>
              <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/15 rounded-full blur-3xl -translate-x-32 -translate-y-32" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-400/15 rounded-full blur-3xl translate-x-32 translate-y-32" />
              <div className="absolute inset-0 opacity-[0.04]"
                style={{ backgroundImage: 'linear-gradient(#f97316 1px, transparent 1px), linear-gradient(90deg, #f97316 1px, transparent 1px)', backgroundSize: '40px 40px' }}
              />
            </>
          )}

          <div className="relative z-10">
            <div className="flex items-center gap-5 mb-12">
              <div className={`w-24 h-24 rounded-3xl flex items-center justify-center overflow-hidden border-2 shadow-2xl ${
                isDark ? 'bg-neutral-800/60 border-orange-500/30 shadow-orange-500/20' : 'bg-white border-orange-200 shadow-orange-200/60'
              }`}>
                <img src="/logo_transparent.png" alt="California Burrito Logo" className="w-20 h-20 object-contain" />
              </div>
              <div>
                <h1 className="text-3xl font-black tracking-tight">California Burrito</h1>
                <p className="text-orange-500 font-bold text-sm flex items-center gap-1 mt-1">
                  <Flame size={13} /> C*B Analytics Engine
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-5">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-500/20 text-orange-500 border border-orange-500/30 flex items-center gap-1.5">
                <Sparkles size={11} /> Software Developer Intern Assessment
              </span>
            </div>

            <h2 className={`text-5xl font-black tracking-tight leading-tight mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Executive
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                Analytics
              </span>
              Dashboard
            </h2>
            <p className={`text-lg leading-relaxed max-w-lg mb-10 ${isDark ? 'text-neutral-400' : 'text-slate-600'}`}>
              Powered by 300,000 real sales transactions across 6 Bangalore outlets.
              Built with Next.js 16, SQLite, Recharts & BurritoGPT Voice AI.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <div key={i} className={`flex items-start gap-3 p-3.5 rounded-xl border transition-colors ${
                    isDark
                      ? 'bg-white/5 border-white/10 hover:bg-white/8'
                      : 'bg-white/70 border-orange-100 hover:bg-white shadow-sm'
                  }`}>
                    <div className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-500 flex items-center justify-center flex-shrink-0">
                      <Icon size={16} />
                    </div>
                    <div>
                      <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>{f.label}</p>
                      <p className={`text-xs ${isDark ? 'text-neutral-500' : 'text-slate-500'}`}>{f.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={`relative z-10 flex items-center gap-8 pt-8 border-t ${isDark ? 'border-white/10' : 'border-orange-200/60'}`}>
            {[
              { val: '3L+', label: 'Records' },
              { val: '6', label: 'Outlets' },
              { val: '14', label: 'Charts' },
              { val: '₹6.95Cr', label: 'Revenue' },
            ].map((s, i) => (
              <div key={i}>
                <p className="text-2xl font-black text-orange-500">{s.val}</p>
                <p className={`text-xs ${isDark ? 'text-neutral-500' : 'text-slate-500'}`}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PANEL — compact on mobile, no scroll needed */}
        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex-1 flex items-center justify-center px-4 py-2 sm:p-12 min-h-0">
            <div className="w-full max-w-md">
              <div className={`backdrop-blur-xl border rounded-2xl sm:rounded-3xl p-4 sm:p-10 shadow-2xl ${
                isDark
                  ? 'bg-neutral-900/90 border-neutral-800 shadow-black/40'
                  : 'bg-white border-slate-200 shadow-slate-200/60'
              }`}>
                <div className="mb-4 sm:mb-8">
                  <div className="flex items-center gap-2 mb-2 sm:mb-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-orange-500/20 text-orange-500 flex items-center justify-center">
                      <Lock size={14} />
                    </div>
                    <span className="text-[10px] sm:text-xs font-bold text-orange-500 uppercase tracking-wider">Secure Access</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black mb-0.5 sm:mb-1">Welcome back 👋</h3>
                  <p className={`text-xs sm:text-sm ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                    Sign in to access the analytics dashboard
                  </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-3 sm:space-y-5">
                  <div>
                    <label className={`block text-[10px] sm:text-xs font-bold mb-1.5 sm:mb-2 uppercase tracking-wider ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                      Username / Email
                    </label>
                    <div className="relative">
                      <div className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-neutral-500' : 'text-slate-400'}`}>
                        <User size={15} />
                      </div>
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className={`w-full pl-9 pr-3 py-2.5 sm:py-3 border rounded-xl text-sm font-medium focus:outline-none focus:border-orange-500 transition-all ${
                          isDark
                            ? 'bg-neutral-800/60 border-neutral-700 text-white placeholder-neutral-500'
                            : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                        }`}
                        placeholder="analyst@californiaburrito.in"
                      />
                    </div>
                  </div>

                  <div>
                    <label className={`block text-[10px] sm:text-xs font-bold mb-1.5 sm:mb-2 uppercase tracking-wider ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                      Password
                    </label>
                    <div className="relative">
                      <div className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-neutral-500' : 'text-slate-400'}`}>
                        <Lock size={15} />
                      </div>
                      <input
                        type={showPass ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={`w-full pl-9 pr-10 py-2.5 sm:py-3 border rounded-xl text-sm font-medium focus:outline-none focus:border-orange-500 transition-all ${
                          isDark
                            ? 'bg-neutral-800/60 border-neutral-700 text-white placeholder-neutral-500'
                            : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                        }`}
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPass(!showPass)}
                        className={`absolute right-3 top-1/2 -translate-y-1/2 transition-colors ${isDark ? 'text-neutral-500 hover:text-neutral-300' : 'text-slate-400 hover:text-slate-600'}`}
                      >
                        {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>

                  <div className="hidden sm:flex items-start gap-2.5 p-3 rounded-xl bg-orange-500/10 border border-orange-500/20">
                    <Sparkles size={14} className="text-orange-500 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-orange-600 leading-relaxed">
                      Credentials are pre-filled for demo. Type anything or just press the button!
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-sm tracking-wide hover:from-orange-600 hover:to-amber-600 transition-all duration-200 flex items-center justify-center gap-2 shadow-xl shadow-orange-500/25 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-wait"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Loading Dashboard…</span>
                      </>
                    ) : (
                      <>
                        <span>Just press me</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </form>

                <p className={`text-center text-[10px] sm:text-xs mt-3 sm:mt-6 ${isDark ? 'text-neutral-600' : 'text-slate-400'}`}>
                  California Burrito · Software Developer Intern Assessment 2025
                </p>
              </div>
            </div>
          </div>

          {/* Taco love footer — good humor, always visible at bottom */}
          <div className={`flex-shrink-0 px-4 py-2 sm:py-3 border-t text-center ${
            isDark ? 'border-neutral-800 bg-neutral-900/80' : 'border-orange-100 bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50'
          }`}>
            <p className={`text-[11px] sm:text-sm font-bold leading-snug ${isDark ? 'text-orange-300' : 'text-orange-700'}`}>
              🌮 I love taco! &nbsp;·&nbsp; California Burrito tacos are elite 🌯 &nbsp;·&nbsp; I want to eat taco daily — breakfast, lunch, AND a midnight snack 😄
            </p>
            <p className={`text-[10px] mt-0.5 ${isDark ? 'text-neutral-500' : 'text-orange-500/80'}`}>
              (Official taco enthusiast disclaimer: charts are serious, cravings are not 🌮)
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
