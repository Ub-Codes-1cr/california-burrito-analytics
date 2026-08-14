'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { NavBar } from '@/components/NavBar';
import { UserCircle, Mail, Shield, Database, BarChart3, Bot, LogOut, ArrowLeft, Flame, CheckCircle, Star } from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [theme, setTheme] = useState<'dark' | 'light'>('light');

  useEffect(() => {
    const user = sessionStorage.getItem('cb_user');
    if (!user) {
      router.replace('/login');
    } else {
      setUsername(user);
    }
    const savedTheme = sessionStorage.getItem('cb_theme') as 'dark' | 'light' | null;
    if (savedTheme) setTheme(savedTheme);
  }, [router]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    sessionStorage.setItem('cb_theme', next);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('cb_user');
    router.replace('/login');
  };

  const isDark = theme === 'dark';

  const stats = [
    { icon: Database, label: 'Records Analyzed', value: '3,00,000' },
    { icon: BarChart3, label: 'Charts Accessed', value: '14' },
    { icon: Bot, label: 'AI Queries Made', value: 'Unlimited' },
    { icon: Star, label: 'Assessment Status', value: 'Submitted ✓' },
  ];

  const perms = [
    'View all outlet analytics',
    'Export CSV reports',
    'Access BurritoGPT AI',
    'Run revenue simulations',
    'View outlet benchmarking radar',
    'Toggle Light / Dark mode',
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-neutral-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
      <NavBar theme={theme} onThemeToggle={toggleTheme} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">

        {/* Back button */}
        <button
          onClick={() => router.back()}
          className={`flex items-center gap-2 text-sm font-bold transition-all hover:gap-3 ${isDark ? 'text-neutral-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </button>

        {/* Profile Hero Card */}
        <div className={`p-8 rounded-3xl border relative overflow-hidden ${
          isDark ? 'bg-neutral-900/80 border-neutral-800' : 'bg-white border-slate-200 shadow-lg'
        }`}>
          {/* Decorative background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl" />

          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center shadow-xl shadow-orange-500/30 flex-shrink-0">
              <span className="text-white text-3xl font-black uppercase">
                {username ? username.charAt(0) : 'A'}
              </span>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-2xl font-black capitalize">{username || 'Analyst'}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-500/15 text-emerald-600 border border-emerald-500/30 flex items-center gap-1">
                  <CheckCircle size={10} /> Active Session
                </span>
              </div>
              <p className={`text-sm mb-3 ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
                {username}@californiaburrito.in
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-500/15 text-orange-600 border border-orange-500/30 flex items-center gap-1">
                  <Flame size={11} /> C*B Analytics Access
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/15 text-indigo-600 border border-indigo-500/30 flex items-center gap-1">
                  <Shield size={11} /> Software Developer Intern
                </span>
              </div>
            </div>

            {/* Logout button */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/30 transition-all flex-shrink-0"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className={`p-5 rounded-2xl border text-center transition-all hover:scale-105 ${
                isDark ? 'bg-neutral-900/80 border-neutral-800' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-500 flex items-center justify-center mx-auto mb-3">
                  <Icon size={20} />
                </div>
                <p className="text-xl font-black">{s.value}</p>
                <p className={`text-xs mt-1 ${isDark ? 'text-neutral-500' : 'text-slate-500'}`}>{s.label}</p>
              </div>
            );
          })}
        </div>

        {/* Account Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Account info */}
          <div className={`p-6 rounded-2xl border ${isDark ? 'bg-neutral-900/80 border-neutral-800' : 'bg-white border-slate-200 shadow-sm'}`}>
            <h2 className="text-base font-black mb-5 flex items-center gap-2">
              <UserCircle size={18} className="text-orange-500" />
              Account Details
            </h2>
            <div className="space-y-4">
              {[
                { label: 'Display Name', value: username || 'analyst' },
                { label: 'Email', value: `${username}@californiaburrito.in` },
                { label: 'Role', value: 'Software Developer Intern' },
                { label: 'Organisation', value: 'California Burrito — HR Team' },
                { label: 'Assessment', value: 'Technical Assessment (Revised)' },
              ].map((row, i) => (
                <div key={i} className={`flex items-start justify-between gap-4 pb-3 border-b last:border-0 last:pb-0 ${isDark ? 'border-neutral-800' : 'border-slate-100'}`}>
                  <span className={`text-xs font-bold ${isDark ? 'text-neutral-500' : 'text-slate-400'}`}>{row.label}</span>
                  <span className="text-xs font-bold text-right truncate max-w-[55%]">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Permissions */}
          <div className={`p-6 rounded-2xl border ${isDark ? 'bg-neutral-900/80 border-neutral-800' : 'bg-white border-slate-200 shadow-sm'}`}>
            <h2 className="text-base font-black mb-5 flex items-center gap-2">
              <Shield size={18} className="text-orange-500" />
              Access Permissions
            </h2>
            <div className="space-y-3">
              {perms.map((p, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={12} />
                  </div>
                  <span className="text-xs font-semibold">{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tech stack used */}
        <div className={`p-6 rounded-2xl border ${isDark ? 'bg-neutral-900/80 border-neutral-800' : 'bg-white border-slate-200 shadow-sm'}`}>
          <h2 className="text-base font-black mb-4">🛠️ Built With</h2>
          <div className="flex flex-wrap gap-2">
            {['Next.js 16', 'TypeScript', 'Tailwind CSS', 'Recharts', 'SQLite', 'BurritoGPT AI', 'Web Speech API', 'Python ETL', 'Vercel', 'GitHub'].map((t, i) => (
              <span key={i} className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                isDark ? 'bg-neutral-800 border-neutral-700 text-neutral-300' : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}>{t}</span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
