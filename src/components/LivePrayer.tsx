/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  Radio,
  Users,
  Heart,
  Flame,
  Send,
  Sparkles,
  Pin,
  Mic,
  MicOff,
  Video,
  VideoOff,
  Volume2,
  Share2,
  Lock,
  MessageSquare,
  HeartHandshake,
  Smile,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const LivePrayer: React.FC = () => {
  const {
    currentUser,
    liveRooms,
    liveChat,
    sendLiveChatMessage,
    toggleHostLive,
    pinLiveMessage,
    language,
    t
  } = useApp();

  const [activeRoomId, setActiveRoomId] = useState<string>(liveRooms[0]?.id || 'live_1');
  const [chatInput, setChatInput] = useState('');
  const [isPrayerMode, setIsPrayerMode] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const chatMessagesEndRef = useRef<HTMLDivElement>(null);

  const activeRoom = (liveRooms || []).find(r => r.id === activeRoomId) || (liveRooms || [])[0];
  const roomMessages = activeRoom ? (liveChat || []).filter(m => m.roomId === activeRoom.id) : [];
  const pinnedMessage = roomMessages.find(m => m.isPinned);

  const isHost =
    activeRoom?.host?.id === currentUser?.id ||
    ['SUPER_ADMIN', 'ADMIN', 'PASTOR'].includes(currentUser?.role || '');

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatMessagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [roomMessages.length]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !activeRoom) return;

    sendLiveChatMessage(activeRoom.id, chatInput, isPrayerMode);
    setChatInput('');

    if (isPrayerMode) {
      confetti({
        particleCount: 25,
        spread: 40,
        origin: { y: 0.8 },
        colors: ['#D4AF37', '#1E8E5A']
      });
    }
  };

  const sendQuickPhrase = (phrase: string, isPrayer: boolean = true) => {
    if (!activeRoom) return;
    sendLiveChatMessage(activeRoom.id, phrase, isPrayer);
    confetti({
      particleCount: 15,
      spread: 30,
      origin: { y: 0.85, x: 0.85 }
    });
  };

  const triggerReaction = (type: 'HEART' | 'PRAYER' | 'FIRE' | 'DOVE') => {
    const colors = type === 'HEART' ? ['#E11D48', '#FB7185']
      : type === 'PRAYER' ? ['#D4AF37', '#FBBF24']
      : type === 'FIRE' ? ['#F97316', '#EA580C']
      : ['#38BDF8', '#818CF8'];

    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.75, x: 0.8 },
      colors
    });
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16">
      {/* Live Stream Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Video Broadcast & Host Info */}
        <div className="lg:col-span-2 space-y-4">
          {/* Main Video Stream Container */}
          <div className="relative aspect-video rounded-3xl overflow-hidden bg-slate-950 shadow-2xl border border-slate-800 flex flex-col justify-between p-4 sm:p-6 group">
            {/* Background Stream Simulation Image / Video feed */}
            <div className="absolute inset-0 z-0">
              <img
                src={activeRoom.thumbnailUrl}
                alt={activeRoom.title}
                className={`w-full h-full object-cover opacity-60 transition-transform duration-1000 ${
                  activeRoom.isLive ? 'scale-105 filter brightness-90' : 'grayscale'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/60"></div>
            </div>

            {/* Top Bar inside Video */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {activeRoom.isLive ? (
                  <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-red-600 text-white flex items-center gap-1.5 shadow-lg animate-pulse">
                    <Radio className="h-3.5 w-3.5" />
                    <span>AKO KANYA (LIVE)</span>
                  </span>
                ) : (
                  <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-slate-700 text-slate-300">
                    CYARANGIYE (OFFLINE)
                  </span>
                )}

                <span className="px-3 py-1 rounded-full text-xs font-bold bg-black/60 backdrop-blur-md text-white flex items-center gap-1.5 border border-white/10">
                  <Users className="h-3.5 w-3.5 text-amber-400" />
                  <span>{activeRoom.viewersCount} bari gusenga</span>
                </span>
              </div>

              {/* Host Controls */}
              {isHost && (
                <div className="flex items-center gap-2">
                  <button
                    id="host-toggle-live-btn"
                    onClick={() => toggleHostLive(activeRoom.id)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                      activeRoom.isLive ? 'bg-red-600/80 hover:bg-red-700 text-white' : 'bg-emerald-600 text-white'
                    }`}
                  >
                    {activeRoom.isLive ? 'Hagarika Live' : 'Tangiza Live'}
                  </button>
                </div>
              )}
            </div>

            {/* Pinned Scripture or Note Overlay */}
            {pinnedMessage ? (
              <div className="relative z-10 self-center max-w-lg bg-amber-500/90 text-slate-950 p-3 rounded-2xl shadow-xl backdrop-blur-md border border-amber-300 flex items-center gap-3 animate-in fade-in">
                <Pin className="h-4 w-4 shrink-0 fill-slate-950" />
                <div className="text-xs">
                  <span className="font-extrabold uppercase">{pinnedMessage.user.name}:</span> {pinnedMessage.message}
                </div>
              </div>
            ) : (
              <div className="relative z-10 self-center max-w-lg bg-black/60 backdrop-blur-md text-white px-4 py-2 rounded-2xl border border-white/20 text-center text-xs">
                <span className="font-serif italic text-amber-300">"{activeRoom.scriptureFocus}"</span>
              </div>
            )}

            {/* Bottom Stream Controls Bar */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10 text-white">
              <div className="flex items-center gap-3">
                <img
                  src={activeRoom.host.avatar}
                  alt={activeRoom.host.name}
                  className="h-10 w-10 rounded-full object-cover border-2 border-amber-400"
                />
                <div>
                  <h3 className="font-bold text-sm sm:text-base leading-tight">
                    {activeRoom.title}
                  </h3>
                  <p className="text-xs text-slate-300 flex items-center gap-1">
                    <span>{activeRoom.host.name}</span>
                    <span className="text-amber-400 font-semibold">({activeRoom.host.role})</span>
                  </p>
                </div>
              </div>

              {/* Action buttons inside live stream */}
              <div className="flex items-center gap-2">
                <button
                  id="live-mute-toggle-btn"
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                  title="Ijwi"
                >
                  {isMuted ? <MicOff className="h-4 w-4 text-red-400" /> : <Mic className="h-4 w-4" />}
                </button>

                <button
                  id="live-share-btn"
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    confetti({ particleCount: 20 });
                  }}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                  title="Sangiza link"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Reaction Floating Bar */}
          <div className="bg-white dark:bg-[#0A182E] p-4 rounded-3xl border border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2 shadow-sm">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Ohereza Umugisha Ako Kanya:
            </span>
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                id="reaction-heart-btn"
                onClick={() => triggerReaction('HEART')}
                className="p-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-rose-950/50 dark:hover:bg-rose-900/60 transition-transform active:scale-125 flex items-center gap-1 text-xs font-bold"
              >
                <Heart className="h-4 w-4 fill-rose-500" />
                <span>Urukundo</span>
              </button>

              <button
                id="reaction-prayer-btn"
                onClick={() => triggerReaction('PRAYER')}
                className="p-2.5 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:hover:bg-amber-900/60 transition-transform active:scale-125 flex items-center gap-1 text-xs font-bold"
              >
                <HeartHandshake className="h-4 w-4" />
                <span>Amen / Senga</span>
              </button>

              <button
                id="reaction-fire-btn"
                onClick={() => triggerReaction('FIRE')}
                className="p-2.5 rounded-2xl bg-orange-50 hover:bg-orange-100 text-orange-600 dark:bg-orange-950/50 dark:hover:bg-orange-900/60 transition-transform active:scale-125 flex items-center gap-1 text-xs font-bold"
              >
                <Flame className="h-4 w-4 fill-orange-500" />
                <span>Umwuka</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Col: Real-time Live Prayer Chat Stream */}
        <div className="bg-white dark:bg-[#0A182E] rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col h-[520px] overflow-hidden">
          {/* Chat Header */}
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-[#123A73] dark:text-amber-400" />
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Ibiganiro & Amasengesho Ako Kanya
              </h3>
            </div>
            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
              Real-time
            </span>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {roomMessages.map((msg) => (
              <div
                key={msg.id}
                className={`p-2.5 rounded-2xl text-xs space-y-1 transition-colors ${
                  msg.isPrayer
                    ? 'bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50'
                    : 'bg-slate-50 dark:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <img
                      src={msg.user.avatar}
                      alt={msg.user.name}
                      className="h-5 w-5 rounded-full object-cover"
                    />
                    <span className="font-bold text-slate-900 dark:text-slate-200">
                      {msg.user.name}
                    </span>
                    {msg.isPrayer && (
                      <span className="text-[9px] font-bold bg-amber-500 text-slate-950 px-1 rounded">
                        {language === 'en' ? 'Prayer' : 'Isengesho'}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[9px] text-slate-400">{msg.timestamp}</span>
                    {isHost && (
                      <button
                        id={`pin-msg-${msg.id}`}
                        onClick={() => pinLiveMessage(activeRoom.id, msg.id)}
                        className="text-slate-400 hover:text-amber-500"
                        title="Pin this message"
                      >
                        <Pin className={`h-3 w-3 ${msg.isPinned ? 'fill-amber-500 text-amber-500' : ''}`} />
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-slate-700 dark:text-slate-300 pl-6">
                  {msg.message}
                </p>
              </div>
            ))}
            <div ref={chatMessagesEndRef} />
          </div>

          {/* Quick Chat Response Chips */}
          <div className="px-3 py-1.5 bg-slate-50/80 dark:bg-slate-900/80 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => sendQuickPhrase('Amen! 🙏')}
              className="px-2 py-1 rounded-lg text-[10px] font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-amber-400 text-slate-700 dark:text-slate-200 whitespace-nowrap shadow-2xs"
            >
              🙏 Amen!
            </button>
            <button
              type="button"
              onClick={() => sendQuickPhrase('Haleluya! 🔥')}
              className="px-2 py-1 rounded-lg text-[10px] font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-amber-400 text-slate-700 dark:text-slate-200 whitespace-nowrap shadow-2xs"
            >
              🔥 Haleluya!
            </button>
            <button
              type="button"
              onClick={() => sendQuickPhrase(language === 'en' ? 'God Bless You! ❤️' : 'Imana iguhe umugisha! ❤️')}
              className="px-2 py-1 rounded-lg text-[10px] font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-amber-400 text-slate-700 dark:text-slate-200 whitespace-nowrap shadow-2xs"
            >
              ❤️ Umugisha
            </button>
            <button
              type="button"
              onClick={() => sendQuickPhrase(language === 'en' ? 'Glory to God! ✨' : 'Ishimwe n\'icyubahiro bibe iby\'Imana! ✨')}
              className="px-2 py-1 rounded-lg text-[10px] font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-amber-400 text-slate-700 dark:text-slate-200 whitespace-nowrap shadow-2xs"
            >
              ✨ Ishimwe
            </button>
          </div>

          {/* Chat Composer */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 space-y-2">
            <div className="flex items-center justify-between px-1">
              <button
                type="button"
                id="toggle-prayer-mode-btn"
                onClick={() => setIsPrayerMode(!isPrayerMode)}
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 transition-all ${
                  isPrayerMode
                    ? 'bg-amber-400 text-slate-950 shadow-sm'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                <HeartHandshake className="h-3 w-3" />
                <span>{isPrayerMode ? (language === 'en' ? 'Prayer Mode: ON' : 'Gusenga (Prayer Mode: ON)') : (language === 'en' ? 'Send as Prayer' : 'Injiza nk\'Isengesho')}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="live-chat-input"
                type="text"
                placeholder={isPrayerMode ? (language === 'en' ? 'Type your prayer request here...' : 'Andika isengesho ryawe hano...') : (language === 'en' ? 'Type a message...' : 'Andika ubutumwa...')}
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 px-3 py-2 text-xs rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-500"
              />
              <button
                type="submit"
                id="live-send-btn"
                className="p-2 rounded-xl bg-[#123A73] text-white hover:bg-[#0A2246] dark:bg-amber-400 dark:text-slate-950 font-bold transition-all shadow"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
