/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  SunMedium,
  BookOpen,
  HeartHandshake,
  Calendar,
  Share2,
  Bookmark,
  Sparkles,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const DevotionalView: React.FC = () => {
  const {
    todayDevotional,
    devotionals,
    setCurrentView,
    setSelectedVerseForReader,
    setIsAiModalOpen,
    setAiInitialPrompt
  } = useApp();

  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    const text = `INYIGISHO Y'UMUNSI: "${todayDevotional.title}"\n"${todayDevotional.verseText}" — ${todayDevotional.verseRef}\n\nSoma byose kuri GUTABARWAKWANGE`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    confetti({ particleCount: 25 });
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-16">
      {/* Devotional Hero Card */}
      <div className="bg-white dark:bg-[#0A182E] rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
        {/* Header Tag */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <SunMedium className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-amber-700 dark:text-amber-400">
                Inyigisho y'Umunsi (Daily Devotional)
              </span>
              <p className="text-xs text-slate-400">{todayDevotional.date}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="share-devotional-btn"
              onClick={handleShare}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Share2 className="h-3.5 w-3.5" />}
              <span>{copied ? 'Byakopiwe!' : 'Sangiza'}</span>
            </button>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-4xl font-extrabold font-serif text-[#123A73] dark:text-white leading-tight">
          {todayDevotional.title}
        </h1>

        {/* Scripture Box */}
        <div className="p-6 rounded-3xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              Ijambo ry'Imana ry'Umunsi:
            </span>
            <button
              id="open-devotional-bible-btn"
              onClick={() => {
                setSelectedVerseForReader({ bookId: 'PSA', chapter: 121 });
                setCurrentView('bible');
              }}
              className="text-xs font-bold text-[#123A73] dark:text-amber-400 underline flex items-center gap-1"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Fungura {todayDevotional.verseRef}</span>
            </button>
          </div>
          <p className="text-base sm:text-lg font-serif italic text-slate-900 dark:text-slate-100 leading-relaxed">
            "{todayDevotional.verseText}"
          </p>
          <span className="text-sm font-bold text-amber-700 dark:text-amber-400 block pt-1">
            — {todayDevotional.verseRef}
          </span>
        </div>

        {/* Meditation Body */}
        <div className="space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            Guzirikana ku Ijambo (Spiritual Reflection):
          </h3>
          <p className="whitespace-pre-wrap">
            {todayDevotional.thought}
          </p>
        </div>

        {/* Guided Prayer */}
        <div className="p-6 rounded-3xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 space-y-2">
          <h4 className="text-xs font-bold uppercase text-[#123A73] dark:text-blue-400 flex items-center gap-2">
            <HeartHandshake className="h-4 w-4" />
            <span>Isengesho ry'Umunsi (Guided Prayer):</span>
          </h4>
          <p className="text-sm italic text-slate-800 dark:text-slate-200 font-serif leading-relaxed">
            "{todayDevotional.guidedPrayer}"
          </p>
        </div>

        {/* Daily Reading Plan */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Gahunda yo Gusoma Bibiliya y'uyu Munsi:
            </span>
            <p className="font-extrabold text-sm text-slate-900 dark:text-white">
              {todayDevotional.readingPlanRef}
            </p>
          </div>

          <button
            id="devotional-ask-ai-reflection-btn"
            onClick={() => {
              setAiInitialPrompt(`Mfasha kwinjira mu mizi y'inyigisho ya none: "${todayDevotional.title}" (${todayDevotional.verseRef}). Ni izihe ngero zifatika nshobora kubakira ku buzima bwanjye?`);
              setIsAiModalOpen(true);
            }}
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow transition-all flex items-center gap-1.5"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Iga byimbitse na GUTABARWAKWANGE AI</span>
          </button>
        </div>
      </div>
    </div>
  );
};
