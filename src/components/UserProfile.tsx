/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  User,
  Flame,
  BookOpen,
  Bookmark,
  HeartHandshake,
  Settings,
  Sparkles,
  Share2,
  Trash2,
  Edit,
  Check,
  Church,
  Calendar,
  Lock
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const UserProfileView: React.FC = () => {
  const {
    currentUser,
    setCurrentUser,
    readingStreak,
    incrementStreak,
    bibleBookmarks,
    toggleBookmark,
    prayerRequests,
    posts,
    setCurrentView,
    setSelectedVerseForReader
  } = useApp();

  const [activeTab, setActiveTab] = useState<'BOOKMARKS' | 'MY_PRAYERS' | 'MY_POSTS' | 'SETTINGS'>('BOOKMARKS');

  // Edit Settings state
  const [name, setName] = useState(currentUser?.name || '');
  const [church, setChurch] = useState(currentUser?.church || 'ADEPR Kigali');
  const [bio, setBio] = useState(currentUser?.bio || 'Umukirisito ukunda Ijambo ry\'Imana n\'amasengesho.');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUser({
      ...currentUser,
      name,
      church,
      bio
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
    confetti({ particleCount: 20 });
  };

  const myPrayers = (prayerRequests || []).filter(p => p.author?.id === currentUser?.id);
  const myPosts = (posts || []).filter(p => p.author?.id === currentUser?.id);

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16">
      {/* Profile Header Card */}
      <div className="bg-white dark:bg-[#0A182E] rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="h-24 w-24 rounded-3xl object-cover border-4 border-[#123A73] dark:border-amber-400 shadow-xl"
          />

          <div className="flex-1 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h1 className="text-2xl font-black text-slate-900 dark:text-white">
                  {currentUser.name}
                </h1>
                <p className="text-xs text-slate-400">
                  {currentUser.email}
                </p>
              </div>

              <span className="inline-block px-3 py-1 rounded-full text-xs font-black bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950 shadow-sm self-center sm:self-auto">
                {currentUser.role}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {currentUser.bio}
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-500 dark:text-slate-400 pt-1">
              <span className="flex items-center gap-1.5">
                <Church className="h-3.5 w-3.5 text-amber-500" />
                <span>Itorero: <strong className="text-slate-800 dark:text-slate-200">{currentUser.church || 'ADEPR Kigali'}</strong></span>
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-blue-500" />
                <span>Yinjiye: 2026</span>
              </span>
            </div>
          </div>
        </div>

        {/* Spiritual Stats Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="p-3 rounded-2xl bg-orange-50 dark:bg-orange-950/40 border border-orange-200 dark:border-orange-900/50 text-center">
            <Flame className="h-5 w-5 text-orange-500 mx-auto mb-1" />
            <span className="text-lg font-black text-slate-900 dark:text-white">{readingStreak} Iminsi</span>
            <p className="text-[10px] text-slate-400">Reading Streak</p>
          </div>

          <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 text-center">
            <BookOpen className="h-5 w-5 text-blue-500 mx-auto mb-1" />
            <span className="text-lg font-black text-slate-900 dark:text-white">{currentUser.chaptersReadCount}</span>
            <p className="text-[10px] text-slate-400">Ibice Byasomwe</p>
          </div>

          <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 text-center">
            <Bookmark className="h-5 w-5 text-amber-500 mx-auto mb-1" />
            <span className="text-lg font-black text-slate-900 dark:text-white">{bibleBookmarks.length}</span>
            <p className="text-[10px] text-slate-400">Imirongo Yabitse</p>
          </div>

          <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 text-center">
            <HeartHandshake className="h-5 w-5 text-emerald-500 mx-auto mb-1" />
            <span className="text-lg font-black text-slate-900 dark:text-white">{currentUser.prayersJoinedCount}</span>
            <p className="text-[10px] text-slate-400">Amasengesho</p>
          </div>
        </div>
      </div>

      {/* Profile Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-1 overflow-x-auto">
        {[
          { id: 'BOOKMARKS', label: `🔖 Imirongo Nabitse (${bibleBookmarks.length})` },
          { id: 'MY_PRAYERS', label: `🙏 Ibyifuzo Byanjye (${myPrayers.length})` },
          { id: 'MY_POSTS', label: `📝 Ubutumwa Bwanjye (${myPosts.length})` },
          { id: 'SETTINGS', label: `⚙️ Igenamiterere rya Konti` }
        ].map((tab) => (
          <button
            key={tab.id}
            id={`profile-tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Bookmarks / Saved Verses */}
      {activeTab === 'BOOKMARKS' && (
        <div className="space-y-4">
          {bibleBookmarks.length === 0 ? (
            <div className="p-12 text-center bg-white dark:bg-[#0A182E] rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
              <Bookmark className="h-10 w-10 text-slate-300 mx-auto" />
              <h3 className="font-bold text-base text-slate-700 dark:text-slate-300">
                Nta murongo urabika
              </h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Mu gihe urimo gusoma Bibiliya, kanda ku murongo ukunda uhitemo "Bika" kugira ngo uzongere kuwusoma byoroshye.
              </p>
              <button
                id="profile-go-to-bible-btn"
                onClick={() => setCurrentView('bible')}
                className="px-4 py-2 rounded-xl bg-[#123A73] text-white font-bold text-xs"
              >
                Fungura Bibiliya Yera
              </button>
            </div>
          ) : (
            bibleBookmarks.map((bm) => (
              <div
                key={bm.id}
                className="p-5 rounded-3xl bg-white dark:bg-[#0A182E] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3 hover:border-amber-400/40 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-sm text-[#123A73] dark:text-amber-400 font-serif">
                    {bm.reference}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {new Date(bm.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <p className="text-sm font-serif italic text-slate-800 dark:text-slate-200 leading-relaxed">
                  "{bm.text}"
                </p>

                {bm.note && (
                  <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-xs text-slate-700 dark:text-slate-300">
                    <strong className="text-amber-800 dark:text-amber-300">Inoti Yanjye:</strong> {bm.note}
                  </div>
                )}

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <button
                    id={`open-bookmarked-verse-${bm.id}`}
                    onClick={() => {
                      setSelectedVerseForReader({ bookId: 'PSA', chapter: 121 });
                      setCurrentView('bible');
                    }}
                    className="text-xs font-bold text-[#123A73] dark:text-amber-400 hover:underline"
                  >
                    Fungura muri Bibiliya →
                  </button>

                  <button
                    id={`delete-bm-${bm.id}`}
                    onClick={() => {
                      // Remove from bookmarks
                      toggleBookmark({
                        id: bm.verseId,
                        bookId: 'PSA',
                        bookNameRw: 'Zaburi',
                        bookNameEn: 'Psalms',
                        testament: 'OT',
                        chapter: 121,
                        verse: 1,
                        textKinyarwanda: bm.text,
                        textKJV: '',
                        textWEB: ''
                      });
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40"
                    title="Siba uyu murongo"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: My Prayers */}
      {activeTab === 'MY_PRAYERS' && (
        <div className="space-y-4">
          {myPrayers.map((prayer) => (
            <div
              key={prayer.id}
              className="p-5 rounded-3xl bg-white dark:bg-[#0A182E] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                  {prayer.category}
                </span>
                <span className="text-xs font-semibold text-emerald-600">
                  🙏 {prayer.prayingUsersCount} basenga
                </span>
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {prayer.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {prayer.description}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: My Posts */}
      {activeTab === 'MY_POSTS' && (
        <div className="space-y-4">
          {myPosts.map((post) => (
            <div
              key={post.id}
              className="p-5 rounded-3xl bg-white dark:bg-[#0A182E] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2"
            >
              <span className="text-[10px] text-slate-400">
                {new Date(post.createdAt).toLocaleDateString()}
              </span>
              <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                {post.content}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: Profile Settings */}
      {activeTab === 'SETTINGS' && (
        <form onSubmit={handleSaveProfile} className="bg-white dark:bg-[#0A182E] p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
            Hindura Amakuru ya Konti (Profile Settings)
          </h3>

          {savedSuccess && (
            <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
              <Check className="h-4 w-4" />
              <span>Amakuru yarahinduwe neza!</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Amazina Yose *
            </label>
            <input
              id="profile-name-input"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Itorero Usengeramo (Church)
            </label>
            <input
              id="profile-church-input"
              type="text"
              value={church}
              onChange={(e) => setChurch(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Ibyerekeye Wowe (Bio)
            </label>
            <textarea
              id="profile-bio-input"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-500"
            />
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              id="save-profile-btn"
              className="px-6 py-2.5 rounded-xl bg-[#123A73] text-white hover:bg-[#0A2246] dark:bg-amber-400 dark:text-slate-950 font-bold text-xs shadow-md"
            >
              Bika Impinduka
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
