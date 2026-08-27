/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PrayerCategory, PrayerRequest } from '../types';
import {
  HeartHandshake,
  PlusCircle,
  CheckCircle2,
  Lock,
  Globe,
  Tag,
  Sparkles,
  Share2,
  Flag,
  MessageCircle,
  Flame,
  X,
  Filter
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const PrayerCenter: React.FC = () => {
  const {
    currentUser,
    prayerRequests,
    createPrayerRequest,
    prayForRequest,
    markPrayerAnswered,
    createReport,
    setIsAiModalOpen,
    setAiInitialPrompt
  } = useApp();

  const [activeTab, setActiveTab] = useState<'ALL' | 'MY_PRAYERS' | 'ANSWERED'>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [showNewPrayerModal, setShowNewPrayerModal] = useState(false);
  const [showAnsweredModalForId, setShowAnsweredModalForId] = useState<string | null>(null);
  const [testimonyText, setTestimonyText] = useState('');

  // New Prayer Request Form State
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newCategory, setNewCategory] = useState<PrayerCategory>('Kwizera (Faith)');
  const [newIsPrivate, setNewIsPrivate] = useState(false);

  const categories: PrayerCategory[] = [
    'Ubuzima (Health)',
    'Umuryango (Family)',
    'Kwizera (Faith)',
    'Akazi n\'Ubukungu (Work/Finance)',
    'Amashuri (Education)',
    'Urukundo n\'Ubukwe (Relationships)',
    'Gushima (Thanksgiving)',
    'Ibindi (Other)'
  ];

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDescription.trim()) return;

    createPrayerRequest({
      title: newTitle,
      description: newDescription,
      category: newCategory,
      isPrivate: newIsPrivate,
      tags: [newCategory.split(' ')[0], 'Amasengesho']
    });

    setNewTitle('');
    setNewDescription('');
    setShowNewPrayerModal(false);
  };

  const handleConfirmAnswered = (prayerId: string) => {
    if (!testimonyText.trim()) return;
    markPrayerAnswered(prayerId, testimonyText);
    setShowAnsweredModalForId(null);
    setTestimonyText('');
  };

  // Filter prayers
  const filteredPrayers = prayerRequests.filter((prayer) => {
    if (activeTab === 'MY_PRAYERS' && prayer.author.id !== currentUser.id) return false;
    if (activeTab === 'ANSWERED' && !prayer.isAnswered) return false;
    if (selectedCategory !== 'ALL' && prayer.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#123A73] via-[#0E2C58] to-[#1E4D8C] rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-amber-500/20 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
              <HeartHandshake className="h-3.5 w-3.5" />
              <span>Gusenga • Kwinginga • Gushima</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-serif">
              "Isengesho ryawe rirumvikana."
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 mt-1 max-w-xl">
              Ntimukagire icyo mwiganyira, ahubwo muri byose ibyo mushaka bimenywe n'Imana mu masengesho no kwinginga hamwe no gushima. (Abafilipi 4:6)
            </p>
          </div>

          <button
            id="open-new-prayer-modal-btn"
            onClick={() => setShowNewPrayerModal(true)}
            className="px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 shrink-0 active:scale-95"
          >
            <PlusCircle className="h-4 w-4" />
            <span>Tanga Icyifuzo cy'Amasengesho</span>
          </button>
        </div>

        {/* Quick Tabs */}
        <div className="flex items-center gap-2 pt-3 border-t border-white/10">
          <button
            id="tab-all-prayers"
            onClick={() => setActiveTab('ALL')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'ALL'
                ? 'bg-white text-[#123A73] shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
          >
            Ibyifuzo Byose ({prayerRequests.length})
          </button>

          <button
            id="tab-my-prayers"
            onClick={() => setActiveTab('MY_PRAYERS')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'MY_PRAYERS'
                ? 'bg-white text-[#123A73] shadow-sm'
                : 'text-slate-300 hover:text-white hover:bg-white/10'
            }`}
          >
            Ibyifuzo Byanjye ({prayerRequests.filter(p => p.author.id === currentUser.id).length})
          </button>

          <button
            id="tab-answered-prayers"
            onClick={() => setActiveTab('ANSWERED')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'ANSWERED'
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'text-amber-300 hover:text-amber-200 hover:bg-white/10'
            }`}
          >
            ✨ Amasengesho Yashubijwe ({prayerRequests.filter(p => p.isAnswered).length})
          </button>
        </div>
      </div>

      {/* Category Pills Filter */}
      <div className="bg-white dark:bg-[#0A182E] p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex items-center gap-2 overflow-x-auto">
        <Filter className="h-4 w-4 text-slate-400 shrink-0 ml-1" />
        <button
          id="category-filter-all"
          onClick={() => setSelectedCategory('ALL')}
          className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-colors ${
            selectedCategory === 'ALL'
              ? 'bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          Ibyiciro Byose
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            id={`category-filter-${cat}`}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-colors ${
              selectedCategory === cat
                ? 'bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Prayer Requests Cards List */}
      <div className="space-y-4">
        {filteredPrayers.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-[#0A182E] rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
            <HeartHandshake className="h-10 w-10 text-slate-300 mx-auto" />
            <h3 className="font-bold text-base text-slate-700 dark:text-slate-300">
              Nta cyifuzo cy'amasengesho kiraboneka muri iki cyiciro
            </h3>
            <p className="text-xs text-slate-400">
              Ba uwa mbere mu gusaba amasengesho no gukomezanya n'umuryango w'abizera.
            </p>
          </div>
        ) : (
          filteredPrayers.map((prayer) => {
            const isMyPrayer = prayer.author.id === currentUser.id;

            return (
              <div
                key={prayer.id}
                id={`prayer-card-${prayer.id}`}
                className={`p-6 rounded-3xl bg-white dark:bg-[#0A182E] border shadow-sm space-y-4 transition-all ${
                  prayer.isAnswered
                    ? 'border-amber-400/80 bg-amber-50/20 dark:bg-amber-950/10'
                    : 'border-slate-200/80 dark:border-slate-800'
                }`}
              >
                {/* Top Author & Status Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={prayer.author.avatar}
                      alt={prayer.author.name}
                      className="h-10 w-10 rounded-full object-cover border border-amber-400"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-white">
                          {prayer.author.name}
                        </span>
                        {prayer.isPrivate && (
                          <span className="flex items-center gap-1 text-[10px] text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                            <Lock className="h-3 w-3" /> Yihariye
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400">
                        {new Date(prayer.createdAt).toLocaleDateString()} • {prayer.category}
                      </span>
                    </div>
                  </div>

                  {prayer.isAnswered ? (
                    <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-400 text-slate-950 flex items-center gap-1.5 shadow-sm">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>ISENGESHO RYASUBIJWE</span>
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      🙏 {prayer.prayingUsersCount} Bari gusenga
                    </span>
                  )}
                </div>

                {/* Prayer Title & Description */}
                <div>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                    {prayer.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-2 leading-relaxed whitespace-pre-wrap">
                    {prayer.description}
                  </p>
                </div>

                {/* Answered Testimony Box (if answered) */}
                {prayer.isAnswered && prayer.answeredTestimony && (
                  <div className="p-4 rounded-2xl bg-amber-100/70 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700/60 space-y-1">
                    <span className="text-xs font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                      <span>UBUHAMYA BW'IMANA (TESTIMONY):</span>
                    </span>
                    <p className="text-xs italic text-slate-800 dark:text-slate-200">
                      "{prayer.answeredTestimony}"
                    </p>
                  </div>
                )}

                {/* Bottom Action Buttons */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {/* NDASENGERA Button */}
                    <button
                      id={`pray-btn-${prayer.id}`}
                      onClick={() => prayForRequest(prayer.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-2 ${
                        prayer.prayedByMe
                          ? 'bg-emerald-600 text-white shadow-md'
                          : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-950/60 dark:text-emerald-300'
                      }`}
                    >
                      <HeartHandshake className="h-4 w-4" />
                      <span>{prayer.prayedByMe ? 'Narisengeye' : 'NDASENGERA'}</span>
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-black/10">
                        {prayer.prayingUsersCount}
                      </span>
                    </button>

                    {/* Ask AI for Guided Prayer on this topic */}
                    <button
                      id={`ai-guide-prayer-${prayer.id}`}
                      onClick={() => {
                        setAiInitialPrompt(`Mpa isengesho ryiza ryo gusengera icyifuzo cyitwa "${prayer.title}": "${prayer.description}" n'imirongo ya Bibiliya ihuye na cyo.`);
                        setIsAiModalOpen(true);
                      }}
                      className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold flex items-center gap-1"
                      title="Saba AI isengesho rijyanye n'iki cyifuzo"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                      <span className="text-[11px] hidden sm:inline">Isengesho rya AI</span>
                    </button>
                  </div>

                  {/* If author, show Mark Answered Button */}
                  {isMyPrayer && !prayer.isAnswered && (
                    <button
                      id={`mark-answered-btn-${prayer.id}`}
                      onClick={() => setShowAnsweredModalForId(prayer.id)}
                      className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs shadow-sm transition-all flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Imana Yashubije (Tanga Ubuhamya)</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* New Prayer Request Modal */}
      {showNewPrayerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white dark:bg-[#0A182E] rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <HeartHandshake className="h-5 w-5 text-[#123A73] dark:text-amber-400" />
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  Tanga Icyifuzo cy'Amasengesho
                </h3>
              </div>
              <button
                id="close-new-prayer-modal-btn"
                onClick={() => setShowNewPrayerModal(false)}
                className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Umutwe w'Icyifuzo (Title) *
                </label>
                <input
                  id="new-prayer-title-input"
                  type="text"
                  required
                  placeholder="Urugero: Gusengera ubuzima bwa mama, intsinzi mu bizamini..."
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Icyiciro (Category) *
                </label>
                <select
                  id="new-prayer-category-select"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as PrayerCategory)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Ibisobanuro by'Amasengesho (Description) *
                </label>
                <textarea
                  id="new-prayer-desc-input"
                  required
                  rows={4}
                  placeholder="Sobanura neza icyifuzo cyawe kugira ngo abavandimwe bagushyigikire mu masengesho..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-500"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  id="new-prayer-private-check"
                  type="checkbox"
                  checked={newIsPrivate}
                  onChange={(e) => setNewIsPrivate(e.target.checked)}
                  className="h-4 w-4 rounded text-[#123A73] focus:ring-amber-400"
                />
                <label htmlFor="new-prayer-private-check" className="text-xs text-slate-600 dark:text-slate-300">
                  Gira iki cyifuzo ibanga (Private - gusa abapasiteri n'abashinzwe amasengesho nibo bakibona)
                </label>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2">
                <button
                  type="button"
                  id="cancel-new-prayer-btn"
                  onClick={() => setShowNewPrayerModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Reka
                </button>
                <button
                  type="submit"
                  id="submit-new-prayer-btn"
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-[#123A73] text-white hover:bg-[#0A2246] dark:bg-amber-400 dark:text-slate-950 shadow-md"
                >
                  Ohereza Icyifuzo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Mark Answered Prayer Modal */}
      {showAnsweredModalForId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white dark:bg-[#0A182E] rounded-3xl shadow-2xl border border-amber-400 p-6 space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-amber-500" />
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                  Tanga Ubuhamya bwo Gushima Imana
                </h3>
              </div>
              <button
                id="close-testimony-modal-btn"
                onClick={() => setShowAnsweredModalForId(null)}
                className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300">
              Sangiza abavandimwe uburyo Imana yasubije iri sengesho kugira ngo bibahe ibyiringiro n'imbaraga zo gukomeza kwizera!
            </p>

            <div>
              <textarea
                id="testimony-text-input"
                rows={4}
                required
                placeholder="Andika ubuhamya bwawe hano (urugero: Imana yanyumvise, ibizamini byagenze neza...)"
                value={testimonyText}
                onChange={(e) => setTestimonyText(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                id="cancel-testimony-btn"
                onClick={() => setShowAnsweredModalForId(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Reka
              </button>
              <button
                type="button"
                id="confirm-testimony-btn"
                onClick={() => handleConfirmAnswered(showAnsweredModalForId)}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-md"
              >
                Shyira Ubuhamya Ahagaragara ✨
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
