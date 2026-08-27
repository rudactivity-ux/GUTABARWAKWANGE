/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import {
  BookOpen,
  HeartHandshake,
  Sparkles,
  Radio,
  Flame,
  Volume2,
  ChevronRight,
  Shield,
  Compass
} from 'lucide-react';

export const HeroLanding: React.FC = () => {
  const {
    setCurrentView,
    todayDevotional,
    activeAudioTrack,
    setIsPlayingAudio,
    readingStreak,
    adminSettings,
    setIsAiModalOpen
  } = useApp();

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#123A73] via-[#0A2246] to-[#07111F] text-white p-6 sm:p-10 shadow-2xl border border-amber-500/20">
      {/* Subtle divine radiant light background effects */}
      <div className="absolute top-0 right-0 -mt-16 -mr-16 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 -mb-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
        {/* Subtle Faith Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wider uppercase">
          <Sparkles className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
          <span>{adminSettings.tagline}</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight text-white leading-tight">
          {adminSettings.heroHeading}
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-lg text-slate-200/90 max-w-2xl mx-auto font-normal leading-relaxed">
          {adminSettings.heroSubtitle}
        </p>

        {/* Primary & Secondary Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            id="hero-open-bible-btn"
            onClick={() => setCurrentView('bible')}
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#D4AF37] to-[#E6C65C] text-slate-950 font-extrabold text-sm sm:text-base shadow-xl shadow-amber-500/20 hover:scale-105 hover:shadow-amber-500/30 active:scale-95 transition-all flex items-center justify-center gap-2.5"
          >
            <BookOpen className="h-5 w-5" />
            <span>FUNGURA BIBILIYA</span>
          </button>

          <button
            id="hero-go-prayers-btn"
            onClick={() => setCurrentView('prayer')}
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm sm:text-base border border-white/20 hover:border-white/40 backdrop-blur-md active:scale-95 transition-all flex items-center justify-center gap-2.5"
          >
            <HeartHandshake className="h-5 w-5 text-amber-300" />
            <span>JYA MU MASENGESHO</span>
          </button>
        </div>

        {/* Highlight Banner of the Day */}
        <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          {/* Verse of the day card */}
          <div
            onClick={() => setCurrentView('devotional')}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-400/40 hover:bg-white/10 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between text-xs text-amber-300 font-semibold mb-1.5">
              <span className="flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5" />
                <span>Umurongo w'Umunsi</span>
              </span>
              <span className="text-[11px] underline opacity-80 group-hover:opacity-100 flex items-center">
                Soma byose <ChevronRight className="h-3 w-3 inline" />
              </span>
            </div>
            <p className="text-xs text-slate-200 line-clamp-2 italic font-serif">
              "{todayDevotional.verseText}"
            </p>
            <span className="text-[11px] font-bold text-amber-400 mt-2 block">
              {todayDevotional.verseRef}
            </span>
          </div>

          {/* Quick AI spiritual study shortcut */}
          <div
            onClick={() => setIsAiModalOpen(true)}
            className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-400/40 hover:bg-white/10 transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-amber-300 font-semibold mb-1.5">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  <span>GUTABARWAKWANGE AI</span>
                </span>
                <span className="text-[11px] bg-amber-400/20 px-2 py-0.5 rounded text-amber-200">
                  Fasha
                </span>
              </div>
              <p className="text-xs text-slate-300 line-clamp-2">
                Baza igisobanuro cy'umurongo cyangwa gusaba isengesho ryihariye.
              </p>
            </div>
            <span className="text-[11px] text-amber-300 font-medium mt-2 flex items-center gap-1">
              Baza nonaha <ChevronRight className="h-3 w-3" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
