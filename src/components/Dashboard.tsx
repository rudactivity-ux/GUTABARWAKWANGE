/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Flame,
  BookOpen,
  Bookmark,
  HeartHandshake,
  Radio,
  Sparkles,
  ChevronRight,
  Volume2,
  Share2,
  Calendar,
  Users,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Clock,
  Send,
  HelpCircle
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const {
    currentUser,
    setCurrentView,
    readingStreak,
    incrementStreak,
    todayDevotional,
    prayerRequests,
    prayForRequest,
    liveRooms,
    posts,
    bibleBookmarks,
    activeAudioTrack,
    setActiveAudioTrack,
    isPlayingAudio,
    setIsPlayingAudio,
    setSelectedVerseForReader,
    setIsAiModalOpen,
    setAiInitialPrompt,
    users
  } = useApp();

  const activeLive = (liveRooms || []).find(r => r.isLive) || (liveRooms || [])[0];
  const pendingPrayers = (prayerRequests || []).slice(0, 3);
  const recentPosts = (posts || []).slice(0, 2);
  const onlineUsers = (users || []).slice(0, 4);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Welcome & Subtitle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <span>Murakaza neza, {currentUser.name}</span>
            <span className="text-[#D4AF37] text-xl">✨</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            "Ujye ushaka Imana, Ijambo ryayo n'abavandimwe bawe." — <span className="text-[#123A73] dark:text-[#D4AF37] font-semibold">GUTABARWAKWANGE</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="dash-quick-read-bible-btn"
            onClick={() => setCurrentView('bible')}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-[#123A73] text-white hover:bg-[#0A2246] dark:bg-[#D4AF37] dark:text-slate-950 dark:hover:bg-[#c49f2e] transition-all flex items-center gap-1.5 shadow-sm"
          >
            <BookOpen className="h-4 w-4" />
            <span>Komeza Gusoma</span>
          </button>

          <button
            id="dash-ask-ai-btn"
            onClick={() => {
              setAiInitialPrompt('Mfasha gusobanukirwa n\'Ijambo ry\'uyu munsi no gusenga.');
              setIsAiModalOpen(true);
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-50 text-amber-900 hover:bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-900/50 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="h-4 w-4 text-[#D4AF37]" />
            <span>AI Assistant</span>
          </button>
        </div>
      </div>

      {/* Main Sleek Interface Grid (8 cols / 4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left / Main Column (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Hero: Umurongo w'Umunsi (Verse of the Day) */}
          <div className="relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#123A73] to-[#0A264D] text-white shadow-xl">
            {/* Background gold blur effect */}
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#D4AF37] opacity-15 rounded-full blur-3xl pointer-events-none"></div>

            <span className="inline-block px-3 py-1 bg-[#D4AF37] text-[#123A73] text-[10px] font-bold rounded-md mb-4 tracking-widest uppercase shadow-sm">
              UMURONGO W'UMUNSI
            </span>

            <p className="text-lg sm:text-2xl font-serif italic mb-4 leading-relaxed text-white">
              "{todayDevotional.verseText}"
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-[#D4AF37] font-bold text-sm tracking-wide">
                — {todayDevotional.verseRef}
              </span>

              <div className="flex items-center gap-2">
                <button
                  id="dash-devotional-details-btn"
                  onClick={() => setCurrentView('devotional')}
                  className="px-3.5 py-1.5 bg-white/10 hover:bg-white/20 rounded-full text-xs font-semibold text-white transition-colors flex items-center gap-1.5"
                >
                  <span>Soma Inyigisho</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <button
                  id="dash-devotional-share-btn"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: 'Umurongo w\'Umunsi - GUTABARWAKWANGE',
                        text: `"${todayDevotional.verseText}" — ${todayDevotional.verseRef}`
                      }).catch(() => {});
                    }
                  }}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                  title="Sangiza abandi"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 2-Column Action Cards (Continue Reading & Upcoming Live) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Card 1: Continue Reading */}
            <div className="bg-white dark:bg-[#0A182E] p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-xs text-[#123A73] dark:text-amber-400 uppercase tracking-wide mb-3">
                  Komeza Gusoma
                </h3>
                <div
                  id="dash-quick-resume-box"
                  onClick={() => {
                    setSelectedVerseForReader({ bookId: 'PSA', chapter: 121 });
                    setCurrentView('bible');
                  }}
                  className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 bg-[#123A73]/10 dark:bg-amber-400/10 text-[#123A73] dark:text-amber-400 rounded-lg flex items-center justify-center font-bold text-lg shrink-0">
                    📖
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-slate-900 dark:text-white truncate">
                      Zaburi 121
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      Gutabarwa kwanjye guturuka ku Uwiteka
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span>Ibice: 8/8 birasomwe</span>
                <span className="text-[#123A73] dark:text-amber-400 font-bold hover:underline cursor-pointer" onClick={() => setCurrentView('bible')}>
                  Fungura →
                </span>
              </div>
            </div>

            {/* Card 2: Upcoming / Live Prayer Room */}
            <div className="bg-white dark:bg-[#0A182E] p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-xs text-[#123A73] dark:text-amber-400 uppercase tracking-wide">
                    Amasengesho
                  </h3>
                  {activeLive?.isLive ? (
                    <span className="flex items-center gap-1 text-[10px] text-red-500 font-bold uppercase animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> AKO KANYA
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400 uppercase font-medium">Biteganyijwe</span>
                  )}
                </div>

                <div className="flex items-center gap-3.5 bg-[#123A73]/5 dark:bg-slate-800/60 p-3.5 rounded-xl border border-[#123A73]/10 dark:border-slate-700">
                  <div className="w-10 h-10 bg-red-500/10 text-red-600 rounded-xl flex items-center justify-center shrink-0">
                    <Radio className="w-5 h-5 animate-pulse" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-xs text-slate-900 dark:text-white truncate">
                      {activeLive?.title || 'Amasengesho yo mu Gitondo'}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {activeLive?.viewersCount || 120} bari gusenga • {activeLive?.host.name || 'Pastor Emmanuel'}
                    </p>
                  </div>
                </div>
              </div>

              <button
                id="dash-join-live-room-btn"
                onClick={() => setCurrentView('live')}
                className="mt-3 w-full py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
              >
                <Radio className="w-3.5 h-3.5" />
                <span>Injira mu Masengesho</span>
              </button>
            </div>
          </div>

          {/* Prayer Requests Feed Card */}
          <div className="bg-white dark:bg-[#0A182E] p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-[#123A73] dark:text-amber-400 uppercase tracking-wide">
                Ibyifuzo by'Amasengesho
              </h3>
              <button
                id="dash-see-all-prayers-btn"
                onClick={() => setCurrentView('prayer')}
                className="text-xs font-bold text-[#D4AF37] hover:underline"
              >
                REBA BYOSE
              </button>
            </div>

            <div className="space-y-4">
              {pendingPrayers.map((prayer) => (
                <div
                  key={prayer.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-700/50"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={prayer.author.avatar}
                      alt={prayer.author.name}
                      className="w-9 h-9 rounded-full object-cover border border-[#D4AF37] shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-900 dark:text-white">
                          {prayer.author.name}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {prayer.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-0.5">
                        {prayer.description}
                      </p>
                    </div>
                  </div>

                  <button
                    id={`dash-pray-btn-${prayer.id}`}
                    onClick={() => prayForRequest(prayer.id)}
                    className={`shrink-0 flex items-center justify-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full transition-all ${
                      prayer.prayedByMe
                        ? 'bg-emerald-600 text-white'
                        : 'text-[#123A73] dark:text-amber-300 bg-[#123A73]/10 dark:bg-amber-400/10 hover:bg-[#123A73]/20'
                    }`}
                  >
                    <span>🙏</span>
                    <span>{prayer.prayedByMe ? 'Narisengeye' : 'NDASENGERA'} ({prayer.prayingUsersCount})</span>
                  </button>
                </div>
              ))}
            </div>

            <button
              id="dash-open-prayer-create-btn"
              onClick={() => setCurrentView('prayer')}
              className="w-full py-2.5 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 hover:border-[#123A73] dark:hover:border-amber-400 transition-colors flex items-center justify-center gap-1.5"
            >
              <span>+ Tanga Icyifuzo cy'Amasengesho</span>
            </button>
          </div>
        </div>

        {/* Right Column (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Spiritual Stats Card (Umwirondoro wawe) */}
          <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 className="font-bold text-sm text-[#123A73] dark:text-amber-400 uppercase tracking-wide mb-4">
              Imibare n'Iterambere ryawe
            </h3>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl text-center">
                <span className="text-2xl font-black text-[#123A73] dark:text-white block">
                  {currentUser.chaptersReadCount}
                </span>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">
                  Ibice Byasomwe
                </span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl text-center">
                <span className="text-2xl font-black text-[#D4AF37] block">
                  {currentUser.prayersJoinedCount}
                </span>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">
                  Amasengesho
                </span>
              </div>
            </div>

            {/* Reading Goal Progress */}
            <div className="p-4 border border-dashed border-slate-200 dark:border-slate-700 rounded-2xl">
              <div className="flex justify-between text-xs font-bold mb-2">
                <span className="text-slate-700 dark:text-slate-300">Intego: Bibiliya Yose</span>
                <span className="text-[#D4AF37]">34%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-[#D4AF37] h-full rounded-full transition-all" style={{ width: '34%' }}></div>
              </div>
              <p className="text-[10px] text-slate-400 mt-2">
                Usigaje ibice 784 kugira ngo urangize Isezerano rya Kera n'Isezerano Rishya.
              </p>
            </div>
          </div>

          {/* Fellowship & Online Members Card */}
          <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-sm text-[#123A73] dark:text-amber-400 uppercase tracking-wide">
                Umuryango Online
              </h3>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
            </div>

            <div className="space-y-3">
              {onlineUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="relative">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-[#0A182E]"></span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                        {user.name}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {user.role.replace('_', ' ')}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setCurrentView('messages')}
                    className="p-1.5 text-slate-400 hover:text-[#123A73] dark:hover:text-[#D4AF37] transition-colors"
                    title="Ohereza ubutumwa"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Quick Action Prompt Box */}
            <div className="bg-[#123A73] p-4 rounded-2xl text-center text-white space-y-2">
              <p className="text-white text-xs font-bold uppercase tracking-wider">
                GIRA ICYO UVUGA
              </p>
              <p className="text-[11px] text-white/70">
                Sangiza abavandimwe ubuhamya, ijambo ryakugiriye umumaro cyangwa tangiza isengesho.
              </p>
              <button
                id="dash-post-cta-btn"
                onClick={() => setCurrentView('feed')}
                className="w-full py-2.5 bg-[#D4AF37] hover:bg-[#c49f2e] text-[#123A73] text-[11px] font-black rounded-xl uppercase tracking-wider transition-all shadow-md mt-1"
              >
                Tangiza Icyigisho / Senga
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

