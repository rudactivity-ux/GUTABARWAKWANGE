/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Home,
  BookOpen,
  HeartHandshake,
  PlusCircle,
  Radio,
  MessageSquare,
  Menu,
  X,
  Calendar,
  SunMedium,
  Headphones,
  Bookmark,
  ShieldCheck,
  User,
  Settings,
  Sparkles,
  HelpCircle,
  Search,
  Flame,
  Sun,
  Moon,
  Users,
  ChevronRight,
  ShieldAlert,
  Compass,
  Church,
  Heart,
  CreditCard,
  Phone,
  Mail,
  FileText,
  Cross,
  Trophy,
  Globe
} from 'lucide-react';

const revSaraImg = '/rev_sara_niyigena.jpg';

interface BottomNavProps {
  isOpenMobileMenu?: boolean;
  onCloseMobileMenu?: () => void;
  onOpenPostModal?: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  isOpenMobileMenu,
  onCloseMobileMenu,
  onOpenPostModal
}) => {
  const {
    currentView,
    setCurrentView,
    currentUser,
    featureFlags,
    setIsAiModalOpen,
    adminSettings,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    toggleMobileMenu,
    theme,
    toggleTheme,
    readingStreak,
    globalSearchQuery,
    setGlobalSearchQuery,
    language,
    setLanguage,
    t
  } = useApp();

  const [drawerSearch, setDrawerSearch] = useState('');

  // Combine external prop and internal AppContext state
  const isMenuVisible = isOpenMobileMenu !== undefined ? isOpenMobileMenu : isMobileMenuOpen;

  const handleCloseMenu = () => {
    if (onCloseMobileMenu) onCloseMobileMenu();
    setIsMobileMenuOpen(false);
  };

  const handleNavigate = (viewId: string) => {
    setCurrentView(viewId);
    handleCloseMenu();
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (drawerSearch.trim()) {
      setGlobalSearchQuery(drawerSearch);
      setCurrentView('search');
      handleCloseMenu();
    }
  };

  const isAdminOrStaff = ['SUPER_ADMIN', 'ADMIN', 'MODERATOR', 'PASTOR', 'CONTENT_MANAGER'].includes(
    currentUser?.role || ''
  );

  const mainBottomTabs = [
    { id: 'home', label: 'Ahabanza', icon: Home },
    { id: 'bible', label: 'Bibiliya', icon: BookOpen },
    { id: 'prayer', label: 'Gusenga', icon: HeartHandshake },
    { id: 'live', label: 'Live', icon: Radio, badge: 'Live' },
    { id: 'messages', label: 'Ubutumwa', icon: MessageSquare }
  ];

  const menuSections = [
    {
      title: "📖 Ijambo ry'Imana & Inyigisho",
      items: [
        { id: 'home', label: 'Ahabanza (Dashboard)', sub: 'Urupapuro rwibanze n\'incamake', icon: Home, color: 'text-amber-500', enabled: true },
        { id: 'bible', label: 'Bibiliya Yera (Bible Reader)', sub: 'Soma mu Kinyarwanda & Icyongereza', icon: BookOpen, color: 'text-blue-500', enabled: featureFlags?.bibleReader ?? true },
        { id: 'search', label: 'Gushakisha muri Bibiliya', sub: 'Shaka amagambo cyangwa imirongo', icon: Search, color: 'text-emerald-500', enabled: true },
        { id: 'devotional', label: "Inyigisho y'Umunsi (Devotional)", sub: "Kura mu Ijambo buri munsi", icon: SunMedium, color: 'text-amber-600', enabled: true },
        { id: 'audio-bible', label: 'Bibiliya mu Majwi (Audio Bible)', sub: 'Umva ibitabo & ibice mu majwi', icon: Headphones, color: 'text-purple-500', enabled: featureFlags?.audioBible ?? true }
      ]
    },
    {
      title: "🙏 Amasengesho & Ubumwe",
      items: [
        { id: 'prayer', label: 'Ibyifuzo by\'Amasengesho', sub: 'Sangiza icyifuzo cyangwa sengera abandi', icon: HeartHandshake, color: 'text-rose-500', enabled: featureFlags?.prayerCenter ?? true },
        { id: 'live', label: 'Live Prayer (Ako kanya)', sub: 'Amasengesho y\'ako kanya n\'abakirisito', icon: Radio, color: 'text-red-500', badge: 'LIVE', enabled: featureFlags?.liveStreaming ?? true },
        { id: 'roles', label: 'Abayobozi n\'Inshingano (Roles Directory)', sub: 'Pastors, Moderators, Evangelists, Content Managers', icon: Users, color: 'text-purple-500', enabled: true },
        { id: 'leaderboard', label: 'Urutonde rw\'Umurava (Leaderboard & Ranks)', sub: 'Amanota, Tiers, Ibihembo & Rankings', icon: Trophy, color: 'text-amber-500', enabled: true },
        { id: 'social', label: 'Ubumwe bw\'Abakirisito (Social Feed)', sub: 'Ubuhamya, amashimwe n\'inyandiko', icon: Users, color: 'text-sky-500', enabled: true },
        { id: 'messages', label: 'Ubutumwa (Direct Messages)', sub: 'Ganira mu ibanga n\'abavandimwe', icon: MessageSquare, color: 'text-indigo-500', enabled: featureFlags?.messaging ?? true },
        { id: 'communities', label: 'Amatsinda (Communities)', sub: 'Amatsinda yo gusenga & kwiga Bibiliya', icon: Compass, color: 'text-teal-500', enabled: featureFlags?.communities ?? true },
        { id: 'events', label: 'Amakoraniro & Ibiterane (Events)', sub: 'Ibikorwa, amasengesho n\'ibiterane', icon: Calendar, color: 'text-orange-500', enabled: featureFlags?.events ?? true }
      ]
    },
    {
      title: "🏛️ Abo Turibo & Ubufasha bw'Urubuga",
      items: [
        { id: 'about', label: 'Abo Turibo (About Us)', sub: 'Iyerekwa, Abashumba & Rev. Sara NIYIGENA', icon: Church, color: 'text-amber-500', enabled: true },
        { id: 'giving', label: 'Gutanga Amaturo & Inkunga', sub: 'Gushyigikira ivugabutumwa n\'amasengesho', icon: Heart, color: 'text-rose-500', enabled: true },
        { id: 'support', label: 'Twandikire & Ubufasha', sub: 'Ohereza ikibazo cyangwa icyifuzo', icon: HelpCircle, color: 'text-blue-500', enabled: true },
        { id: 'guidelines', label: 'Amahame y\'Urukundo', sub: 'Amategeko y\'imibanire n\'ubwubahane', icon: ShieldCheck, color: 'text-emerald-500', enabled: true },
        { id: 'faq', label: 'Ibibazo Bikunze Kubazwa (FAQ)', sub: 'Ibisobanuro by\'imikoreshereze', icon: HelpCircle, color: 'text-purple-500', enabled: true },
        { id: 'terms', label: 'Amategeko n\'Amabwiriza', sub: 'Umutekano n\'uburenganzira bwite', icon: FileText, color: 'text-slate-500', enabled: true }
      ]
    },
    {
      title: "👤 Konti & Ibyanjye",
      items: [
        { id: 'profile', label: 'Umwirondoro wanjye', sub: 'Konti, ibyo nabitse n\'uburambe', icon: User, color: 'text-indigo-400', enabled: true }
      ]
    }
  ];

  return (
    <>
      {/* Fixed Mobile Bottom Navigation Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 dark:bg-[#07111F]/95 dark:border-slate-800 px-2 py-1.5 flex items-center justify-around shadow-lg">
        {mainBottomTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentView === tab.id || (tab.id === 'home' && currentView === 'dashboard');
          return (
            <button
              key={tab.id}
              id={`mobile-bottom-${tab.id}`}
              onClick={() => {
                handleNavigate(tab.id);
              }}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all relative ${
                isActive
                  ? 'text-[#123A73] dark:text-amber-400 font-bold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className="relative">
                <Icon className={`h-5 w-5 ${isActive ? 'scale-110' : ''}`} />
                {tab.badge && (
                  <span className="absolute -top-1 -right-2 h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
                )}
              </div>
              <span className="text-[10px] mt-0.5 font-medium">{tab.label}</span>
              {isActive && (
                <span className="absolute bottom-0 w-6 h-0.5 rounded-full bg-[#123A73] dark:bg-amber-400"></span>
              )}
            </button>
          );
        })}

        {/* Center Post Floating Action Button */}
        <button
          id="mobile-create-post-btn"
          onClick={() => {
            if (onOpenPostModal) {
              onOpenPostModal();
            } else {
              handleNavigate('social');
            }
          }}
          className="flex flex-col items-center justify-center p-2.5 rounded-full bg-gradient-to-tr from-[#123A73] to-[#1E4D8C] dark:from-amber-400 dark:to-amber-500 text-white dark:text-slate-950 shadow-lg -mt-5 transition-transform active:scale-95 hover:scale-105 cursor-pointer"
          aria-label="Andika ubutumwa cyangwa icyifuzo cy'amasengesho"
          title="Andika ubutumwa"
        >
          <PlusCircle className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile Drawer Slide-over Menu (Full Screen Modal Drawer) */}
      {isMenuVisible && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop with smooth blur */}
          <div
            id="mobile-drawer-backdrop"
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
            onClick={handleCloseMenu}
          ></div>

          {/* Drawer Sheet Body */}
          <div
            id="mobile-drawer-content"
            className="relative w-full max-w-sm sm:max-w-md bg-white dark:bg-[#0A182E] text-slate-900 dark:text-slate-100 h-full shadow-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-left duration-250 border-r border-slate-200 dark:border-slate-800"
          >
            {/* Drawer Header */}
            <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={revSaraImg}
                      alt="Rev. Sara NIYIGENA"
                      className="h-11 w-11 rounded-2xl object-cover ring-2 ring-amber-400 shadow-md"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900" title="Online"></span>
                  </div>
                  <div>
                    <h2 className="font-extrabold text-sm tracking-tight text-[#123A73] dark:text-amber-400 leading-tight">
                      {adminSettings.siteName}
                    </h2>
                    <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300 flex items-center gap-1">
                      <span>Rev. Sara NIYIGENA</span>
                      <span className="text-[9px] px-1 rounded bg-amber-400 text-slate-950 font-bold">Admin</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {/* Language switch button in drawer */}
                  <button
                    onClick={() => setLanguage(language === 'rw' ? 'en' : 'rw')}
                    className="px-2 py-1 rounded-xl text-xs font-black bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:border-amber-400 transition-colors"
                    title={language === 'rw' ? "Switch to English" : "Hindura mu Kinyarwanda"}
                  >
                    {language === 'rw' ? '🇷🇼 KIN' : '🇬🇧 ENG'}
                  </button>

                  {/* Theme Toggle in drawer header */}
                  <button
                    onClick={toggleTheme}
                    className="p-2 rounded-xl text-slate-600 hover:bg-slate-200/80 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    title={theme === 'dark' ? "Koresha Light mode" : "Koresha Dark mode"}
                  >
                    {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-700" />}
                  </button>

                  {/* Close button */}
                  <button
                    id="close-mobile-menu-btn"
                    onClick={handleCloseMenu}
                    className="p-2 rounded-xl text-slate-600 hover:bg-slate-200/80 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    aria-label="Funga menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Drawer Quick Search */}
              <form onSubmit={handleSearchSubmit} className="mt-3 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Shaka muri Bibiliya, amasengesho..."
                  value={drawerSearch}
                  onChange={(e) => setDrawerSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 text-slate-900 dark:text-slate-100"
                />
              </form>

              {/* Quick Reading Streak & User Chip */}
              <div className="mt-3 flex items-center justify-between px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs">
                <div className="flex items-center gap-2">
                  <Flame className="h-4 w-4 text-amber-600 dark:text-amber-400 fill-amber-500 animate-pulse" />
                  <span className="font-bold text-amber-900 dark:text-amber-300">
                    Iminsi {readingStreak} yo gusoma
                  </span>
                </div>
                <span className="text-[10px] text-amber-700 dark:text-amber-400 font-semibold uppercase">
                  Streak
                </span>
              </div>
            </div>

            {/* Drawer Scrollable Links Container */}
            <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4 divide-y divide-slate-100 dark:divide-slate-800/80">
              {/* Featured AI Pastoral Assistant Card */}
              <div className="pb-1">
                <button
                  id="mobile-drawer-ai-btn"
                  onClick={() => {
                    setIsAiModalOpen(true);
                    handleCloseMenu();
                  }}
                  className="w-full p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/15 via-[#D4AF37]/10 to-amber-500/5 border border-amber-400/40 hover:border-amber-400 flex items-center justify-between text-left transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-amber-500 text-slate-950 shadow-md">
                      <Sparkles className="h-5 w-5 fill-slate-950" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-extrabold text-xs text-amber-950 dark:text-amber-300">
                          GUTABARWAKWANGE AI
                        </span>
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-black bg-amber-400 text-slate-950">
                          AI
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-600 dark:text-slate-400 mt-0.5">
                        Baza ibibazo bya Bibiliya n'ubufasha bwo gusenga
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-amber-600 dark:text-amber-400 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              {/* Categorized Menu List */}
              {menuSections.map((section, idx) => (
                <div key={idx} className={idx > 0 ? "pt-3" : ""}>
                  <p className="px-3 pb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {section.title}
                  </p>
                  <div className="space-y-1">
                    {section.items.filter(item => item.enabled).map((item) => {
                      const Icon = item.icon;
                      const isActive = currentView === item.id || (item.id === 'home' && currentView === 'dashboard');
                      return (
                        <button
                          key={item.id}
                          id={`mobile-drawer-link-${item.id}`}
                          onClick={() => handleNavigate(item.id)}
                          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer ${
                            isActive
                              ? 'bg-[#123A73] text-white dark:bg-amber-500 dark:text-slate-950 font-bold shadow-sm'
                              : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`p-1.5 rounded-lg ${isActive ? 'bg-white/20' : 'bg-slate-100 dark:bg-slate-800'} shrink-0`}>
                              <Icon className={`h-4 w-4 ${isActive ? 'text-white dark:text-slate-950' : item.color}`} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold leading-tight truncate">
                                {item.label}
                              </p>
                              {item.sub && (
                                <p className={`text-[10px] truncate ${isActive ? 'text-white/80 dark:text-slate-900/80' : 'text-slate-400 dark:text-slate-500'}`}>
                                  {item.sub}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0 ml-2">
                            {item.badge && (
                              <span className="px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase bg-red-500 text-white animate-pulse">
                                {item.badge}
                              </span>
                            )}
                            <ChevronRight className={`h-3.5 w-3.5 ${isActive ? 'opacity-90' : 'opacity-40'}`} />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Drawer Footer & Admin Access */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/50 space-y-2">
              {isAdminOrStaff && (
                <button
                  id="mobile-drawer-admin-portal-btn"
                  onClick={() => handleNavigate('admin')}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all cursor-pointer ${
                    currentView === 'admin'
                      ? 'bg-amber-500 text-slate-950 ring-2 ring-amber-400'
                      : 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 hover:brightness-105'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4" />
                    <span>Ikigo cy'Ubuyobozi (Admin Portal)</span>
                  </div>
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}

              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  id="mobile-drawer-about-action-btn"
                  onClick={() => handleNavigate('about')}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100 dark:hover:bg-slate-750 cursor-pointer"
                >
                  <Church className="h-3.5 w-3.5 text-amber-500" />
                  <span>Abo Turibo</span>
                </button>

                <button
                  id="mobile-drawer-support-action-btn"
                  onClick={() => handleNavigate('support')}
                  className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100 dark:hover:bg-slate-750 cursor-pointer"
                >
                  <HelpCircle className="h-3.5 w-3.5 text-blue-500" />
                  <span>Ubufasha & FAQ</span>
                </button>
              </div>

              <div className="pt-1 text-center text-[10px] text-slate-400">
                <span>GUTABARWAKWANGE • Rev. Sara NIYIGENA • Zaburi 121:1-2</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
