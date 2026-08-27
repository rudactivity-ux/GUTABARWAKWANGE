/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Users, PlusCircle, Check, Search, Shield, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Communities: React.FC = () => {
  const { communities, joinCommunity, setCurrentView } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');

  const filteredCommunities = communities.filter((c) => {
    if (categoryFilter !== 'ALL' && c.category !== categoryFilter) return false;
    if (!searchQuery.trim()) return true;
    return c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.description.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#123A73] via-[#0E2C58] to-[#1E4D8C] rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-amber-500/20 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
          <Users className="h-4 w-4" />
          <span>Amatsinda n'Imiryango y'Abakirisito</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold font-serif">
          Gusangira Ubuzima mu Muryango w'Abizera
        </h1>
        <p className="text-xs sm:text-sm text-slate-200 max-w-2xl">
          Injira mu matsinda y'urubyiruko, ababyeyi, korali, abarwanyi b'amasengesho no kwiga Bibiliya.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:max-w-xs">
          <input
            id="community-search-input"
            type="text"
            placeholder="Shakisha itsinda..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-500"
          />
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          {['ALL', 'Youth', 'Prayer', 'Worship', 'Family', 'Bible Study'].map((cat) => (
            <button
              key={cat}
              id={`community-cat-${cat}`}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-colors ${
                categoryFilter === cat
                  ? 'bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {cat === 'ALL' ? 'Byose' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Communities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCommunities.map((comm) => (
          <div
            key={comm.id}
            id={`community-card-${comm.id}`}
            className="rounded-3xl bg-white dark:bg-[#0A182E] border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-all"
          >
            <div>
              {/* Cover Image */}
              <div className="h-36 relative overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={comm.coverImage}
                  alt={comm.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-black/60 backdrop-blur-md text-white border border-white/20">
                  {comm.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    {comm.name}
                  </h3>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                  {comm.description}
                </p>

                <div className="flex items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span>👥 {comm.membersCount} Abanyamuryango</span>
                  <span>💬 {comm.postsCount} Ubutumwa</span>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-5 pt-0">
              <button
                id={`join-community-btn-${comm.id}`}
                onClick={() => {
                  joinCommunity(comm.id);
                  if (!comm.isJoined) {
                    confetti({ particleCount: 35, spread: 50 });
                  }
                }}
                className={`w-full py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  comm.isJoined
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-[#123A73] hover:bg-[#0A2246] text-white dark:bg-amber-400 dark:text-slate-950 shadow'
                }`}
              >
                {comm.isJoined ? <Check className="h-4 w-4 text-emerald-600" /> : <PlusCircle className="h-4 w-4" />}
                <span>{comm.isJoined ? 'Uri Umunyamuryango (Joined)' : 'Injira muri iri Tsinda'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
