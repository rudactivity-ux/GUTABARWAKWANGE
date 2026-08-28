/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserProfile, UserRole } from '../types';
import {
  Users,
  Search,
  ShieldCheck,
  Award,
  Sparkles,
  MessageSquare,
  HeartHandshake,
  Church,
  Phone,
  Mail,
  ChevronRight,
  Flame,
  BookOpen,
  Filter,
  CheckCircle2,
  Lock,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface RolesDirectoryProps {
  onSelectUser?: (user: UserProfile) => void;
}

export const RolesDirectory: React.FC<RolesDirectoryProps> = ({ onSelectUser }) => {
  const {
    users,
    currentUser,
    setCurrentUser,
    createNewConversation,
    setActiveConversationId,
    setCurrentView,
    language,
    t
  } = useApp();

  const [selectedRole, setSelectedRole] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMinister, setSelectedMinister] = useState<UserProfile | null>(null);
  const [contactMessage, setContactMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const rolesFilter = [
    { id: 'ALL', labelRw: 'Bose', labelEn: 'All Roles', count: users.length },
    { id: 'SUPER_ADMIN', labelRw: 'Ubuyobozi Bukuru', labelEn: 'Super Admin', count: users.filter(u => u.role === 'SUPER_ADMIN').length },
    { id: 'PASTOR', labelRw: 'Abashumba (Pastors)', labelEn: 'Pastors', count: users.filter(u => u.role === 'PASTOR').length },
    { id: 'EVANGELIST', labelRw: 'Abavugabutumwa (Evangelists)', labelEn: 'Evangelists', count: users.filter(u => u.role === 'EVANGELIST').length },
    { id: 'MODERATOR', labelRw: 'Abagenzuzi (Moderators)', labelEn: 'Moderators', count: users.filter(u => u.role === 'MODERATOR').length },
    { id: 'CONTENT_MANAGER', labelRw: 'Abacunga Ibikubiyemo', labelEn: 'Content Managers', count: users.filter(u => u.role === 'CONTENT_MANAGER').length },
    { id: 'USER', labelRw: 'Abizera (Members)', labelEn: 'Believers & Members', count: users.filter(u => u.role === 'USER').length },
  ];

  const filteredUsers = users.filter((u) => {
    const matchesRole = selectedRole === 'ALL' || u.role === selectedRole;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      u.name.toLowerCase().includes(q) ||
      (u.church && u.church.toLowerCase().includes(q)) ||
      u.bio.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q);
    return matchesRole && matchesSearch;
  });

  const getRoleBadgeInfo = (role: UserRole) => {
    switch (role) {
      case 'SUPER_ADMIN':
        return { label: 'Super Admin', bg: 'bg-amber-500 text-slate-950', border: 'border-amber-400' };
      case 'PASTOR':
        return { label: 'Pastor / Umushumba', bg: 'bg-blue-600 text-white', border: 'border-blue-500' };
      case 'EVANGELIST':
        return { label: 'Evangelist / Umuvugabutumwa', bg: 'bg-emerald-600 text-white', border: 'border-emerald-500' };
      case 'MODERATOR':
        return { label: 'Moderator / Umugenzuzi', bg: 'bg-purple-600 text-white', border: 'border-purple-500' };
      case 'CONTENT_MANAGER':
        return { label: 'Content Manager / Umwanditsi', bg: 'bg-rose-600 text-white', border: 'border-rose-500' };
      default:
        return { label: 'Umwizera / Believer', bg: 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200', border: 'border-slate-300' };
    }
  };

  const handleStartMessage = (targetUser: UserProfile) => {
    const convId = createNewConversation(targetUser.id, `Muraho ${targetUser.name}! Nakeneraga ubufasha / isengesho.`);
    setActiveConversationId(convId);
    setCurrentView('messages');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-[#123A73] via-[#0A2246] to-[#123A73] text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-amber-500/30 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs font-bold uppercase tracking-wider">
            <Users className="h-3.5 w-3.5" />
            <span>{language === 'rw' ? 'Urwego rw\'Abakozi b\'Umurimo' : 'Ministry Leadership Directory'}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {language === 'rw'
              ? 'Abashumba, Abavugabutumwa, Abagenzuzi n\'Abayobozi'
              : 'Pastors, Evangelists, Moderators & Ministry Staff'}
          </h1>
          <p className="text-sm text-slate-200 leading-relaxed">
            {language === 'rw'
              ? 'Aha niho ushobora gusanga buri mukozi w\'Imana wese cyangwa umugenzuzi ukeneye kuganira nawe, kumusaba isengesho, cyangwa kumenya umurimo akora.'
              : 'Directly connect with pastors, evangelists, content creators, and moderators for spiritual guidance, prayers, and fellowship.'}
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-[#0A182E] p-4 sm:p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder={language === 'rw' ? 'Shaka umushumba, umuvugabutumwa, itorero...' : 'Search pastor, evangelist, church...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-400"
            />
          </div>

          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>{filteredUsers.length} {language === 'rw' ? 'Abakozi n\'Abakoresha babonetse' : 'Profiles found'}</span>
          </div>
        </div>

        {/* Role Pills Slider */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {rolesFilter.map((rf) => (
            <button
              key={rf.id}
              onClick={() => setSelectedRole(rf.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                selectedRole === rf.id
                  ? 'bg-[#123A73] dark:bg-amber-400 text-white dark:text-slate-950 shadow-md scale-105'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <span>{language === 'rw' ? rf.labelRw : rf.labelEn}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                selectedRole === rf.id ? 'bg-white/20 dark:bg-black/20' : 'bg-slate-200 dark:bg-slate-700'
              }`}>
                {rf.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Users & Leaders Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredUsers.map((u) => {
          const badge = getRoleBadgeInfo(u.role);
          return (
            <div
              key={u.id}
              className="bg-white dark:bg-[#0A182E] rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all p-5 flex flex-col justify-between space-y-4 group relative overflow-hidden"
            >
              {/* Top info */}
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="relative">
                    <img
                      src={u.avatar}
                      alt={u.name}
                      className="h-14 w-14 rounded-2xl object-cover border-2 border-amber-400 shadow-md"
                    />
                    {u.isVerified && (
                      <span className="absolute -bottom-1 -right-1 bg-blue-500 text-white p-0.5 rounded-full ring-2 ring-white dark:ring-slate-900" title="Verified">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>

                  <div className="text-right">
                    <span className={`inline-block px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider ${badge.bg} shadow-sm`}>
                      {badge.label}
                    </span>
                    {u.rankLevel && (
                      <div className="text-[10px] font-bold text-amber-600 dark:text-amber-400 mt-1 flex items-center justify-end gap-1">
                        <Award className="h-3 w-3" />
                        <span>Level {u.rankLevel} • {u.rankScore || 0} pts</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white group-hover:text-[#123A73] dark:group-hover:text-amber-400 transition-colors">
                    {u.name}
                  </h3>
                  {u.church && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                      <Church className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                      <span className="truncate">{u.church}</span>
                    </p>
                  )}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed bg-slate-50 dark:bg-slate-800/40 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                  {u.bio}
                </p>

                {/* Badges preview */}
                {u.badges && u.badges.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1">
                    {u.badges.slice(0, 3).map((b, i) => (
                      <span key={i} className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/20">
                        {b}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                <button
                  id={`msg-user-${u.id}`}
                  onClick={() => handleStartMessage(u)}
                  className="flex-1 py-2 rounded-2xl bg-[#123A73] hover:bg-[#0A2246] dark:bg-amber-400 dark:text-slate-950 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>{language === 'rw' ? 'Kwandikira' : 'Message'}</span>
                </button>

                <button
                  id={`prayer-req-user-${u.id}`}
                  onClick={() => {
                    setSelectedMinister(u);
                    setContactMessage('');
                    setSentNotice(false);
                  }}
                  className="p-2 rounded-2xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/50 dark:hover:bg-amber-900/60 text-amber-800 dark:text-amber-300 transition-colors"
                  title={language === 'rw' ? 'Saba Isengesho' : 'Request Prayer'}
                >
                  <HeartHandshake className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Prayer Request Modal with Minister */}
      {selectedMinister && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-[#0A182E] rounded-3xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <img
                  src={selectedMinister.avatar}
                  alt={selectedMinister.name}
                  className="h-10 w-10 rounded-2xl object-cover border border-amber-400"
                />
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                    {selectedMinister.name}
                  </h3>
                  <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400">
                    {selectedMinister.role}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedMinister(null)}
                className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
              >
                ✕
              </button>
            </div>

            {sentNotice ? (
              <div className="py-8 text-center space-y-3">
                <div className="h-12 w-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-base text-slate-900 dark:text-white">
                  {language === 'rw' ? 'Icyifuzo Cyoherejwe Neza!' : 'Prayer Request Sent!'}
                </h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  {language === 'rw'
                    ? `${selectedMinister.name} yakiriye ubutumwa bwawe kandi agiye kubusengera.`
                    : `${selectedMinister.name} has received your request and will hold you in prayer.`}
                </p>
                <button
                  onClick={() => setSelectedMinister(null)}
                  className="px-6 py-2 rounded-2xl bg-[#123A73] text-white text-xs font-bold"
                >
                  Funga
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  {language === 'rw' ? 'Andika icyifuzo cy\'amasengesho cyangwa ikibazo:' : 'Describe your prayer request or question:'}
                </label>
                <textarea
                  rows={4}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder={language === 'rw' ? 'Mwene Data nkeneye ko mumfasha gusengera...' : 'I would like prayer regarding...'}
                  className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                />

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setSelectedMinister(null)}
                    className="px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300"
                  >
                    Reka
                  </button>
                  <button
                    onClick={() => {
                      if (!contactMessage.trim()) return;
                      setSentNotice(true);
                      confetti({ particleCount: 30 });
                    }}
                    className="px-6 py-2 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-xs uppercase shadow-md flex items-center gap-1.5"
                  >
                    <HeartHandshake className="h-4 w-4" />
                    <span>{language === 'rw' ? 'Ohereza Icyifuzo' : 'Send Request'}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
