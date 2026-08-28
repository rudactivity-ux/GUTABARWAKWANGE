/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { HeroLanding } from './components/HeroLanding';
import { Dashboard } from './components/Dashboard';
import { BibleReader } from './components/BibleReader';
import { BibleSearch } from './components/BibleSearch';
import { PrayerCenter } from './components/PrayerCenter';
import { LivePrayer } from './components/LivePrayer';
import { SocialFeed } from './components/SocialFeed';
import { Messaging } from './components/Messaging';
import { Communities } from './components/Communities';
import { Events } from './components/Events';
import { DevotionalView } from './components/DevotionalView';
import { AudioBible } from './components/AudioBible';
import { UserProfileView } from './components/UserProfile';
import { AdminDashboard } from './components/AdminDashboard';
import { LegalAndSupport } from './components/LegalAndSupport';
import { AiAssistantModal } from './components/AiAssistantModal';
import { PostComposer } from './components/PostComposer';
import { AuthModal } from './components/AuthModal';
import {
  Sparkles,
  BookOpen,
  HeartHandshake,
  Shield,
  Heart,
  ExternalLink,
  Church,
  Cross,
  X
} from 'lucide-react';

const AppContent: React.FC = () => {
  const { currentView, setCurrentView, adminSettings, setIsAiModalOpen, toggleMobileMenu } = useApp();
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'landing':
        return <HeroLanding />;
      case 'home':
      case 'dashboard':
        return <Dashboard />;
      case 'bible':
        return <BibleReader />;
      case 'bible-search':
      case 'search':
        return <BibleSearch />;
      case 'prayer':
      case 'prayers':
        return <PrayerCenter />;
      case 'live':
        return <LivePrayer />;
      case 'social':
      case 'feed':
        return <SocialFeed />;
      case 'messages':
        return <Messaging />;
      case 'communities':
      case 'groups':
        return <Communities />;
      case 'events':
        return <Events />;
      case 'devotional':
      case 'devotionals':
        return <DevotionalView />;
      case 'audio-bible':
      case 'audio':
        return <AudioBible />;
      case 'profile':
      case 'saved':
        return <UserProfileView />;
      case 'admin':
        return <AdminDashboard />;
      case 'about':
      case 'about-us':
        return <LegalAndSupport initialTab="ABOUT" />;
      case 'giving':
      case 'donate':
        return <LegalAndSupport initialTab="GIVING" />;
      case 'guidelines':
        return <LegalAndSupport initialTab="GUIDELINES" />;
      case 'faq':
        return <LegalAndSupport initialTab="FAQ" />;
      case 'terms':
      case 'privacy':
        return <LegalAndSupport initialTab="TERMS" />;
      case 'support':
      case 'help':
      case 'contact':
        return <LegalAndSupport initialTab="SUPPORT" />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] dark:bg-[#07111F] text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200 selection:bg-amber-400 selection:text-slate-950">
      {/* Top Announcement Banner (CMS controlled) */}
      {adminSettings.showAnnouncement && adminSettings.announcementBanner && (
        <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-slate-950 px-4 py-2 text-center text-xs font-black shadow-sm flex items-center justify-center gap-2">
          <Sparkles className="h-4 w-4 shrink-0" />
          <span>{adminSettings.announcementBanner}</span>
        </div>
      )}

      {/* Main Top Navigation with Hamburger and Quick Navigation */}
      <Navbar onOpenMobileMenu={toggleMobileMenu} />

      {/* Main View Shell */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 gap-6">
        {/* Desktop Sidebar (hidden on landing page for full width immersion) */}
        {currentView !== 'landing' && (
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-20">
              <Sidebar />
            </div>
          </aside>
        )}

        {/* Dynamic Center View Container */}
        <main className="flex-1 min-w-0">
          {renderCurrentView()}
        </main>
      </div>

      {/* Floating AI Pastoral Assistant Trigger */}
      <button
        id="floating-ai-assistant-btn"
        onClick={() => setIsAiModalOpen(true)}
        className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 p-3.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-2xl hover:scale-105 active:scale-95 transition-all border-2 border-white dark:border-[#0A182E] flex items-center gap-2 font-bold text-xs group"
        title="Baza GUTABARWAKWANGE AI"
      >
        <Sparkles className="h-5 w-5 fill-slate-950" />
        <span className="hidden sm:inline font-black tracking-tight">GUTABARWAKWANGE AI</span>
      </button>

      {/* Mobile Bottom Bar Navigation & Slide-over Drawer */}
      <BottomNav onOpenPostModal={() => setIsPostModalOpen(true)} />

      {/* Quick Create Post / Prayer Request Modal for Mobile and Quick Actions */}
      {isPostModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            onClick={() => setIsPostModalOpen(false)}
          ></div>
          <div className="relative w-full max-w-lg bg-white dark:bg-[#0A182E] rounded-3xl shadow-2xl overflow-hidden z-10 border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-150">
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-500" />
                <span>Andika ubutumwa cyangwa icyifuzo cy'amasengesho</span>
              </h3>
              <button
                onClick={() => setIsPostModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 max-h-[80vh] overflow-y-auto">
              <PostComposer
                onSuccess={() => {
                  setIsPostModalOpen(false);
                  setCurrentView('social');
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* AI Assistant Modal */}
      <AiAssistantModal />

      {/* Auth Modal for User/Pastor/Evangelist and Admin Login */}
      <AuthModal />

      {/* Footer */}
      <footer className="bg-white dark:bg-[#0A182E] border-t border-slate-200/80 dark:border-slate-800/80 pt-10 pb-24 lg:pb-12 mt-16 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Col 1: Brand Info */}
            <div className="space-y-3 md:col-span-2">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-[#123A73] to-[#D4AF37] flex items-center justify-center text-white font-serif font-black text-sm shadow-md">
                  G
                </div>
                <span className="font-serif font-extrabold text-base text-slate-900 dark:text-white tracking-wide">
                  GUTABARWAKWANGE
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md italic font-serif">
                "{adminSettings.tagline}"
              </p>
              <p className="text-[11px] text-slate-400">
                Urubuga rw'abakirisito rwo gusoma Bibiliya Yera, gusenga hamwe mu bumwe, gusangiza ubuhamya no gukomera mu kwizera.
              </p>
            </div>

            {/* Col 2: Quick Links */}
            <div className="space-y-2">
              <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-900 dark:text-white">
                Ibikorwa By'Imena
              </h4>
              <ul className="space-y-1.5 text-xs">
                <li>
                  <button onClick={() => setCurrentView('bible')} className="hover:text-[#123A73] dark:hover:text-amber-400">
                    Bibiliya Yera (Bible)
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentView('prayer')} className="hover:text-[#123A73] dark:hover:text-amber-400">
                    Amasengesho (Prayer Requests)
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentView('live')} className="hover:text-[#123A73] dark:hover:text-amber-400">
                    Live Prayer Stream
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentView('audio-bible')} className="hover:text-[#123A73] dark:hover:text-amber-400">
                    Bibiliya mu Majwi (Audio)
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Admin & Support */}
            <div className="space-y-2">
              <h4 className="font-extrabold text-xs uppercase tracking-wider text-slate-900 dark:text-white">
                Ubuyobozi & Ubufasha
              </h4>
              <ul className="space-y-1.5 text-xs">
                <li>
                  <button onClick={() => setCurrentView('support')} className="hover:text-[#123A73] dark:hover:text-amber-400">
                    Ubufasha (Support & FAQ)
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentView('support')} className="hover:text-[#123A73] dark:hover:text-amber-400">
                    Amahame y'Urubuga (Guidelines)
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentView('admin')} className="hover:text-[#123A73] dark:hover:text-amber-400 flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                    <span>Admin Portal</span>
                    <Shield className="h-3 w-3" />
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px]">
            <p>© {new Date().getFullYear()} GUTABARWAKWANGE. Uburenganzira bwose burabitswe.</p>
            <p className="font-serif italic text-amber-700 dark:text-amber-400">
              "Gutabarwa kwanjye guturuka ku Uwiteka, waremye ijuru n'isi." — Zaburi 121:2
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
