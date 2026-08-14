'use client';

import React from 'react';
import Image from 'next/image';

interface MediaShowcaseProps {
  theme: 'dark' | 'light';
}

export const MediaShowcase: React.FC<MediaShowcaseProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  const items = [
    {
      title: 'California Burritos & Bowls',
      category: 'Signature Core Menu',
      img: '/images/burrito_hero_banner_1786701604602.png',
      desc: 'Fresh avocado guacamole, slow-cooked meats, and warm grilled tortillas.'
    },
    {
      title: 'Burger Town Gourmet Line up',
      category: 'Top Revenue Category',
      img: '/images/burger_town_item_1786701629085.png',
      desc: 'Generates over 35% of total bill line items across Bangalore outlets.'
    },
    {
      title: 'Sides & Cold Beverages',
      category: 'High Margin Add-Ons',
      img: '/images/fries_drinks_side_1786701649192.png',
      desc: 'Crispy seasoned fries & refreshers attached to 68% of delivery orders.'
    }
  ];

  return (
    <div className={`p-6 rounded-2xl border transition-all duration-300 ${
      isDark
        ? 'bg-neutral-900/90 border-neutral-800 text-white'
        : 'bg-white/90 border-slate-200 text-slate-900 shadow-md'
    }`}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-black flex items-center gap-2">
            Brand & Food Media Visual Showcase
            <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-orange-500/20 text-orange-500 border border-orange-500/30">
              Visual Asset Media
            </span>
          </h3>
          <p className={`text-xs ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
            High-resolution visual product media representing top menu groups
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((it, idx) => (
          <div
            key={idx}
            className={`group rounded-2xl overflow-hidden border transition-all duration-300 hover:scale-[1.02] ${
              isDark ? 'bg-neutral-950 border-neutral-800' : 'bg-slate-50 border-slate-200 shadow-sm'
            }`}
          >
            <div className="relative h-48 w-full overflow-hidden bg-neutral-800">
              <img
                src={it.img}
                alt={it.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-black/70 text-orange-400 backdrop-blur-md border border-orange-500/30">
                {it.category}
              </div>
            </div>
            <div className="p-4">
              <h4 className="text-sm font-black mb-1">{it.title}</h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-neutral-400' : 'text-slate-600'}`}>
                {it.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
