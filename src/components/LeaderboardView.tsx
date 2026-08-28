/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserProfile, RankTier } from '../types';
import {
  Trophy,
  Award,
  Flame,
  BookOpen,
  HeartHandshake,
  Crown,
  Medal,
  Sparkles,
  ChevronRight,
  ShieldAlert,
  Search,
  Plus,
  Edit,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const LeaderboardView: React.FC = () => {
  const {
    users,
    currentUser,
    updateUserRank,
    setCurrentView,
    language,
    t
  } = useApp();

  const [filterCategory, setFilterCategory] = useState<'ALL' | 'LEADERS' | 'MEMBERS'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [newPoints, setNewPoints] = useState<number>(0);
  const [newLevel, setNewLevel] = useState<number>(1);
  const [newTier, setNewTier] = useState<RankTier>('BRONZE');
  const [newBadgeText, setNewBadgeText] = useState('');
  const [adminNote, setAdminNote] = useState('');

  const isAdmin = ['SUPER_ADMIN', 'ADMIN'].includes(currentUser?.role || '');

  // Calculate sorted rankings
  const rankedUsers = [...users].sort((a, b) => {
    const scoreA = a.rankScore ?? (a.readingStreak * 30 + a.chaptersReadCount * 5 + a.prayersJoinedCount * 2);
    const scoreB = b.rankScore ?? (b.readingStreak * 30 + b.chaptersReadCount * 5 + b.prayersJoinedCount * 2);
    return scoreB - scoreA;
  });

  const filteredRankedUsers = rankedUsers.filter((u) => {
    if (filterCategory === 'LEADERS') {
      if (!['SUPER_ADMIN', 'ADMIN', 'PASTOR', 'EVANGELIST', 'CONTENT_MANAGER', 'MODERATOR'].includes(u.role)) return false;
    } else if (filterCategory === 'MEMBERS') {
      if (['SUPER_ADMIN', 'ADMIN', 'PASTOR', 'EVANGELIST'].includes(u.role)) return false;
    }
    const q = searchQuery.toLowerCase();
    return u.name.toLowerCase().includes(q) || (u.church && u.church.toLowerCase().includes(q));
  });

  const top1 = rankedUsers[0];
  const top2 = rankedUsers[1];
  const top3 = rankedUsers[2];

  const handleOpenEdit = (user: UserProfile) => {
    setEditingUser(user);
    setNewPoints(user.rankScore || 1000);
    setNewLevel(user.rankLevel || 5);
    setNewTier(user.rankTier || 'GOLD');
    setAdminNote(user.adminEndorsement || '');
    setNewBadgeText('');
  };

  const handleSaveRank = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;

    const existingBadges = [...(editingUser.badges || [])];
    if (newBadgeText.trim() && !existingBadges.includes(newBadgeText.trim())) {
      existingBadges.push(newBadgeText.trim());
    }

    updateUserRank(editingUser.id, {
      rankScore: Number(newPoints),
      rankLevel: Number(newLevel),
      rankTier: newTier,
      badges: existingBadges,
      adminEndorsement: adminNote
    });

    confetti({ particleCount: 35 });
    setEditingUser(null);
  };

  const myRankIndex = rankedUsers.findIndex(u => u.id === currentUser?.id) + 1;
  const myScore = currentUser?.rankScore || (currentUser?.readingStreak * 30 + currentUser?.chaptersReadCount * 5 + currentUser?.prayersJoinedCount * 2);

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-[#123A73] via-[#0A2246] to-[#1E4D8C] text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-amber-400/30 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider shadow">
            <Trophy className="h-3.5 w-3.5" />
            <span>{language === 'rw' ? 'Urutonde rw\'Indashyikirwa' : 'Faith & Devotion Leaderboard'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {language === 'rw'
              ? 'Amanota n\'Urwego rw\'Abakoresha mu Kwizera'
              : 'Community Spiritual Ranking & Honors'}
          </h1>
          <p className="text-sm text-slate-200 leading-relaxed">
            {language === 'rw'
              ? 'Igihembo cy\'umurava wo gusoma Bibiliya buri munsi, gusengera abandi, no gukwiza Ubutumwa Bwiza bwa Yesu Kristo.'
              : 'Celebrating believers and leaders who faithfully read God\'s Word, pray for others, and live out the Gospel.'}
          </p>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 items-end">
        {/* 2nd Place */}
        {top2 && (
          <div className="bg-white dark:bg-[#0A182E] p-5 rounded-3xl border-2 border-slate-300 dark:border-slate-700 shadow-md text-center space-y-3 relative order-2 md:order-1">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-slate-400 text-white text-[10px] font-black px-3 py-0.5 rounded-full uppercase shadow">
              🥈 2nd Place
            </div>
            <div className="relative mx-auto w-16 h-16 mt-2">
              <img
                src={top2.avatar}
                alt={top2.name}
                className="w-full h-full rounded-2xl object-cover ring-2 ring-slate-400"
              />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white truncate">{top2.name}</h3>
              <p className="text-xs text-amber-600 dark:text-amber-400 font-bold">{top2.role}</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-around text-xs">
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold">Points</span>
                <span className="font-extrabold text-slate-800 dark:text-white">{top2.rankScore || 1800}</span>
              </div>
              <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold">Streak</span>
                <span className="font-extrabold text-orange-500 flex items-center gap-0.5 justify-center">
                  <Flame className="h-3 w-3 fill-orange-500" />
                  {top2.readingStreak}d
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 1st Place - Champion */}
        {top1 && (
          <div className="bg-gradient-to-b from-amber-500/10 via-white to-white dark:from-amber-500/20 dark:via-[#0A182E] dark:to-[#0A182E] p-6 rounded-3xl border-2 border-amber-400 shadow-xl text-center space-y-3 relative order-1 md:order-2 md:-mt-6">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 text-xs font-black px-4 py-1 rounded-full uppercase shadow-lg flex items-center gap-1">
              <Crown className="h-3.5 w-3.5 fill-slate-950" />
              <span>🥇 Champion of Faith</span>
            </div>
            <div className="relative mx-auto w-20 h-20 mt-3">
              <img
                src={top1.avatar}
                alt={top1.name}
                className="w-full h-full rounded-3xl object-cover ring-4 ring-amber-400 shadow-lg"
              />
            </div>
            <div>
              <h3 className="font-black text-base text-slate-900 dark:text-white truncate">{top1.name}</h3>
              <p className="text-xs text-amber-600 dark:text-amber-400 font-extrabold uppercase tracking-wide">{top1.role}</p>
            </div>
            <div className="bg-amber-500/10 dark:bg-amber-950/40 p-3 rounded-2xl border border-amber-400/40 flex items-center justify-around text-xs">
              <div>
                <span className="text-[10px] text-amber-800 dark:text-amber-300 block font-bold">Faith Points</span>
                <span className="font-black text-base text-amber-900 dark:text-amber-300">{top1.rankScore || 2850}</span>
              </div>
              <div className="h-8 w-px bg-amber-300 dark:bg-amber-800"></div>
              <div>
                <span className="text-[10px] text-amber-800 dark:text-amber-300 block font-bold">Streak</span>
                <span className="font-black text-base text-orange-500 flex items-center gap-0.5 justify-center">
                  <Flame className="h-4 w-4 fill-orange-500" />
                  {top1.readingStreak}d
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 3rd Place */}
        {top3 && (
          <div className="bg-white dark:bg-[#0A182E] p-5 rounded-3xl border-2 border-amber-700/40 dark:border-amber-900/60 shadow-md text-center space-y-3 relative order-3">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-700 text-white text-[10px] font-black px-3 py-0.5 rounded-full uppercase shadow">
              🥉 3rd Place
            </div>
            <div className="relative mx-auto w-16 h-16 mt-2">
              <img
                src={top3.avatar}
                alt={top3.name}
                className="w-full h-full rounded-2xl object-cover ring-2 ring-amber-700"
              />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white truncate">{top3.name}</h3>
              <p className="text-xs text-amber-600 dark:text-amber-400 font-bold">{top3.role}</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-around text-xs">
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold">Points</span>
                <span className="font-extrabold text-slate-800 dark:text-white">{top3.rankScore || 1600}</span>
              </div>
              <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold">Streak</span>
                <span className="font-extrabold text-orange-500 flex items-center gap-0.5 justify-center">
                  <Flame className="h-3 w-3 fill-orange-500" />
                  {top3.readingStreak}d
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* User Personal Ranking Banner */}
      <div className="bg-gradient-to-r from-amber-50 to-amber-100/60 dark:from-amber-950/30 dark:to-amber-900/20 p-5 rounded-3xl border border-amber-300 dark:border-amber-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-black text-lg shadow-md">
            #{myRankIndex}
          </div>
          <div>
            <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
              {language === 'rw' ? 'Umwanya wawe mu banyamurava:' : 'Your Leaderboard Standing:'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {language === 'rw'
                ? `Ufite amanota ${myScore} pts • Urwego rwa Level ${currentUser?.rankLevel || 5}`
                : `You have ${myScore} faith points • Level ${currentUser?.rankLevel || 5}`}
            </p>
          </div>
        </div>

        <button
          onClick={() => setCurrentView('bible')}
          className="px-4 py-2 rounded-2xl bg-[#123A73] dark:bg-amber-400 text-white dark:text-slate-950 text-xs font-bold hover:scale-105 transition-transform"
        >
          {language === 'rw' ? 'Soma Bibiliya ngo wongere amanota' : 'Read Bible to Earn Points'}
        </button>
      </div>

      {/* Controls: Search & Category */}
      <div className="bg-white dark:bg-[#0A182E] p-4 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setFilterCategory('ALL')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              filterCategory === 'ALL'
                ? 'bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {language === 'rw' ? 'Bose' : 'All'}
          </button>
          <button
            onClick={() => setFilterCategory('LEADERS')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              filterCategory === 'LEADERS'
                ? 'bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {language === 'rw' ? 'Abayobozi & Abashumba' : 'Ministers & Staff'}
          </button>
          <button
            onClick={() => setFilterCategory('MEMBERS')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              filterCategory === 'MEMBERS'
                ? 'bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {language === 'rw' ? 'Abizera' : 'Believers'}
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            placeholder={language === 'rw' ? 'Shaka umukoresha...' : 'Search user...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* Rankings Table */}
      <div className="bg-white dark:bg-[#0A182E] rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {filteredRankedUsers.map((u, idx) => {
            const points = u.rankScore ?? (u.readingStreak * 30 + u.chaptersReadCount * 5 + u.prayersJoinedCount * 2);
            const isMe = u.id === currentUser?.id;
            return (
              <div
                key={u.id}
                className={`p-4 flex items-center justify-between gap-4 transition-colors ${
                  isMe
                    ? 'bg-amber-50/70 dark:bg-amber-950/30 font-semibold'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                {/* Left: Position & User Info */}
                <div className="flex items-center gap-3.5">
                  <div className={`h-8 w-8 rounded-xl flex items-center justify-center font-black text-xs ${
                    idx === 0 ? 'bg-amber-400 text-slate-950'
                    : idx === 1 ? 'bg-slate-300 text-slate-900'
                    : idx === 2 ? 'bg-amber-700 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}>
                    #{idx + 1}
                  </div>

                  <img
                    src={u.avatar}
                    alt={u.name}
                    className="h-11 w-11 rounded-2xl object-cover border border-amber-400"
                  />

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                        {u.name}
                      </h4>
                      {isMe && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-amber-400 text-slate-950 font-bold">
                          Mwe
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                      <span>{u.role}</span>
                      {u.church && <span>• {u.church}</span>}
                    </p>
                    {u.badges && u.badges.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {u.badges.map((b, i) => (
                          <span key={i} className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            {b}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Scores & Admin Edit */}
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="font-black text-sm text-amber-600 dark:text-amber-400 block">
                      {points} pts
                    </span>
                    <span className="text-[10px] text-slate-400 flex items-center justify-end gap-1">
                      <Flame className="h-3 w-3 text-orange-500 fill-orange-500" />
                      {u.readingStreak}d streak
                    </span>
                  </div>

                  {isAdmin && (
                    <button
                      id={`edit-rank-${u.id}`}
                      onClick={() => handleOpenEdit(u)}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
                      title="Admin: Hindura amanota n'urwego"
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Admin Quick Ranking Adjustment Modal */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-[#0A182E] rounded-3xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="h-5 w-5 text-amber-500" />
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                  Admin: Gushyira ku Ntera ({editingUser.name})
                </h3>
              </div>
              <button
                onClick={() => setEditingUser(null)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveRank} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Amanota y'Umurava (Faith Points):
                </label>
                <input
                  type="number"
                  value={newPoints}
                  onChange={(e) => setNewPoints(Number(e.target.value))}
                  className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Urwego (Level 1-10):
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={newLevel}
                    onChange={(e) => setNewLevel(Number(e.target.value))}
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Icyiciro (Tier):
                  </label>
                  <select
                    value={newTier}
                    onChange={(e) => setNewTier(e.target.value as RankTier)}
                    className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                  >
                    <option value="CHAMPION">👑 CHAMPION</option>
                    <option value="DIAMOND">💎 DIAMOND</option>
                    <option value="GOLD">🥇 GOLD</option>
                    <option value="SILVER">🥈 SILVER</option>
                    <option value="BRONZE">🥉 BRONZE</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Ongeraho Igihembo / Badge Nshya:
                </label>
                <input
                  type="text"
                  placeholder="urugero: 🌟 Top Evangelist, 🙏 Prayer Giant..."
                  value={newBadgeText}
                  onChange={(e) => setNewBadgeText(e.target.value)}
                  className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Icyemezo n'Icyifuzo cy'Ubuyobozi (Admin Endorsement):
                </label>
                <textarea
                  rows={2}
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  placeholder="Icyemezo cy'ubuyobozi..."
                  className="w-full p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-slate-600 dark:text-slate-300"
                >
                  Reka
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#123A73] dark:bg-amber-400 text-white dark:text-slate-950 font-black"
                >
                  Bika Impinduka
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
