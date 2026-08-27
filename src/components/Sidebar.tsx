/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Home,
  BookOpen,
  HeartHandshake,
  Users,
  Radio,
  MessageSquare,
  Calendar,
  SunMedium,
  Headphones,
  Bookmark,
  Bell,
  User,
  Settings,
  ShieldAlert,
  Sparkles,
  HelpCircle,
  Cross,
  ChevronRight,
  Church,
  Heart
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const {
    currentView,
    setCurrentView,
    currentUser,
    unreadNotifsCount,
    featureFlags,
    setIsAiModalOpen,
    readingStreak
  } = useApp();

  const isAdminOrStaff = ['SUPER_ADMIN', 'ADMIN', 'MODERATOR', 'PASTOR', 'CONTENT_MANAGER'].includes(
    currentUser.role
  );

  const navItems = [
    { id: 'dashboard', label: 'Ahabanza', subLabel: 'Home', icon: Home, enabled: true },
    { id: 'bible', label: 'Bibiliya', subLabel: 'Bible', icon: BookOpen, enabled: featureFlags.bibleReader },
    { id: 'prayer', label: 'Gusenga', subLabel: 'Prayer', icon: HeartHandshake, enabled: featureFlags.prayerCenter },
    { id: 'live', label: 'Live Prayer', subLabel: 'Ako Kanya', icon: Radio, enabled: featureFlags.liveStreaming, badge: 'LIVE' },
    { id: 'social', label: 'Umuryango', subLabel: 'Community', icon: Users, enabled: true },
    { id: 'messages', label: 'Ubutumwa', subLabel: 'Messages', icon: MessageSquare, enabled: featureFlags.messaging },
    { id: 'communities', label: 'Amatsinda', subLabel: 'Groups', icon: Users, enabled: featureFlags.communities },
    { id: 'events', label: 'Amakoraniro', subLabel: 'Events', icon: Calendar, enabled: featureFlags.events },
    { id: 'devotional', label: 'Inyigisho', subLabel: 'Devotional', icon: SunMedium, enabled: true },
    { id: 'audio-bible', label: 'Mu Majwi', subLabel: 'Audio Bible', icon: Headphones, enabled: featureFlags.audioBible },
    { id: 'about', label: 'Abo Turibo', subLabel: 'About Us', icon: Church, enabled: true },
    { id: 'giving', label: 'Amaturo', subLabel: 'Giving', icon: Heart, enabled: true },
    { id: 'support', label: 'Ubufasha', subLabel: 'Support & FAQ', icon: HelpCircle, enabled: true },
    { id: 'profile', label: 'Ibyo Nabitse', subLabel: 'Saved', icon: Bookmark, enabled: true }
  ];

  const getInitials = (name?: string) => {
    if (!name) return 'GW';
    return name
      .split(' ')
      .filter(Boolean)
      .map(part => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'GW';
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-[#123A73] border-r border-white/10 shrink-0 text-white h-[calc(100vh-5rem)] sticky top-20 rounded-3xl shadow-xl overflow-hidden select-none justify-between p-4 my-2">
      {/* Brand Header */}
      <div className="px-2 py-3 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#D4AF37] rounded-xl flex items-center justify-center shadow-lg shadow-[#D4AF37]/20 text-white font-serif font-black text-lg">
            G
          </div>
          <div>
            <span className="text-white font-bold text-base tracking-tight uppercase block leading-none">
              Gutabarwa
            </span>
            <span className="text-[10px] text-amber-300/80 font-serif tracking-wider">
              YOHANA 3:16
            </span>
          </div>
        </div>
      </div>

      {/* Navigation list */}
      <nav className="flex-1 px-1 py-3 space-y-1 overflow-y-auto pr-1">
        {navItems.filter(item => item.enabled).map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <div
              key={item.id}
              id={`sidebar-nav-${item.id}`}
              onClick={() => setCurrentView(item.id as any)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-all ${
                isActive
                  ? 'bg-white/15 text-white font-semibold shadow-inner border border-white/10'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#D4AF37]' : 'text-white/60'}`} />
                <span className="text-xs uppercase tracking-wide font-medium">
                  {item.label}
                </span>
              </div>
              {item.badge && (
                <span className="px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase bg-red-500 text-white animate-pulse">
                  {item.badge}
                </span>
              )}
            </div>
          );
        })}

        {/* AI Assistant Banner button inside sidebar */}
        <div className="pt-2">
          <div
            id="sidebar-ai-assistant-btn"
            onClick={() => setIsAiModalOpen(true)}
            className="p-3 rounded-xl bg-gradient-to-r from-amber-500/20 to-[#D4AF37]/10 border border-[#D4AF37]/30 hover:border-[#D4AF37]/60 cursor-pointer transition-all"
          >
            <div className="flex items-center gap-2 text-amber-300 text-xs font-bold mb-0.5">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span className="uppercase tracking-wider text-[11px]">GUTABARWAKWANGE AI</span>
            </div>
            <p className="text-[10px] text-white/70 leading-tight">
              Baza ibibazo ku Ijambo ry'Imana n'amasengesho.
            </p>
          </div>
        </div>
      </nav>

      {/* Bottom section: User Profile Snippet & Admin */}
      <div className="pt-3 border-t border-white/10 space-y-2">
        {isAdminOrStaff && (
          <button
            id="sidebar-admin-portal-btn"
            onClick={() => setCurrentView('admin')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
              currentView === 'admin'
                ? 'bg-[#D4AF37] text-[#123A73]'
                : 'text-amber-300 bg-amber-500/10 hover:bg-amber-500/20'
            }`}
          >
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>Admin Portal</span>
            </div>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          </button>
        )}

        {/* Sleek User Profile Badge */}
        <div
          id="sidebar-user-profile-badge"
          onClick={() => setCurrentView('profile')}
          className="flex items-center gap-3 p-2.5 bg-black/25 hover:bg-black/35 rounded-xl cursor-pointer transition-all border border-white/5"
        >
          <div className="w-8 h-8 rounded-lg bg-[#D4AF37] text-[#123A73] flex items-center justify-center text-xs font-black shrink-0 shadow-sm">
            {getInitials(currentUser.name)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-white font-semibold truncate leading-tight">
              {currentUser.name}
            </p>
            <p className="text-[10px] text-white/50 truncate italic">
              {currentUser.role.replace('_', ' ')}
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />
        </div>
      </div>
    </aside>
  );
};

