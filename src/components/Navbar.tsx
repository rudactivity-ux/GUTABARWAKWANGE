/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  BookOpen,
  Search,
  Bell,
  Sparkles,
  Sun,
  Moon,
  ShieldCheck,
  User,
  Heart,
  Volume2,
  Menu,
  X,
  Radio,
  Flame,
  MessageSquare,
  LogOut,
  ChevronDown,
  Globe,
  Trophy,
  Users
} from 'lucide-react';

interface NavbarProps {
  onOpenMobileMenu?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileMenu = () => {} }) => {
  const {
    currentUser,
    setCurrentUser,
    users,
    theme,
    toggleTheme,
    currentView,
    setCurrentView,
    unreadNotifsCount,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    readingStreak,
    adminSettings,
    setIsAiModalOpen,
    globalSearchQuery,
    setGlobalSearchQuery,
    activeAudioTrack,
    isPlayingAudio,
    setIsPlayingAudio,
    isMobileMenuOpen,
    toggleMobileMenu,
    setIsAuthModalOpen,
    setAuthModalMode,
    language,
    setLanguage,
    t
  } = useApp();

  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);

  const isAdminOrStaff = ['SUPER_ADMIN', 'ADMIN', 'MODERATOR', 'PASTOR', 'CONTENT_MANAGER'].includes(
    currentUser?.role || ''
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (globalSearchQuery.trim()) {
      setCurrentView('search');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-[#07111F]/95 transition-colors">
      {adminSettings.showAnnouncement && adminSettings.announcementBanner && (
        <div className="bg-gradient-to-r from-[#123A73] to-[#0A2246] px-4 py-1.5 text-center text-xs font-medium text-amber-200 flex items-center justify-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse"></span>
          <span>{adminSettings.announcementBanner}</span>
        </div>
      )}

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16 gap-3">
        {/* Left: Mobile Menu & Logo */}
        <div className="flex items-center gap-3">
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => {
              if (onOpenMobileMenu) onOpenMobileMenu();
              toggleMobileMenu();
            }}
            className={`lg:hidden p-2 rounded-xl transition-colors ${
              isMobileMenuOpen
                ? 'bg-amber-500/20 text-amber-600 dark:text-amber-400'
                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
            aria-label={isMobileMenuOpen ? "Funga menu" : "Fungura menu"}
            title={isMobileMenuOpen ? "Funga menu" : "Fungura menu"}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <button
            id="nav-logo-btn"
            onClick={() => setCurrentView('home')}
            className="flex items-center gap-2.5 text-left focus:outline-none group"
          >
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#123A73] to-[#1E4D8C] dark:from-[#D4AF37] dark:to-[#B38F26] p-0.5 shadow-md flex items-center justify-center transition-transform group-hover:scale-105">
              <div className="h-full w-full bg-[#123A73] dark:bg-[#07111F] rounded-[10px] flex items-center justify-center text-amber-400">
                <span className="font-serif font-black text-lg tracking-tighter">G</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base tracking-wide text-[#123A73] dark:text-amber-400">
                  {adminSettings.siteName}
                </span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                  RW
                </span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[200px]">
                Ijambo • Gusenga • Gukundana
              </p>
            </div>
          </button>
        </div>

        {/* Center: Global Search Bar */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md mx-4 relative">
          <input
            id="global-search-input"
            type="text"
            placeholder="Shaka muri Bibiliya, inyigisho, ubutumwa..."
            value={globalSearchQuery}
            onChange={(e) => setGlobalSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800/80 border-none rounded-full text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:ring-2 focus:ring-[#123A73] dark:focus:ring-[#D4AF37] outline-none transition-all"
          />
          <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
        </form>

        {/* Right: Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Reading Streak Pill */}
          <div
            id="streak-counter-pill"
            onClick={() => setCurrentView('bible')}
            title={`Ufite reading streak y'iminsi ${readingStreak}!`}
            className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-[#D4AF37] border border-amber-100 dark:bg-amber-950/40 dark:border-amber-900/50 rounded-full text-xs font-bold tracking-tight cursor-pointer hover:bg-amber-100/60 dark:hover:bg-amber-900/40 transition-colors"
          >
            <span>🔥</span>
            <span>{readingStreak} {language === 'en' ? 'DAYS STREAK' : 'IMINSI'}</span>
          </div>

          {/* Language Switcher Pill */}
          <button
            id="language-toggle-btn"
            onClick={() => setLanguage(language === 'rw' ? 'en' : 'rw')}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-amber-400 dark:hover:border-amber-400 transition-colors"
            title={language === 'rw' ? 'Hindura mu Cyongereza (English)' : 'Hindura mu Kinyarwanda'}
          >
            <Globe className="h-3.5 w-3.5 text-amber-500" />
            <span>{language === 'rw' ? '🇷🇼 KIN' : '🇬🇧 ENG'}</span>
          </button>

          {/* AI Assistant Quick Pill */}
          <button
            id="ai-assistant-nav-btn"
            onClick={() => setIsAiModalOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-amber-500/10 to-amber-600/20 text-amber-900 dark:text-amber-300 border border-amber-300/50 dark:border-amber-500/30 hover:bg-amber-100 dark:hover:bg-amber-950/50 transition-all shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            <span>AI</span>
          </button>

          {/* Mini Audio Controller (if active) */}
          {activeAudioTrack && (
            <button
              id="mini-audio-controller-btn"
              onClick={() => setIsPlayingAudio(!isPlayingAudio)}
              className={`hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
                isPlayingAudio
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
              title="Kanda hano ngo wumve Bibiliya mu majwi"
            >
              <Volume2 className={`h-3.5 w-3.5 ${isPlayingAudio ? 'animate-pulse text-emerald-600' : ''}`} />
              <span className="truncate max-w-[90px]">{activeAudioTrack.bookNameRw} {activeAudioTrack.chapter}</span>
            </button>
          )}

          {/* Theme Switcher */}
          <button
            id="theme-toggle-btn"
            onClick={toggleTheme}
            className="p-2 rounded-full text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            aria-label="Hindura amabara"
            title={theme === 'dark' ? 'Hindura kuri Light Mode' : 'Hindura kuri Dark Mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-600" />}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              id="notifications-nav-btn"
              onClick={() => setShowNotifMenu(!showNotifMenu)}
              className="relative p-2 rounded-full text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
              aria-label="Amatangazo"
            >
              <Bell className="h-4 w-4" />
              {unreadNotifsCount > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center shadow">
                  {unreadNotifsCount}
                </span>
              )}
            </button>

            {showNotifMenu && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white dark:bg-[#0A182E] shadow-2xl border border-slate-200 dark:border-slate-700 py-3 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between px-4 pb-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">Amatangazo Mashya</span>
                  {unreadNotifsCount > 0 && (
                    <button
                      id="mark-all-read-btn"
                      onClick={markAllNotificationsRead}
                      className="text-xs text-[#123A73] dark:text-amber-400 hover:underline font-semibold"
                    >
                      Soma byose
                    </button>
                  )}
                </div>
                <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
                  {notifications.length === 0 ? (
                    <div className="py-6 text-center text-xs text-slate-400">Nta tangazo riraza</div>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => {
                          markNotificationRead(notif.id);
                          setShowNotifMenu(false);
                          if (notif.link.includes('live')) setCurrentView('live');
                          else if (notif.link.includes('prayers')) setCurrentView('prayer');
                          else setCurrentView('feed');
                        }}
                        className={`p-3 text-xs cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${
                          !notif.isRead ? 'bg-amber-50/50 dark:bg-amber-950/20 font-medium' : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <p className="font-semibold text-slate-900 dark:text-slate-100">{notif.title}</p>
                        <p className="text-slate-500 dark:text-slate-400 mt-0.5">{notif.message}</p>
                        <span className="text-[10px] text-slate-400 mt-1 block">
                          {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile & Demo Switcher */}
          <div className="relative">
            <button
              id="user-profile-menu-btn"
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="h-8 w-8 rounded-full object-cover border-2 border-[#123A73] dark:border-amber-400 shadow-sm"
              />
              <ChevronDown className="h-3.5 w-3.5 text-slate-500 hidden sm:block" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white dark:bg-[#0A182E] shadow-2xl border border-slate-200 dark:border-slate-700 py-2 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="h-10 w-10 rounded-full object-cover border border-amber-400"
                    />
                    <div className="overflow-hidden">
                      <p className="font-bold text-sm text-slate-900 dark:text-white truncate">
                        {currentUser.name}
                      </p>
                      <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#123A73]/10 text-[#123A73] dark:bg-amber-950/70 dark:text-amber-300">
                        {currentUser.role}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="py-1 text-xs">
                  <button
                    id="menu-profile-btn"
                    onClick={() => {
                      setCurrentView('profile');
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 flex items-center gap-2.5 text-slate-700 dark:text-slate-200"
                  >
                    <User className="h-4 w-4 text-[#123A73] dark:text-amber-400" />
                    Konti Yanjye & Umwirondoro
                  </button>

                  <button
                    id="menu-open-register-btn"
                    onClick={() => {
                      setAuthModalMode('register');
                      setIsAuthModalOpen(true);
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400 font-bold"
                  >
                    <Sparkles className="h-4 w-4 text-emerald-500" />
                    Fungura Konti Nshya (Pastor, Evangelist, User)
                  </button>

                  <button
                    id="menu-open-login-btn"
                    onClick={() => {
                      setAuthModalMode('login');
                      setIsAuthModalOpen(true);
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 flex items-center gap-2.5 text-blue-600 dark:text-blue-400 font-bold"
                  >
                    <User className="h-4 w-4 text-blue-500" />
                    Kwinjira Muri Konti (Login)
                  </button>

                  <button
                    id="menu-roles-directory-btn"
                    onClick={() => {
                      setCurrentView('roles');
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 flex items-center gap-2.5 text-slate-700 dark:text-slate-200"
                  >
                    <Users className="h-4 w-4 text-purple-500" />
                    <span>{t('rolesDirectory')}</span>
                  </button>

                  <button
                    id="menu-leaderboard-btn"
                    onClick={() => {
                      setCurrentView('leaderboard');
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 flex items-center gap-2.5 text-slate-700 dark:text-slate-200"
                  >
                    <Trophy className="h-4 w-4 text-amber-500" />
                    <span>{t('leaderboard')}</span>
                  </button>

                  <button
                    id="menu-saved-verses-btn"
                    onClick={() => {
                      setCurrentView('saved');
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/60 flex items-center gap-2.5 text-slate-700 dark:text-slate-200"
                  >
                    <BookOpen className="h-4 w-4 text-emerald-600" />
                    {t('savedVerses')}
                  </button>

                  <button
                    id="menu-admin-portal-btn"
                    onClick={() => {
                      setCurrentView('admin');
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 bg-amber-500/10 hover:bg-amber-500/20 flex items-center gap-2.5 text-amber-900 dark:text-amber-300 font-semibold"
                  >
                    <ShieldCheck className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    Ikigo cy'Ubuyobozi (Admin Suite)
                  </button>

                  {/* Fast Switch Demo Persona */}
                  <div className="px-4 pt-3 pb-1 border-t border-slate-100 dark:border-slate-800 mt-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                      Hindura Umukoresha (Demo Switcher):
                    </p>
                    <div className="space-y-1">
                      {users.map((u) => (
                        <button
                          key={u.id}
                          id={`switch-user-${u.id}`}
                          onClick={() => {
                            setCurrentUser(u);
                            setShowUserMenu(false);
                          }}
                          className={`w-full text-left px-2 py-1 rounded-lg text-[11px] flex items-center justify-between transition-colors ${
                            currentUser.id === u.id
                              ? 'bg-[#123A73] text-white font-bold dark:bg-amber-500 dark:text-slate-900'
                              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span className="truncate">{u.name}</span>
                          <span className="text-[9px] opacity-75">{u.role}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
