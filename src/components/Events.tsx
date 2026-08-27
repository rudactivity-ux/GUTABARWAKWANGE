/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  Check,
  PlusCircle,
  Share2,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const Events: React.FC = () => {
  const { events, toggleAttendEvent } = useApp();
  const [filterType, setFilterType] = useState('ALL');

  const filteredEvents = events.filter((e) => {
    if (filterType === 'ONLINE' && !e.isOnline) return false;
    if (filterType === 'PHYSICAL' && e.isOnline) return false;
    return true;
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#123A73] via-[#0E2C58] to-[#1E4D8C] rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-amber-500/20 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
          <Calendar className="h-4 w-4" />
          <span>Amakoraniro, Ibitaramo & Amahugurwa</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold font-serif">
          Ibikorwa by'Abakirisito n'Amakoraniro
        </h1>
        <p className="text-xs sm:text-sm text-slate-200 max-w-2xl">
          Kurikirana ibitaramo byo kuramya, amahugurwa y'urubyiruko, amakoraniro y'amasengesho n'ibiterane.
        </p>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2">
        {['ALL', 'PHYSICAL', 'ONLINE'].map((ft) => (
          <button
            key={ft}
            id={`event-filter-${ft}`}
            onClick={() => setFilterType(ft)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
              filterType === ft
                ? 'bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            {ft === 'ALL' ? 'Byose' : ft === 'PHYSICAL' ? 'Ahabera Imbonankubone (Physical)' : 'Online / Live'}
          </button>
        ))}
      </div>

      {/* Event Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((evt) => (
          <div
            key={evt.id}
            id={`event-card-${evt.id}`}
            className="rounded-3xl bg-white dark:bg-[#0A182E] border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-all"
          >
            <div>
              {/* Image */}
              <div className="h-40 relative overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={evt.bannerUrl}
                  alt={evt.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#123A73] text-white">
                  {evt.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-5 space-y-3">
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white leading-snug">
                  {evt.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                  {evt.description}
                </p>

                <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                    <span>{evt.date} • {evt.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-red-500 shrink-0" />
                    <span className="truncate">{evt.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <Users className="h-3 w-3" />
                  <span>{evt.attendeesCount} Bazitabira</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-5 pt-0">
              <button
                id={`attend-event-btn-${evt.id}`}
                onClick={() => {
                  toggleAttendEvent(evt.id);
                  if (!evt.isAttending) {
                    confetti({ particleCount: 30 });
                  }
                }}
                className={`w-full py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  evt.isAttending
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-[#123A73] hover:bg-[#0A2246] text-white dark:bg-amber-400 dark:text-slate-950 shadow'
                }`}
              >
                {evt.isAttending ? <Check className="h-4 w-4 text-emerald-600" /> : <PlusCircle className="h-4 w-4" />}
                <span>{evt.isAttending ? 'Nzaba Mpari (RSVP\'d)' : 'Nzitabira Iki Gikorwa'}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
