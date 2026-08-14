'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Bot, Flame, BarChart3, Mic, Zap, Store, Lock, User, Eye, EyeOff, Sparkles, TrendingUp, Database, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('analyst@californiaburrito.in');
  const [password, setPassword] = useState('CB@Analytics2025');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [theme] = useState<'dark'>('dark');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Store "logged in" user in sessionStorage
    const displayName = username.split('@')[0] || username || 'analyst';
    sessionStorage.setItem('cb_user', displayName);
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
    <main className="min-h-screen bg-neutral-950 text-white flex overflow-hidden">

      {/* LEFT PANEL — Branding & Features */}
      <div className="hidden lg:flex flex-col justify-between w-[55%] relative overflow-hidden p-12">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 via-neutral-950 to-amber-900/20" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -translate-x-32 -translate-y-32" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl translate-x-32 translate-y-32" />

        {/* Decorative grid */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />

        <div className="relative z-10">
          {/* Logo + Brand */}
          <div className="flex items-center gap-4 mb-16">
            <div className="w-16 h-16 rounded-2xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center overflow-hidden">
              <img src="/logo_transparent.png" alt="CB Logo" className="w-12 h-12 object-contain" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight">California Burrito</h1>
              <p className="text-orange-400 text-sm font-bold">C*B Analytics Engine</p>
            </div>
          </div>

          {/* Hero heading */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-500/20 text-orange-400 border border-orange-500/30 flex items-center gap-1.5">
                <Flame size={12} /> Software Developer Intern Assessment
              </span>
            </div>
            <h2 className="text-5xl font-black tracking-tight leading-tight mb-4">
              Executive
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">
                Analytics
              </span>
              Dashboard
            </h2>
            <p className="text-neutral-400 text-lg leading-relaxed max-w-lg">
              Powered by 300,000 real sales transactions across 6 Bangalore outlets.
              Built with Next.js 16, SQLite, Recharts & BurritoGPT Voice AI.
            </p>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-2 gap-3">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/8 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{f.label}</p>
                    <p className="text-xs text-neutral-500">{f.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom stats bar */}
        <div className="relative z-10 flex items-center gap-6 pt-8 border-t border-white/10">
          {[
            { val: '3L+', label: 'Records' },
            { val: '6', label: 'Outlets' },
            { val: '14', label: 'Charts' },
            { val: '₹6.95Cr', label: 'Revenue' },
          ].map((s, i) => (
            <div key={i}>
              <p className="text-xl font-black text-orange-400">{s.val}</p>
              <p className="text-xs text-neutral-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL — Login Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12 relative">
        {/* Mobile-only logo */}
        <div className="lg:hidden flex items-center gap-3 mb-10">
          <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center overflow-hidden">
            <img src="/logo_transparent.png" alt="CB Logo" className="w-9 h-9 object-contain" />
          </div>
          <div>
            <p className="font-black text-lg">California Burrito</p>
            <p className="text-orange-400 text-xs font-bold flex items-center gap-1">
              <Flame size={10} /> C*B Analytics Engine
            </p>
          </div>
        </div>

        <div className="w-full max-w-md">
          {/* Card */}
          <div className="bg-neutral-900/90 backdrop-blur-xl border border-neutral-800 rounded-3xl p-8 sm:p-10 shadow-2xl">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center">
                  <Lock size={16} />
                </div>
                <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">Secure Access</span>
              </div>
              <h3 className="text-2xl font-black mb-1">Welcome back</h3>
              <p className="text-neutral-400 text-sm">Sign in to access the analytics dashboard</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              {/* Username */}
              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-2 uppercase tracking-wider">Username / Email</label>
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500">
                    <User size={16} />
                  </div>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-neutral-800/60 border border-neutral-700 rounded-xl text-sm font-medium text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 transition-all"
                    placeholder="analyst@californiaburrito.in"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-bold text-neutral-400 mb-2 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500">
                    <Lock size={16} />
                  </div>
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-11 py-3 bg-neutral-800/60 border border-neutral-700 rounded-xl text-sm font-medium text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500 transition-all"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 transition-colors"
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Info tip */}
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-orange-500/10 border border-orange-500/20">
                <Sparkles size={14} className="text-orange-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-orange-300 leading-relaxed">
                  Credentials are pre-filled for demo. You can type anything or just press the button below.
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black text-sm tracking-wide hover:from-orange-600 hover:to-amber-600 transition-all duration-200 flex items-center justify-center gap-2 shadow-xl shadow-orange-500/25 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-wait"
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

            {/* Footer note */}
            <p className="text-center text-xs text-neutral-600 mt-6">
              California Burrito · Software Developer Intern Assessment 2025
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
