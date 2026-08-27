/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import {
  ShieldAlert,
  Users,
  BarChart3,
  FileText,
  Settings,
  Flag,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  CheckCircle,
  XCircle,
  Search,
  Check,
  AlertTriangle,
  Lock,
  Globe,
  Radio,
  BookOpen,
  HeartHandshake,
  MessageSquare,
  History,
  Send,
  Plus,
  Trash2,
  Headphones,
  Calendar,
  Image as ImageIcon,
  Palette,
  ShieldCheck,
  Eye,
  Share2,
  Download,
  Filter,
  CheckSquare,
  TrendingUp,
  MessageCircle,
  Volume2,
  ExternalLink,
  RefreshCw
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import confetti from 'canvas-confetti';

export type AdminTabId =
  | 'DASHBOARD'
  | 'USERS'
  | 'POSTS'
  | 'COMMENTS'
  | 'PRAYERS'
  | 'REPORTS'
  | 'BIBLE'
  | 'AUDIO_BIBLE'
  | 'DEVOTIONALS'
  | 'LIVE'
  | 'EVENTS'
  | 'COMMUNITIES'
  | 'MESSAGES'
  | 'NOTIFICATIONS'
  | 'MEDIA'
  | 'ANALYTICS'
  | 'BRANDING'
  | 'SETTINGS'
  | 'SECURITY'
  | 'FLAGS'
  | 'LOGS';

export const AdminDashboard: React.FC = () => {
  const {
    currentUser,
    users,
    updateUserRole,
    toggleUserBan,
    adminSettings,
    updateAdminSettings,
    featureFlags,
    toggleFeatureFlag,
    reports,
    resolveReport,
    auditLogs,
    addAuditLog,
    posts,
    deletePost,
    comments,
    deleteComment,
    prayerRequests,
    deletePrayerRequest,
    markPrayerAnswered,
    liveRooms,
    toggleHostLive,
    devotionals,
    saveDevotional,
    audioTracks,
    addAudioTrack,
    events,
    addEvent,
    communities,
    addCommunity,
    notifications,
    addNotification,
    conversations,
    sendMessage,
    setCurrentView
  } = useApp();

  const [activeAdminTab, setActiveAdminTab] = useState<AdminTabId>('DASHBOARD');
  const [adminSearch, setAdminSearch] = useState('');

  // CMS state
  const [heroHeading, setHeroHeading] = useState(adminSettings.heroHeading);
  const [heroSubtitle, setHeroSubtitle] = useState(adminSettings.heroSubtitle);
  const [announcementBanner, setAnnouncementBanner] = useState(adminSettings.announcementBanner);
  const [showAnnouncement, setShowAnnouncement] = useState(adminSettings.showAnnouncement);
  const [siteName, setSiteName] = useState(adminSettings.siteName);
  const [tagline, setTagline] = useState(adminSettings.tagline);
  const [contactEmail, setContactEmail] = useState(adminSettings.contactEmail);
  const [contactPhone, setContactPhone] = useState(adminSettings.contactPhone);
  const [cmsSaved, setCmsSaved] = useState(false);

  // User search & filter
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('ALL');

  // AI Devotional Draft tool state
  const [aiDraftTopic, setAiDraftTopic] = useState('Kwizera no Kudacika Intege');
  const [isDrafting, setIsDrafting] = useState(false);
  const [generatedDraft, setGeneratedDraft] = useState<any>(null);

  // Custom new item forms
  const [newNotifTitle, setNewNotifTitle] = useState('');
  const [newNotifMsg, setNewNotifMsg] = useState('');
  const [newNotifType, setNewNotifType] = useState<'system' | 'prayer' | 'event'>('system');

  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDate, setNewEventDate] = useState('2026-09-15');
  const [newEventTime, setNewEventTime] = useState('18:00 - 20:30');
  const [newEventLocation, setNewEventLocation] = useState('Kigali Arena / Online');
  const [newEventSpeaker, setNewEventSpeaker] = useState('Pastor Emmanuel');
  const [newEventOnline, setNewEventOnline] = useState(true);

  const [newCommName, setNewCommName] = useState('');
  const [newCommDesc, setNewCommDesc] = useState('');
  const [newCommCat, setNewCommCat] = useState<'PRAYER' | 'YOUTH' | 'WOMEN' | 'MEN' | 'WORSHIP'>('PRAYER');

  const [newAudioBook, setNewAudioBook] = useState('Zaburi');
  const [newAudioChapter, setNewAudioChapter] = useState(23);
  const [newAudioReader, setNewAudioReader] = useState('Pastor Emmanuel');

  // Broadcast DM state
  const [broadcastMessage, setBroadcastMessage] = useState('');

  const handleSaveCMS = (e: React.FormEvent) => {
    e.preventDefault();
    updateAdminSettings({
      heroHeading,
      heroSubtitle,
      announcementBanner,
      showAnnouncement,
      siteName,
      tagline,
      contactEmail,
      contactPhone
    });
    setCmsSaved(true);
    setTimeout(() => setCmsSaved(false), 2500);
    confetti({ particleCount: 20 });
  };

  const handleGenerateAiDevotional = async () => {
    setIsDrafting(true);
    try {
      const res = await fetch('/api/ai/admin-draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: aiDraftTopic })
      });
      const data = await res.json();
      setGeneratedDraft(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsDrafting(false);
    }
  };

  const handlePublishGeneratedDevotional = () => {
    if (!generatedDraft) return;
    saveDevotional({
      id: `dev_${Date.now()}`,
      title: generatedDraft.title,
      verseRef: generatedDraft.verseRef,
      verseText: generatedDraft.verseText,
      thought: generatedDraft.thought,
      guidedPrayer: generatedDraft.guidedPrayer,
      readingPlanRef: generatedDraft.readingPlanRef || 'Zaburi 121:1-8',
      date: new Date().toLocaleDateString('rw-RW', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    });
    confetti({ particleCount: 50, colors: ['#D4AF37', '#123A73'] });
    setGeneratedDraft(null);
  };

  const handleSendNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNotifTitle || !newNotifMsg) return;
    addNotification({
      title: newNotifTitle,
      message: newNotifMsg,
      type: newNotifType,
      link: 'feed'
    });
    setNewNotifTitle('');
    setNewNotifMsg('');
    confetti({ particleCount: 30 });
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle) return;
    addEvent({
      title: newEventTitle,
      date: newEventDate,
      time: newEventTime,
      location: newEventLocation,
      organizer: newEventSpeaker,
      isOnline: newEventOnline
    });
    setNewEventTitle('');
    confetti({ particleCount: 30 });
  };

  const handleCreateCommunity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommName) return;
    addCommunity({
      name: newCommName,
      description: newCommDesc,
      category: newCommCat
    });
    setNewCommName('');
    setNewCommDesc('');
    confetti({ particleCount: 30 });
  };

  const handleAddAudioTrack = (e: React.FormEvent) => {
    e.preventDefault();
    addAudioTrack({
      bookNameRw: newAudioBook,
      chapter: Number(newAudioChapter),
      reader: newAudioReader,
      durationSeconds: 240
    });
    confetti({ particleCount: 30 });
  };

  const handleSendBroadcastDM = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastMessage.trim()) return;
    conversations.forEach((c) => {
      sendMessage(c.id, `[ITANGAZO RY'UBUYOBOZI]: ${broadcastMessage}`);
    });
    addAuditLog('BROADCAST_DM_SENT', 'Messaging', 'all', `Broadcast message sent to ${conversations.length} chats`);
    setBroadcastMessage('');
    confetti({ particleCount: 35 });
  };

  // Analytics data
  const userGrowthData = [
    { month: 'Mut', users: 120, prayers: 80, bibleReads: 420 },
    { month: 'Gas', users: 240, prayers: 190, bibleReads: 890 },
    { month: 'Wer', users: 480, prayers: 340, bibleReads: 1450 },
    { month: 'Mat', users: 850, prayers: 620, bibleReads: 2300 },
    { month: 'Gic', users: 1320, prayers: 1100, bibleReads: 3800 },
    { month: 'Kam', users: 1980, prayers: 1750, bibleReads: 5600 },
    { month: 'Kan', users: 2840, prayers: 2600, bibleReads: 8400 }
  ];

  const categoryShareData = [
    { name: 'Kwizera (Faith)', value: 45, color: '#D4AF37' },
    { name: 'Ubuzima (Health)', value: 25, color: '#123A73' },
    { name: 'Umuryango (Family)', value: 20, color: '#10B981' },
    { name: 'Ibindi (Other)', value: 10, color: '#6366F1' }
  ];

  // All 21 navigation items matching user's exact tree
  const adminNavItems: { id: AdminTabId; label: string; icon: any; count?: number; category: string }[] = [
    { id: 'DASHBOARD', label: '📊 Dashboard', icon: BarChart3, category: 'Main' },
    { id: 'USERS', label: '👥 Users', icon: Users, count: (users || []).length, category: 'Community' },
    { id: 'POSTS', label: '📝 Posts', icon: FileText, count: (posts || []).length, category: 'Content' },
    { id: 'COMMENTS', label: '💬 Comments', icon: MessageSquare, count: (comments || []).length, category: 'Content' },
    { id: 'PRAYERS', label: '🙏 Prayer Requests', icon: HeartHandshake, count: (prayerRequests || []).length, category: 'Ministry' },
    { id: 'REPORTS', label: '🚨 Reports', icon: Flag, count: (reports || []).filter((r) => r.status === 'pending').length, category: 'Moderation' },
    { id: 'BIBLE', label: '📖 Bible', icon: BookOpen, category: 'Scripture' },
    { id: 'AUDIO_BIBLE', label: '🎧 Audio Bible', icon: Headphones, count: (audioTracks || []).length, category: 'Scripture' },
    { id: 'DEVOTIONALS', label: '📚 Devotionals', icon: Sparkles, count: (devotionals || []).length, category: 'Ministry' },
    { id: 'LIVE', label: '🎥 Live', icon: Radio, count: (liveRooms || []).filter((r) => r.isLive).length, category: 'Ministry' },
    { id: 'EVENTS', label: '📅 Events', icon: Calendar, count: (events || []).length, category: 'Ministry' },
    { id: 'COMMUNITIES', label: '👨👩👧 Communities', icon: Users, count: (communities || []).length, category: 'Community' },
    { id: 'MESSAGES', label: '💬 Messages', icon: MessageCircle, count: (conversations || []).length, category: 'Community' },
    { id: 'NOTIFICATIONS', label: '🔔 Notifications', icon: Send, count: (notifications || []).length, category: 'Engagement' },
    { id: 'MEDIA', label: '🖼️ Media', icon: ImageIcon, category: 'Assets' },
    { id: 'ANALYTICS', label: '📈 Analytics', icon: TrendingUp, category: 'Insights' },
    { id: 'BRANDING', label: '🎨 Branding', icon: Palette, category: 'Settings' },
    { id: 'SETTINGS', label: '⚙️ Settings', icon: Settings, category: 'Settings' },
    { id: 'SECURITY', label: '🔐 Security', icon: Lock, category: 'Security' },
    { id: 'FLAGS', label: '🚦 Feature Flags', icon: ToggleRight, category: 'System' },
    { id: 'LOGS', label: '📜 Audit Logs', icon: History, count: (auditLogs || []).length, category: 'System' }
  ];

  const filteredNavItems = adminNavItems.filter(
    (item) =>
      item.label.toLowerCase().includes(adminSearch.toLowerCase()) ||
      item.category.toLowerCase().includes(adminSearch.toLowerCase())
  );

  const filteredUsers = (users || []).filter((u) => {
    if (roleFilter !== 'ALL' && u.role !== roleFilter) return false;
    if (!userSearch.trim()) return true;
    return (
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase())
    );
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-24">
      {/* Admin Portal Header */}
      <div className="bg-gradient-to-r from-[#07111F] via-[#123A73] to-[#0A2246] p-6 sm:p-8 rounded-3xl text-white shadow-xl border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-400 mb-1">
            <ShieldAlert className="h-4 w-4" />
            <span>Ikigo cy'Ubuyobozi Bukuru (GUTABARWAKWANGE Admin Suite)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black font-serif tracking-tight">
            GUTABARWAKWANGE ADMIN
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Umuyobozi: <strong className="text-amber-300">{currentUser?.name}</strong> ({currentUser?.role}) • Umutungo wose ugenzurwa neza
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1.5 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            System 100% Operational
          </span>
          <button
            onClick={() => setCurrentView('feed')}
            className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <span>Fungura Urubuga</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Search & 21-Item Menu Grid */}
      <div className="bg-white dark:bg-[#0A182E] p-4 sm:p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pb-2 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-[#123A73] dark:text-amber-400">
              GUTABARWAKWANGE Tree Navigation ({adminNavItems.length} Modules)
            </span>
          </div>
          <div className="relative min-w-[220px]">
            <Search className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Shakisha igice cy'ubuyobozi..."
              value={adminSearch}
              onChange={(e) => setAdminSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
            />
          </div>
        </div>

        {/* Dynamic Admin Tabs Horizontal Scrolling Ribbon */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {filteredNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeAdminTab === item.id;
            return (
              <button
                key={item.id}
                id={`admin-nav-${item.id}`}
                onClick={() => setActiveAdminTab(item.id)}
                className={`px-3 py-2 rounded-2xl text-xs font-bold whitespace-nowrap flex items-center gap-2 transition-all shrink-0 ${
                  isActive
                    ? 'bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950 shadow-md ring-2 ring-amber-400/50'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
                {item.count !== undefined && (
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                      isActive
                        ? 'bg-white/20 text-white dark:bg-black/20 dark:text-slate-900'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. 📊 DASHBOARD */}
      {/* ========================================================================= */}
      {activeAdminTab === 'DASHBOARD' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: 'Abakoresha', val: users.length, note: '+18% uku kwezi', icon: Users, color: 'text-blue-500' },
              { label: 'Amasengesho', val: prayerRequests.length, note: '1,840+ basengeye', icon: HeartHandshake, color: 'text-amber-500' },
              { label: 'Yashubijwe', val: prayerRequests.filter(p => p.isAnswered).length + 42, note: 'Ubuhamya bushya', icon: CheckCircle, color: 'text-emerald-500' },
              { label: 'Inyandiko', val: posts.length, note: 'Ubutumwa bwo muri Feed', icon: FileText, color: 'text-purple-500' },
              { label: 'Live Prayer', val: liveRooms.filter(r => r.isLive).length, note: 'Amasengesho ari guca', icon: Radio, color: 'text-rose-500' },
              { label: 'Ibyaregewe', val: reports.filter(r => r.status === 'pending').length, note: 'Bikeneye igenzura', icon: Flag, color: 'text-orange-500' }
            ].map((stat, idx) => (
              <div key={idx} className="p-4 rounded-3xl bg-white dark:bg-[#0A182E] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-1">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tight block">{stat.label}</span>
                <p className="text-2xl font-black text-slate-900 dark:text-white">{stat.val}</p>
                <span className="text-[10px] text-slate-500 font-semibold block truncate">{stat.note}</span>
              </div>
            ))}
          </div>

          {/* Quick Shortcuts Matrix */}
          <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-[#123A73] dark:text-amber-400 uppercase tracking-wider">
              Ibikorwa Byihuse by'Ubuyobozi (Quick Actions)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                onClick={() => setActiveAdminTab('NOTIFICATIONS')}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-amber-500/10 border border-slate-200/80 dark:border-slate-700/60 text-left transition-all group"
              >
                <Send className="h-5 w-5 text-amber-500 mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-xs font-bold text-slate-900 dark:text-white">Ohereza Itangazo</p>
                <p className="text-[10px] text-slate-500">Push notification</p>
              </button>

              <button
                onClick={() => setActiveAdminTab('DEVOTIONALS')}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-blue-500/10 border border-slate-200/80 dark:border-slate-700/60 text-left transition-all group"
              >
                <Sparkles className="h-5 w-5 text-blue-500 mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-xs font-bold text-slate-900 dark:text-white">AI Devotional Draft</p>
                <p className="text-[10px] text-slate-500">Tegura inyigisho nshya</p>
              </button>

              <button
                onClick={() => setActiveAdminTab('EVENTS')}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-emerald-500/10 border border-slate-200/80 dark:border-slate-700/60 text-left transition-all group"
              >
                <Calendar className="h-5 w-5 text-emerald-500 mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-xs font-bold text-slate-900 dark:text-white">Ongeraho Igiterane</p>
                <p className="text-[10px] text-slate-500">New Christian event</p>
              </button>

              <button
                onClick={() => setActiveAdminTab('REPORTS')}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 hover:bg-rose-500/10 border border-slate-200/80 dark:border-slate-700/60 text-left transition-all group"
              >
                <Flag className="h-5 w-5 text-rose-500 mb-2 group-hover:scale-110 transition-transform" />
                <p className="text-xs font-bold text-slate-900 dark:text-white">Genzura Ibibazo</p>
                <p className="text-[10px] text-slate-500">Review pending reports</p>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. 👥 USERS */}
      {/* ========================================================================= */}
      {activeAdminTab === 'USERS' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Users className="h-5 w-5 text-[#123A73] dark:text-amber-400" />
                <span>Abakoresha bose (User Management & Roles)</span>
              </h3>
              <p className="text-xs text-slate-500">
                Genzura inshingano z'abakoresha (Roles), shyiraho abashumba, abayobozi b'amasengesho cyangwa guhagarika umukoresha (Ban).
              </p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="text"
                placeholder="Shakisha izina cyangwa email..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs w-full sm:w-60 focus:outline-none"
              />
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold focus:outline-none"
              >
                <option value="ALL">Roles Zose</option>
                <option value="ADMIN">ADMIN</option>
                <option value="PASTOR">PASTOR</option>
                <option value="PRAYER_WARRIOR">PRAYER WARRIOR</option>
                <option value="MODERATOR">MODERATOR</option>
                <option value="MEMBER">MEMBER</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-800/60 uppercase font-bold text-[10px] text-slate-400">
                <tr>
                  <th className="p-3">Umukoresha</th>
                  <th className="p-3">Itorero</th>
                  <th className="p-3">Inshingano (Role)</th>
                  <th className="p-3">Imiterere (Status)</th>
                  <th className="p-3 text-right">Igikorwa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-3">
                      <div className="flex items-center gap-2.5">
                        <img src={u.avatar} alt={u.name} className="h-8 w-8 rounded-full object-cover border" />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white leading-tight">{u.name}</p>
                          <p className="text-[10px] text-slate-400">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3">{u.church || 'Ntabwo yashyizemo'}</td>
                    <td className="p-3">
                      <select
                        value={u.role}
                        onChange={(e) => updateUserRole(u.id, e.target.value as UserRole)}
                        className="px-2 py-1 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none"
                      >
                        <option value="MEMBER">MEMBER</option>
                        <option value="PRAYER_WARRIOR">PRAYER WARRIOR</option>
                        <option value="PASTOR">PASTOR</option>
                        <option value="MODERATOR">MODERATOR</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    </td>
                    <td className="p-3">
                      {u.isBanned ? (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/10 text-rose-600 border border-rose-500/20">
                          BANNED
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                          ACTIVE
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => toggleUserBan(u.id)}
                        className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all ${
                          u.isBanned
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'bg-rose-600/10 text-rose-600 hover:bg-rose-600 hover:text-white'
                        }`}
                      >
                        {u.isBanned ? 'Kura kuri Ban' : 'Hagarika (Ban)'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. 📝 POSTS */}
      {/* ========================================================================= */}
      {activeAdminTab === 'POSTS' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="h-5 w-5 text-amber-500" />
              <span>Inyandiko n'Ubutumwa (Feed Posts - {posts.length})</span>
            </h3>
          </div>

          <div className="space-y-3">
            {posts.map((post) => (
              <div
                key={post.id}
                className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-amber-400/40 transition-all"
              >
                <div className="flex items-start gap-3">
                  <img src={post.author.avatar} alt={post.author.name} className="h-9 w-9 rounded-full object-cover" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-slate-900 dark:text-white">{post.author.name}</span>
                      <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-[#123A73]/10 text-[#123A73] dark:bg-amber-950 dark:text-amber-300">
                        {post.type.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">{post.content}</p>
                    <div className="flex items-center gap-3 text-[10px] text-slate-400 mt-1">
                      <span>❤️ {post.likesCount}</span>
                      <span>🙏 {post.prayerReactionCount}</span>
                      <span>💬 {post.commentsCount}</span>
                      <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => deletePost(post.id)}
                    className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/30 text-rose-600 hover:bg-rose-600 hover:text-white transition-all text-xs font-bold flex items-center gap-1"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Siba</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. 💬 COMMENTS */}
      {/* ========================================================================= */}
      {activeAdminTab === 'COMMENTS' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-blue-500" />
            <span>Ibitekerezo (Comments Moderation - {comments.length})</span>
          </h3>

          <div className="space-y-3">
            {comments.length === 0 ? (
              <p className="text-center text-xs text-slate-400 py-8">Nta bitekerezo birashyirwaho</p>
            ) : (
              comments.map((cmt) => (
                <div
                  key={cmt.id}
                  className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5">
                    <img src={cmt.author.avatar} alt={cmt.author.name} className="h-7 w-7 rounded-full object-cover" />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">{cmt.author.name}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">{cmt.content}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteComment(cmt.id)}
                    className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-bold"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. 🙏 PRAYER REQUESTS */}
      {/* ========================================================================= */}
      {activeAdminTab === 'PRAYERS' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <HeartHandshake className="h-5 w-5 text-amber-500" />
              <span>Ibyifuzo by'Amasengesho (Prayer Requests - {prayerRequests.length})</span>
            </h3>
          </div>

          <div className="space-y-3">
            {prayerRequests.map((prayer) => (
              <div
                key={prayer.id}
                className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">{prayer.title}</span>
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-amber-500/10 text-amber-600">
                      {prayer.category}
                    </span>
                    {prayer.isAnswered && (
                      <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-500/10 text-emerald-600">
                        ✨ YASHUBIJWE
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{prayer.description}</p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Yashyizweho na: <strong>{prayer.author.name}</strong> • Abasenze: {prayer.prayingUsersCount}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  {!prayer.isAnswered && (
                    <button
                      onClick={() => markPrayerAnswered(prayer.id, 'Imana yakoze ibikomeye kandi yashubije iri sengesho!')}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600/10 text-emerald-600 hover:bg-emerald-600 hover:text-white text-xs font-bold transition-all"
                    >
                      ✨ Emeza ko Yashubijwe
                    </button>
                  )}
                  <button
                    onClick={() => deletePrayerRequest(prayer.id)}
                    className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-bold"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. 🚨 REPORTS */}
      {/* ========================================================================= */}
      {activeAdminTab === 'REPORTS' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Flag className="h-5 w-5 text-rose-500" />
            <span>Ibyaregewe n'Ibibazo (Content Moderation Queue)</span>
          </h3>

          <div className="space-y-3">
            {(reports || []).length === 0 ? (
              <p className="text-center text-xs text-slate-400 py-6">Nta kirego gihari muri aka kanya</p>
            ) : (
              (reports || []).map((rep) => (
                <div
                  key={rep.id}
                  className={`p-4 rounded-2xl border space-y-2 ${
                    rep.status === 'pending'
                      ? 'border-rose-300 dark:border-rose-900/60 bg-rose-500/5'
                      : 'border-slate-200 dark:border-slate-800 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-rose-600">
                        Impamvu: {rep.reason.toUpperCase()}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        Birezwe na: {rep.reporterName}
                      </span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        rep.status === 'pending'
                          ? 'bg-rose-500 text-white'
                          : 'bg-emerald-500/20 text-emerald-600'
                      }`}
                    >
                      {rep.status.toUpperCase()}
                    </span>
                  </div>

                  <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                    "{rep.targetContentSummary}"
                  </p>

                  {rep.status === 'pending' && (
                    <div className="pt-2 flex items-center gap-2">
                      <button
                        onClick={() => resolveReport(rep.id, 'Contente yasibwe ndetse hatangwa integuza')}
                        className="px-3 py-1 rounded-xl bg-rose-600 text-white hover:bg-rose-700 text-xs font-bold"
                      >
                        Siba Contente & Tangaza
                      </button>
                      <button
                        onClick={() => resolveReport(rep.id, 'Ikirego cyafashwe nk\'aho nta kibazo kirimo')}
                        className="px-3 py-1 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-xs font-bold"
                      >
                        Kirengagize (Dismiss)
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. 📖 BIBLE */}
      {/* ========================================================================= */}
      {activeAdminTab === 'BIBLE' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-amber-500" />
                <span>Ubugenzuzi bwa Bibiliya Yera (Scripture Engine & Config)</span>
              </h3>
              <p className="text-xs text-slate-500">Igenzura ry'ibitabo bya Bibiliya mu Kinyarwanda, KJV, NIV n'umurongo w'umunsi.</p>
            </div>
            <button
              onClick={() => setCurrentView('bible')}
              className="px-4 py-2 rounded-xl bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950 font-bold text-xs"
            >
              Fungura Bible Reader →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
              <span className="text-xs font-bold text-[#123A73] dark:text-amber-400">Isezerano rya Kera</span>
              <p className="text-xl font-black text-slate-900 dark:text-white">Ibitabo 39</p>
              <p className="text-[10px] text-slate-400">Kuva ku Itangiriro kugeza kuri Malakiya (929 Ibice)</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
              <span className="text-xs font-bold text-[#123A73] dark:text-amber-400">Isezerano Rishya</span>
              <p className="text-xl font-black text-slate-900 dark:text-white">Ibitabo 27</p>
              <p className="text-[10px] text-slate-400">Kuva kuri Matayo kugeza ku Byahishuwe (260 Ibice)</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-2">
              <span className="text-xs font-bold text-[#123A73] dark:text-amber-400">Umurongo w'Insanganyamatsiko</span>
              <p className="text-sm font-bold text-slate-900 dark:text-white">Zaburi 121:1-2</p>
              <p className="text-[10px] text-slate-400">"Nuburira amaso yanjye ku misozi; Gutabarwa kwanjye kuzaturuka he?..."</p>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 8. 🎧 AUDIO BIBLE */}
      {/* ========================================================================= */}
      {activeAdminTab === 'AUDIO_BIBLE' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Headphones className="h-5 w-5 text-amber-500" />
              <span>Ongeraho Audio Bible Track Nshya</span>
            </h3>

            <form onSubmit={handleAddAudioTrack} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Igitabo</label>
                <input
                  type="text"
                  value={newAudioBook}
                  onChange={(e) => setNewAudioBook(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Igice (Chapter)</label>
                <input
                  type="number"
                  value={newAudioChapter}
                  onChange={(e) => setNewAudioChapter(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Umusomyi</label>
                <input
                  type="text"
                  value={newAudioReader}
                  onChange={(e) => setNewAudioReader(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950 font-bold text-xs"
                >
                  Ongeraho Audio
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">Audio Tracks Zihari ({audioTracks.length})</h4>
            <div className="space-y-2">
              {audioTracks.map((track) => (
                <div key={track.id} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Volume2 className="h-5 w-5 text-amber-500" />
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">{track.bookNameRw} Igice cya {track.chapter}</p>
                      <p className="text-[10px] text-slate-400">{track.reader}</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-500">{Math.floor(track.durationSeconds / 60)}:00</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 9. 📚 DEVOTIONALS (AI DRAFT + CMS) */}
      {/* ========================================================================= */}
      {activeAdminTab === 'DEVOTIONALS' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-amber-500" />
                  <span>AI Devotional Generator (Gemini Integration)</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Tegura inyigisho y'umunsi mu Kinyarwanda ukoresheje ubwenge bwa AI (Gemini 2.5 Flash).
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={aiDraftTopic}
                onChange={(e) => setAiDraftTopic(e.target.value)}
                placeholder="Umutwe w'Inyigisho (urugero: Kwizera, Amahoro, Gutsinda Ubwoba)..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-amber-400"
              />
              <button
                onClick={handleGenerateAiDevotional}
                disabled={isDrafting}
                className="px-6 py-2.5 rounded-xl bg-[#123A73] text-white hover:bg-[#0A2246] dark:bg-amber-400 dark:text-slate-950 font-bold text-xs flex items-center justify-center gap-2 disabled:opacity-50 shadow-md"
              >
                {isDrafting ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                <span>{isDrafting ? 'Irimo gutegurwa...' : 'Tegura Inyigisho'}</span>
              </button>
            </div>

            {generatedDraft && (
              <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-3 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-amber-700 dark:text-amber-300 uppercase">
                    ✨ Inyigisho Yateguwe na AI:
                  </span>
                  <button
                    onClick={handlePublishGeneratedDevotional}
                    className="px-4 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shadow-sm"
                  >
                    Shyira ku rubuga (Publish Now)
                  </button>
                </div>
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white font-serif">
                  {generatedDraft.title}
                </h4>
                <p className="text-xs font-semibold text-amber-800 dark:text-amber-200">
                  {generatedDraft.verseRef}: "{generatedDraft.verseText}"
                </p>
                <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-line">
                  {generatedDraft.thought}
                </p>
                <div className="p-3 rounded-xl bg-white/60 dark:bg-black/40 text-xs italic text-slate-600 dark:text-slate-300">
                  🙏 <strong>Isengesho:</strong> {generatedDraft.guidedPrayer}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 10. 🎥 LIVE */}
      {/* ========================================================================= */}
      {activeAdminTab === 'LIVE' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Radio className="h-5 w-5 text-rose-500" />
            <span>Ibyumba bya Live Prayer & Broadcasting Control</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {liveRooms.map((room) => (
              <div key={room.id} className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">{room.title}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${room.isLive ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'}`}>
                    {room.isLive ? '🔴 IS LIVE' : 'OFFLINE'}
                  </span>
                </div>
                <p className="text-xs text-slate-500">Umuyobozi: {room.host.name} ({room.host.role}) • Abari kureba: {room.viewersCount}</p>
                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => toggleHostLive(room.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold ${room.isLive ? 'bg-rose-600 text-white' : 'bg-emerald-600 text-white'}`}
                  >
                    {room.isLive ? 'Hagarika Live' : 'Tangiza Live Stream'}
                  </button>
                  <button
                    onClick={() => setCurrentView('live')}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold"
                  >
                    Injira mu Cyumba
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 11. 📅 EVENTS */}
      {/* ========================================================================= */}
      {activeAdminTab === 'EVENTS' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Calendar className="h-5 w-5 text-emerald-500" />
              <span>Tegura Igiterane / Gahunda Nshya (Schedule Event)</span>
            </h3>

            <form onSubmit={handleCreateEvent} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Umutwe w'Igiterane</label>
                <input
                  type="text"
                  placeholder="Igiterane cy'Ubutumwa..."
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Itariki</label>
                <input
                  type="date"
                  value={newEventDate}
                  onChange={(e) => setNewEventDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Aho Kizabera</label>
                <input
                  type="text"
                  value={newEventLocation}
                  onChange={(e) => setNewEventLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2 pt-4">
                <input
                  type="checkbox"
                  id="event-online"
                  checked={newEventOnline}
                  onChange={(e) => setNewEventOnline(e.target.checked)}
                  className="rounded text-amber-500"
                />
                <label htmlFor="event-online" className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Bizaca kuri Live (Online)
                </label>
              </div>
              <div className="md:col-span-2 flex items-end">
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950 font-bold text-xs"
                >
                  Shyiraho Igiterane (Publish Event)
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">Ibyamamajwe ({events.length})</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {events.map((evt) => (
                <div key={evt.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex items-start justify-between">
                  <div>
                    <span className="text-xs font-black text-[#123A73] dark:text-amber-400">{evt.title}</span>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{evt.date} • {evt.time}</p>
                    <p className="text-[10px] text-slate-400">Umwigisha: {evt.organizer} • {evt.location}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-600">
                    {evt.attendeesCount} Abitabiye
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 12. 👨👩👧 COMMUNITIES */}
      {/* ========================================================================= */}
      {activeAdminTab === 'COMMUNITIES' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="h-5 w-5 text-indigo-500" />
              <span>Ongeraho Itsinda Rishya (Create Christian Fellowship Group)</span>
            </h3>

            <form onSubmit={handleCreateCommunity} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Izina ry'Itsinda</label>
                <input
                  type="text"
                  placeholder="Urubyiruko mu Ijambo..."
                  value={newCommName}
                  onChange={(e) => setNewCommName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Icyiciro</label>
                <select
                  value={newCommCat}
                  onChange={(e) => setNewCommCat(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none"
                >
                  <option value="PRAYER">Amasengesho (Prayer)</option>
                  <option value="YOUTH">Urubyiruko (Youth)</option>
                  <option value="WOMEN">Abagore (Women)</option>
                  <option value="MEN">Abagabo (Men)</option>
                  <option value="WORSHIP">Kuramya (Worship)</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950 font-bold text-xs"
                >
                  Kora Itsinda
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">Amatsinda Ariho ({communities.length})</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {communities.map((comm) => (
                <div key={comm.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
                  <span className="font-bold text-xs text-slate-900 dark:text-white">{comm.name}</span>
                  <p className="text-[10px] text-slate-500">{comm.description}</p>
                  <div className="flex items-center justify-between text-[10px] text-amber-600 font-bold pt-2">
                    <span>{comm.membersCount} Abanyamuryango</span>
                    <span>{comm.category}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 13. 💬 MESSAGES */}
      {/* ========================================================================= */}
      {activeAdminTab === 'MESSAGES' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-blue-500" />
              <span>Broadcast Direct Message (Ohereza Ubutumwa kuri Bose)</span>
            </h3>

            <form onSubmit={handleSendBroadcastDM} className="space-y-3">
              <textarea
                rows={3}
                placeholder="Andika ubutumwa bugera kuri buri mukoresha muri private chat..."
                value={broadcastMessage}
                onChange={(e) => setBroadcastMessage(e.target.value)}
                className="w-full p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950 font-bold text-xs shadow-md"
              >
                Ohereza Bose (Send to All Chats)
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 14. 🔔 NOTIFICATIONS */}
      {/* ========================================================================= */}
      {activeAdminTab === 'NOTIFICATIONS' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Send className="h-5 w-5 text-amber-500" />
              <span>Ohereza Itangazo Rusange (System Push Notification)</span>
            </h3>

            <form onSubmit={handleSendNotification} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Umutwe w'Itangazo</label>
                  <input
                    type="text"
                    placeholder="Urugero: Amasengesho yihariye yo mu gitondo..."
                    value={newNotifTitle}
                    onChange={(e) => setNewNotifTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Ubwoko</label>
                  <select
                    value={newNotifType}
                    onChange={(e) => setNewNotifType(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none"
                  >
                    <option value="system">Itangazo (System)</option>
                    <option value="prayer">Amasengesho (Prayer)</option>
                    <option value="event">Igiterane (Event)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Ibisobanuro</label>
                <textarea
                  rows={2}
                  placeholder="Ibisobanuro birambuye by'itangazo..."
                  value={newNotifMsg}
                  onChange={(e) => setNewNotifMsg(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950 font-bold text-xs shadow-md"
              >
                Ohereza Itangazo Ako Kanya
              </button>
            </form>
          </div>

          <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">Amateka y'Amatangazo ({notifications.length})</h4>
            <div className="space-y-2">
              {notifications.map((n) => (
                <div key={n.id} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{n.title}</p>
                    <p className="text-[10px] text-slate-500">{n.message}</p>
                  </div>
                  <span className="text-[10px] text-slate-400">{new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 15. 🖼️ MEDIA */}
      {/* ========================================================================= */}
      {activeAdminTab === 'MEDIA' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <ImageIcon className="h-5 w-5 text-purple-500" />
            <span>Ububiko bw'Amafoto n'Ibirango (Media & Asset Library)</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {[
              { title: 'Hero Background', url: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=500&auto=format&fit=crop&q=80' },
              { title: 'Live Stream Poster', url: 'https://images.unsplash.com/photo-1544427920-c49ccfb85579?w=500&auto=format&fit=crop&q=80' },
              { title: 'Worship Community', url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&auto=format&fit=crop&q=80' },
              { title: 'Prayer Cell Banner', url: 'https://images.unsplash.com/photo-1519491050282-cf00c82424b4?w=500&auto=format&fit=crop&q=80' }
            ].map((media, i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 group relative">
                <img src={media.url} alt={media.title} className="w-full h-28 object-cover group-hover:scale-105 transition-transform" />
                <div className="p-2 bg-slate-900/90 text-white text-[10px] font-bold truncate">
                  {media.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 16. 📈 ANALYTICS */}
      {/* ========================================================================= */}
      {activeAdminTab === 'ANALYTICS' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 p-6 rounded-3xl bg-white dark:bg-[#0A182E] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white uppercase tracking-wider">
                Iterambere ry'Abakoresha n'Amasengesho (Growth Trends)
              </h4>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={userGrowthData}>
                    <defs>
                      <linearGradient id="userGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#123A73" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#123A73" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="prayerGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                    <XAxis dataKey="month" stroke="#888888" fontSize={11} />
                    <YAxis stroke="#888888" fontSize={11} />
                    <Tooltip />
                    <Area type="monotone" dataKey="users" stroke="#123A73" fillOpacity={1} fill="url(#userGrad)" name="Abakoresha" />
                    <Area type="monotone" dataKey="prayers" stroke="#D4AF37" fillOpacity={1} fill="url(#prayerGrad)" name="Amasengesho" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-[#0A182E] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white uppercase tracking-wider">
                Ibyiciro by'Amasengesho
              </h4>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={categoryShareData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                      {categoryShareData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 17. 🎨 BRANDING */}
      {/* ========================================================================= */}
      {activeAdminTab === 'BRANDING' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Palette className="h-5 w-5 text-amber-500" />
            <span>Ikirango n'Imiterere y'Ibara (Branding & Identity System)</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
              <span className="text-xs font-bold text-slate-500">Ibara Ry'Urufatiro (Primary Navy)</span>
              <div className="h-10 rounded-xl bg-[#123A73] flex items-center justify-center text-white text-xs font-mono font-bold">
                #123A73 (Royal Navy)
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
              <span className="text-xs font-bold text-slate-500">Ibara Ry'Icyubahiro (Accent Gold)</span>
              <div className="h-10 rounded-xl bg-[#D4AF37] flex items-center justify-center text-slate-900 text-xs font-mono font-bold">
                #D4AF37 (Warm Gold)
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
              <span className="text-xs font-bold text-slate-500">Icyemezo cy'Ubutumwa (Typography)</span>
              <p className="text-sm font-serif font-bold text-slate-900 dark:text-white">Playfair Display & Inter</p>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 18. ⚙️ SETTINGS (CMS) */}
      {/* ========================================================================= */}
      {activeAdminTab === 'SETTINGS' && (
        <form onSubmit={handleSaveCMS} className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Settings className="h-5 w-5 text-amber-500" />
              <span>Igenamiterere Rusange (General Platform Settings)</span>
            </h3>
            {cmsSaved && (
              <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                ✓ Byabitswe neza!
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Izina rya Platform</label>
              <input
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Insanganyamatsiko (Tagline)</label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Email y'Ubufasha</label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Telefone y'Ubufasha</label>
              <input
                type="text"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#123A73] text-white hover:bg-[#0A2246] dark:bg-amber-400 dark:text-slate-950 font-bold text-xs shadow-md"
            >
              Bika Igenamiterere (Save Settings)
            </button>
          </div>
        </form>
      )}

      {/* ========================================================================= */}
      {/* 19. 🔐 SECURITY */}
      {/* ========================================================================= */}
      {activeAdminTab === 'SECURITY' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Lock className="h-5 w-5 text-emerald-500" />
            <span>Umutekano n'Uburenganzira (RBAC Security & Protection)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
              <span className="text-xs font-bold text-slate-900 dark:text-white">Admin Privileges</span>
              <p className="text-xs text-slate-500">Ubwicanyi, amatangazo, guhindura roles, no gusiba contente.</p>
              <span className="text-[10px] font-bold text-emerald-600">✓ Fully Protected</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
              <span className="text-xs font-bold text-slate-900 dark:text-white">Rate Limiting & Anti-Spam</span>
              <p className="text-xs text-slate-500">Gukumira ibitekerezo byinshi cyangwa spam posts.</p>
              <span className="text-[10px] font-bold text-emerald-600">✓ Active</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
              <span className="text-xs font-bold text-slate-900 dark:text-white">Session Security</span>
              <p className="text-xs text-slate-500">Secure localStorage with fallback verification.</p>
              <span className="text-[10px] font-bold text-emerald-600">✓ Enforced</span>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 20. 🚦 FEATURE FLAGS */}
      {/* ========================================================================= */}
      {activeAdminTab === 'FLAGS' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <ToggleRight className="h-5 w-5 text-amber-500" />
            <span>Genzura Ibice By'Urubuga (Feature Flags & Toggles)</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(featureFlags).map(([key, isEnabled]) => (
              <div
                key={key}
                className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{key}</p>
                  <p className="text-[10px] text-slate-400">
                    {isEnabled ? 'Birakora neza ku bakoresha bose' : 'Byahagaritswe muri aka kanya'}
                  </p>
                </div>
                <button
                  onClick={() => toggleFeatureFlag(key as any)}
                  className={`p-2 rounded-xl transition-all ${
                    isEnabled ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                  }`}
                >
                  {isEnabled ? <ToggleRight className="h-6 w-6" /> : <ToggleLeft className="h-6 w-6" />}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 21. 📜 AUDIT LOGS */}
      {/* ========================================================================= */}
      {activeAdminTab === 'LOGS' && (
        <div className="bg-white dark:bg-[#0A182E] p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <History className="h-5 w-5 text-amber-500" />
            <span>Ibyakozwe n'Abayobozi (Security & Audit Logs)</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-800/60 uppercase font-bold text-[10px] text-slate-400">
                <tr>
                  <th className="p-3">Igihe</th>
                  <th className="p-3">Umuyobozi</th>
                  <th className="p-3">Igikorwa</th>
                  <th className="p-3">Ibisobanuro</th>
                  <th className="p-3">IP Address</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {(auditLogs || []).map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-3 font-mono text-[10px]">{new Date(log.timestamp).toLocaleString()}</td>
                    <td className="p-3 font-bold text-slate-900 dark:text-white">{log.adminName}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-[#123A73]/10 text-[#123A73] dark:bg-amber-950 dark:text-amber-300">
                        {log.action}
                      </span>
                    </td>
                    <td className="p-3">{log.details}</td>
                    <td className="p-3 font-mono text-[10px] text-slate-400">{log.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
