/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SAMPLE_VERSES, BIBLE_BOOKS } from '../data/seedData';
import { BibleVerse } from '../types';
import {
  Search,
  BookOpen,
  Sparkles,
  Bookmark,
  Share2,
  Copy,
  Check,
  Flame,
  ChevronRight,
  Filter
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const BibleSearch: React.FC = () => {
  const {
    globalSearchQuery,
    setGlobalSearchQuery,
    setSelectedVerseForReader,
    setCurrentView,
    toggleBookmark,
    isVerseBookmarked,
    isBookmarked: isBookmarkedFn,
    setIsAiModalOpen,
    setAiInitialPrompt
  } = useApp();

  const [selectedTopic, setSelectedTopic] = useState<string>('');
  const [testamentFilter, setTestamentFilter] = useState<'ALL' | 'OT' | 'NT'>('ALL');
  const [copiedVerseId, setCopiedVerseId] = useState<string | null>(null);

  const curatedTopics = [
    { label: 'Gutabarwa (Help / Deliverance)', query: 'gutabarwa' },
    { label: 'Kwizera & Ibyiringiro (Faith)', query: 'kwizera' },
    { label: 'Urukundo & Imbabazi (Love & Mercy)', query: 'urukundo' },
    { label: 'Amahoro mu Mitima (Peace)', query: 'amahoro' },
    { label: 'Gukira Indwara (Healing)', query: 'gukira' },
    { label: 'Uburinzi (Protection)', query: 'kukurinda' },
    { label: 'Intsinzi (Victory)', query: 'intsinzi' },
    { label: 'Gusenga (Prayer)', query: 'gusenga' }
  ];

  const activeQuery = globalSearchQuery || selectedTopic;

  // Filter verses
  const searchResults: BibleVerse[] = SAMPLE_VERSES.filter((verse) => {
    const book = BIBLE_BOOKS.find(b => b.id === verse.bookId);
    const testament = verse.testament || book?.testament || 'OT';
    if (testamentFilter !== 'ALL' && testament !== testamentFilter) return false;
    if (!activeQuery.trim()) return true;

    const q = activeQuery.toLowerCase();
    const rwText = (verse.textKinyarwanda || '').toLowerCase();
    const enText = (verse.textEnglish || verse.textKJV || '').toLowerCase();
    const bookRw = (verse.bookNameRw || '').toLowerCase();
    const bookEn = (verse.bookName || verse.bookNameEn || '').toLowerCase();

    return (
      rwText.includes(q) ||
      enText.includes(q) ||
      bookRw.includes(q) ||
      bookEn.includes(q)
    );
  });

  const handleCopy = (verse: BibleVerse) => {
    const text = `"${verse.textKinyarwanda}" — ${verse.bookNameRw} ${verse.chapter}:${verse.verse}`;
    navigator.clipboard.writeText(text);
    setCopiedVerseId(verse.id);
    setTimeout(() => setCopiedVerseId(null), 2000);
  };

  const handleOpenInReader = (verse: BibleVerse) => {
    setSelectedVerseForReader({
      bookId: verse.bookId,
      chapter: verse.chapter,
      verse: verse.verse
    });
    setCurrentView('bible');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16">
      {/* Search Header */}
      <div className="bg-white dark:bg-[#0A182E] p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-700 dark:text-amber-400">
          <Search className="h-4 w-4" />
          <span>Gushakisha muri Bibiliya Yera (Semantic Bible Search)</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-slate-900 dark:text-white">
          Shakisha Ijambo ry'Imana ku Ngingo Iyo ari Yo Yose
        </h1>

        {/* Big Search Bar Input */}
        <div className="relative">
          <input
            id="bible-search-input"
            type="text"
            placeholder="Andika ijambo, umurongo, cyangwa ingingo (urugero: gutabarwa, amahoro, Zaburi 121, gukira indwara)..."
            value={globalSearchQuery}
            onChange={(e) => {
              setGlobalSearchQuery(e.target.value);
              setSelectedTopic('');
            }}
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-500"
          />
          <Search className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
        </div>

        {/* Filter Controls: Testament Filters & AI Help */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Isezerano:
            </span>
            {(['ALL', 'OT', 'NT'] as const).map((filter) => (
              <button
                key={filter}
                id={`filter-testament-${filter}`}
                onClick={() => setTestamentFilter(filter)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                  testamentFilter === filter
                    ? 'bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950 shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {filter === 'ALL' ? 'Byose' : filter === 'OT' ? 'Isezerano rya Kera' : 'Isezerano Rishya'}
              </button>
            ))}
          </div>

          <button
            id="ask-ai-search-deep-btn"
            onClick={() => {
              setAiInitialPrompt(
                activeQuery
                  ? `Shaka imirongo ya Bibiliya n'inyigisho yimbitse ku ngingo: "${activeQuery}". Mfasha kuyisobanukirwa mu buryo bw'umwuka.`
                  : 'Mfasha kumenya imirongo y\'ingenzi ya Bibiliya ifasha mu bihe byo gucika intege no gushaka gutabarwa n\'Imana.'
              );
              setIsAiModalOpen(true);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-900/60 font-bold text-xs flex items-center gap-1.5 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-all"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            <span>Baza AI Ishakishe Byimbitse</span>
          </button>
        </div>
      </div>

      {/* Suggested Topic Filter Chips */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
          Ingingo Zikunze Gushakishwa (Popular Biblical Topics):
        </span>
        <div className="flex flex-wrap gap-2">
          {curatedTopics.map((topic) => {
            const isSelected = selectedTopic === topic.query;
            return (
              <button
                key={topic.query}
                id={`topic-chip-${topic.query}`}
                onClick={() => {
                  setSelectedTopic(isSelected ? '' : topic.query);
                  setGlobalSearchQuery('');
                }}
                className={`px-3 py-1.5 rounded-2xl text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 shadow-md scale-105'
                    : 'bg-white dark:bg-[#0A182E] text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 hover:border-amber-400'
                }`}
              >
                {topic.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Search Results List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-1">
          <span>
            Ibyavuyemo: <strong>{searchResults.length}</strong> imirongo ya Bibiliya
          </span>
          {activeQuery && <span>Shakisha: "{activeQuery}"</span>}
        </div>

        {searchResults.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-[#0A182E] rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
            <Search className="h-10 w-10 text-slate-300 mx-auto" />
            <h3 className="font-bold text-base text-slate-700 dark:text-slate-300">
              Nta murongo wabonetse ku ijambo "{activeQuery}"
            </h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Gerageza gushakisha mu yandi magambo cyangwa ukoreshe GUTABARWAKWANGE AI kugira ngo iguhe ubufasha.
            </p>
          </div>
        ) : (
          searchResults.map((verse) => {
            const isBookmarked =
              typeof isVerseBookmarked === 'function'
                ? isVerseBookmarked(verse.id)
                : typeof isBookmarkedFn === 'function'
                ? isBookmarkedFn(verse.id)
                : false;
            return (
              <div
                key={verse.id}
                className="p-5 rounded-3xl bg-white dark:bg-[#0A182E] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3 hover:border-amber-400/50 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-sm text-[#123A73] dark:text-amber-400 font-serif">
                    {verse.bookNameRw} {verse.chapter}:{verse.verse}
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                    {verse.bookName || verse.bookNameEn}
                  </span>
                </div>

                <p className="text-sm font-serif italic text-slate-800 dark:text-slate-200 leading-relaxed">
                  "{verse.textKinyarwanda}"
                </p>

                <p className="text-xs text-slate-400 font-serif italic">
                  KJV: "{verse.textKJV || verse.textEnglish}"
                </p>

                {/* Card Actions */}
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      id={`copy-result-${verse.id}`}
                      onClick={() => handleCopy(verse)}
                      className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold flex items-center gap-1"
                      title="Kopera"
                    >
                      {copiedVerseId === verse.id ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                      <span className="text-[11px]">{copiedVerseId === verse.id ? 'Byakopiwe!' : 'Kopera'}</span>
                    </button>

                    <button
                      id={`bookmark-result-${verse.id}`}
                      onClick={() => toggleBookmark(verse)}
                      className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 ${
                        isBookmarked
                          ? 'text-amber-600 dark:text-amber-400 font-bold'
                          : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                      title="Bika umurongo"
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
                      <span className="text-[11px]">{isBookmarked ? 'Wabitswe' : 'Bika'}</span>
                    </button>
                  </div>

                  <button
                    id={`open-reader-result-${verse.id}`}
                    onClick={() => handleOpenInReader(verse)}
                    className="px-3 py-1.5 rounded-xl bg-[#123A73]/10 hover:bg-[#123A73]/20 dark:bg-amber-400/10 dark:hover:bg-amber-400/20 text-[#123A73] dark:text-amber-400 font-bold text-xs flex items-center gap-1 transition-colors"
                  >
                    <span>Soma muri Bibiliya</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
