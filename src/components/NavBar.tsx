'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Flame, Sun, Moon, LogOut, UserCircle, LayoutDashboard, Bot, BarChart3 } from 'lucide-react';

interface NavBarProps {
  theme?: 'dark' | 'light';
  onThemeToggle?: () => void;
}

export const NavBar: React.FC<NavBarProps> = ({ theme = 'light', onThemeToggle }) => {
  const router = useRouter();
  const pathname = usePathname();
  const [username, setUsername] = useState('');
  const isDark = theme === 'dark';

  useEffect(() => {
    const user = sessionStorage.getItem('cb_user');
    if (user) setUsername(user);
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('cb_user');
    router.replace('/login');
  };

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '#burritogpt-section', label: 'BurritoGPT', icon: Bot, scroll: true },
    { href: '#charts-section', label: 'Charts', icon: BarChart3, scroll: true },
  ];

  return (
    <>
      {/* ── RUNNING MARQUEE TICKER ── */}
      <div className="w-full bg-gradient-to-r from-orange-600 to-amber-500 text-white text-xs font-bold py-1.5 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="mx-8 flex items-center gap-2">
              🌟 For a mind-blowing experience, open this website on your mobile!
              &nbsp;·&nbsp;
              🔥 California Burrito Analytics Dashboard · 300,000 Records Analyzed
              &nbsp;·&nbsp;
              📱 Best viewed on mobile — try it now!
            </span>
          ))}
        </div>
      </div>

      {/* ── MAIN NAV BAR ── */}
      <nav className={`w-full px-4 sm:px-6 py-3 border-b backdrop-blur-xl transition-colors duration-300 ${
        isDark
          ? 'bg-neutral-900/95 border-neutral-800 text-white'
          : 'bg-white/95 border-slate-200 text-slate-900 shadow-sm'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo + Brand */}
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => router.push('/dashboard')}
          >
            <div className="w-10 h-10 flex-shrink-0">
              <img
                src="/logo_transparent.png"
                alt="California Burrito Logo"
                className="w-full h-full object-contain drop-shadow group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-black leading-tight">California Burrito</p>
              <p className="text-[10px] text-orange-500 font-bold flex items-center gap-1">
                <Flame size={9} /> C*B Analytics Engine
              </p>
            </div>
          </div>

          {/* Nav links — desktop only */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <button
                  key={link.href}
                  onClick={() => {
                    if (link.scroll) {
                      const el = document.getElementById(link.href.replace('#', ''));
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      router.push(link.href);
                    }
                  }}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-orange-500/20 text-orange-500'
                      : isDark
                      ? 'hover:bg-neutral-800 text-neutral-400 hover:text-white'
                      : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon size={14} />
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Right side: theme + profile + logout */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            {onThemeToggle && (
              <button
                onClick={onThemeToggle}
                className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                  isDark
                    ? 'bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border-amber-500/30'
                    : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border-indigo-200'
                }`}
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            )}

            {/* Profile avatar — clickable → /profile */}
            {username && (
              <button
                onClick={() => router.push('/profile')}
                title="View Profile"
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all hover:scale-105 ${
                  isDark
                    ? 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border-neutral-700'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
                }`}
              >
                <UserCircle size={16} className="text-orange-500" />
                <span className="hidden sm:inline max-w-[80px] truncate">{username}</span>
              </button>
            )}

            {/* Logout */}
            {username && (
              <button
                onClick={handleLogout}
                title="Logout"
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/30 transition-all"
              >
                <LogOut size={14} />
                <span className="hidden sm:inline">Logout</span>
              </button>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};
