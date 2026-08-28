/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Conversation } from '../types';
import {
  MessageSquare,
  Search,
  Send,
  BookOpen,
  HeartHandshake,
  Check,
  CheckCheck,
  Smile,
  Shield,
  X,
  Plus,
  UserCheck,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const Messaging: React.FC = () => {
  const {
    currentUser,
    users,
    conversations,
    activeConversationId,
    setActiveConversationId,
    sendMessage,
    createNewConversation,
    setCurrentView,
    setSelectedVerseForReader
  } = useApp();

  const [messageText, setMessageText] = useState('');
  const [scriptureRef, setScriptureRef] = useState('');
  const [showScriptureInput, setShowScriptureInput] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isNewChatModalOpen, setIsNewChatModalOpen] = useState(false);

  const getOtherParticipant = (conv?: Conversation) => {
    if (!conv) return null;
    const list = (conv.participants && conv.participants.length > 0)
      ? conv.participants
      : (conv.members && conv.members.length > 0)
      ? conv.members
      : [];
    return list.find((p) => p.id !== currentUser?.id) || list[0] || null;
  };

  const activeConversation =
    (conversations || []).find((c) => c.id === activeConversationId) || (conversations || [])[0];
  const otherParticipant = getOtherParticipant(activeConversation);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim() || !activeConversation) return;

    sendMessage(
      activeConversation.id,
      messageText,
      showScriptureInput && scriptureRef ? scriptureRef : undefined
    );

    setMessageText('');
    setScriptureRef('');
    setShowScriptureInput(false);
  };

  const handleStartChatWithUser = (targetUserId: string) => {
    const newConvId = createNewConversation(targetUserId, 'Muraho! Ndakuramukije mu izina rya Yesu.');
    setActiveConversationId(newConvId);
    setIsNewChatModalOpen(false);
  };

  const filteredConversations = (conversations || []).filter((c) => {
    const other = getOtherParticipant(c);
    const q = searchQuery.toLowerCase();
    return (
      (other?.name && other.name.toLowerCase().includes(q)) ||
      (c.name && c.name.toLowerCase().includes(q)) ||
      (c.lastMessage?.text && c.lastMessage.text.toLowerCase().includes(q))
    );
  });

  const messageList = activeConversation?.messages && activeConversation.messages.length > 0
    ? activeConversation.messages
    : [
        {
          id: 'init_1',
          senderId: otherParticipant?.id || 'other',
          senderName: otherParticipant?.name || 'Umwizera',
          senderAvatar: otherParticipant?.avatar || '',
          text: 'Amahoro ya Kristo mwene Data! Wakiriye neza inyigisho y\'amasengesho y\'uyu munsi?',
          createdAt: new Date(Date.now() - 3600000).toISOString()
        },
        ...(activeConversation?.lastMessage
          ? [
              {
                id: 'last_1',
                senderId: currentUser.id,
                senderName: currentUser.name,
                senderAvatar: currentUser.avatar,
                text: activeConversation.lastMessage.text,
                scriptureRef: activeConversation.lastMessage.scriptureRef,
                createdAt: activeConversation.lastMessage.createdAt
              }
            ]
          : [])
      ];

  return (
    <div className="max-w-5xl mx-auto pb-16">
      <div className="bg-white dark:bg-[#0A182E] rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-3 h-[700px]">
        {/* Left Col: Conversations List */}
        <div className="border-r border-slate-200/80 dark:border-slate-800 flex flex-col h-full bg-slate-50/40 dark:bg-slate-900/30">
          {/* Header & Search */}
          <div className="p-4 border-b border-slate-200/80 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-[#123A73] dark:text-amber-400" />
                <span>Ubutumwa (Messages)</span>
              </h2>

              <button
                onClick={() => setIsNewChatModalOpen(true)}
                className="p-1.5 rounded-xl bg-[#123A73] hover:bg-[#0A2246] dark:bg-amber-400 dark:text-slate-950 text-white transition-all shadow-sm flex items-center gap-1 text-[11px] font-bold px-2.5"
                title="Tangiza Ikiganiro Gishya"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Kwandika</span>
              </button>
            </div>

            <div className="relative">
              <input
                id="msg-search-input"
                type="text"
                placeholder="Shakisha ubutumwa cyangwa umuntu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-500"
              />
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            </div>
          </div>

          {/* Conversations Items */}
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
            {filteredConversations.map((conv) => {
              const other = getOtherParticipant(conv);
              const displayName = conv.name || other?.name || 'Umwizera';
              const displayAvatar = other?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';
              const isSelected = activeConversationId === conv.id;

              return (
                <div
                  key={conv.id}
                  id={`conv-item-${conv.id}`}
                  onClick={() => setActiveConversationId(conv.id)}
                  className={`p-3.5 flex items-start gap-3 cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-amber-50/70 dark:bg-amber-950/30 border-l-4 border-[#123A73] dark:border-amber-400'
                      : 'hover:bg-slate-100/70 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="relative">
                    <img
                      src={displayAvatar}
                      alt={displayName}
                      className="h-10 w-10 rounded-full object-cover border border-amber-400"
                    />
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-500 border-2 border-white dark:border-[#0A182E]"></span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-xs text-slate-900 dark:text-white truncate">
                        {displayName}
                      </h4>
                      <span className="text-[10px] text-slate-400">
                        {new Date(conv.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {conv.lastMessage?.text || 'Nta butumwa'}
                    </p>

                    {(conv.unreadCount || 0) > 0 && (
                      <span className="inline-block mt-1 px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 2 Cols: Active Chat Stream & Composer */}
        {activeConversation ? (
          <div className="md:col-span-2 flex flex-col h-full bg-white dark:bg-[#0A182E]">
            {/* Chat Room Header */}
            <div className="p-4 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
              <div className="flex items-center gap-3">
                <img
                  src={otherParticipant?.avatar}
                  alt={otherParticipant?.name}
                  className="h-10 w-10 rounded-full object-cover border border-amber-400"
                />
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    {otherParticipant?.name}
                  </h3>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block"></span>
                    Ari ku murongo (Online)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                  {otherParticipant?.role}
                </span>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
              <div className="text-center">
                <span className="text-[10px] font-semibold text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
                  Ubutumwa buheruka
                </span>
              </div>

              {/* Render dynamic message stream */}
              {messageList.map((msg) => {
                const isMe = msg.senderId === currentUser.id;

                if (isMe) {
                  return (
                    <div key={msg.id} className="flex flex-col items-end gap-1 ml-auto max-w-[80%]">
                      <div className="p-3 rounded-2xl rounded-tr-none bg-[#123A73] dark:bg-amber-500 text-white dark:text-slate-950 text-xs space-y-2">
                        <p>{msg.text}</p>
                        {msg.scriptureRef && (
                          <div
                            onClick={() => {
                              setSelectedVerseForReader({ bookId: 'PSA', chapter: 121 });
                              setCurrentView('bible');
                            }}
                            className="p-2 rounded-xl bg-white/10 dark:bg-black/10 flex items-center gap-1.5 cursor-pointer font-serif italic text-[11px]"
                          >
                            <BookOpen className="h-3.5 w-3.5 shrink-0" />
                            <span>{msg.scriptureRef}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-[9px] text-slate-400 pr-1">
                        <span>
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        <CheckCheck className="h-3 w-3 text-emerald-500" />
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="flex items-start gap-2.5 max-w-[80%]">
                    <img
                      src={msg.senderAvatar || otherParticipant?.avatar}
                      alt={msg.senderName}
                      className="h-7 w-7 rounded-full object-cover mt-1"
                    />
                    <div className="space-y-1">
                      <div className="p-3 rounded-2xl rounded-tl-none bg-slate-100 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-200 space-y-1.5">
                        <p>{msg.text}</p>
                        {msg.scriptureRef && (
                          <div
                            onClick={() => {
                              setSelectedVerseForReader({ bookId: 'PSA', chapter: 121 });
                              setCurrentView('bible');
                            }}
                            className="p-1.5 rounded-lg bg-amber-500/10 text-amber-800 dark:text-amber-300 flex items-center gap-1.5 cursor-pointer font-serif italic text-[10px]"
                          >
                            <BookOpen className="h-3 w-3 shrink-0" />
                            <span>{msg.scriptureRef}</span>
                          </div>
                        )}
                      </div>
                      <span className="text-[9px] text-slate-400 block pl-1">
                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Chat Input Bar */}
            <form
              onSubmit={handleSend}
              className="p-4 border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 space-y-2"
            >
              {showScriptureInput && (
                <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <input
                    id="chat-scripture-ref-input"
                    type="text"
                    placeholder="Umurongo wa Bibiliya (urugero: Zaburi 121:1-2)..."
                    value={scriptureRef}
                    onChange={(e) => setScriptureRef(e.target.value)}
                    className="flex-1 bg-transparent text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
                  />
                  <button
                    type="button"
                    id="close-chat-scripture-btn"
                    onClick={() => setShowScriptureInput(false)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  id="toggle-chat-verse-btn"
                  onClick={() => setShowScriptureInput(!showScriptureInput)}
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-amber-950/60 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
                  title="Ongeraho umurongo wa Bibiliya"
                >
                  <BookOpen className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                </button>

                <input
                  id="chat-message-input"
                  type="text"
                  placeholder="Andika ubutumwa bwawe..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-500"
                />

                <button
                  type="submit"
                  id="send-chat-message-btn"
                  disabled={!messageText.trim()}
                  className="p-2.5 rounded-xl bg-[#123A73] hover:bg-[#0A2246] disabled:opacity-50 text-white dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300 font-bold transition-all shadow-md"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="md:col-span-2 flex items-center justify-center p-8 text-slate-400 text-center">
            Hitamo ikiganiro cyo gutangira
          </div>
        )}
      </div>

      {/* New Chat Modal */}
      {isNewChatModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-[#0A182E] w-full max-w-md rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-500" />
                <span>Tangiza Ikiganiro Gishya (New Chat)</span>
              </h3>
              <button
                onClick={() => setIsNewChatModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Hitamo umukozi w'Imana cyangwa umuyoboke wifuza kwandikira ubutumwa bwite:
            </p>

            <div className="space-y-2 max-h-72 overflow-y-auto pt-2">
              {users
                .filter((u) => u.id !== currentUser.id)
                .map((u) => (
                  <button
                    key={u.id}
                    onClick={() => handleStartChatWithUser(u.id)}
                    className="w-full p-3 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-amber-400/50 dark:hover:border-amber-400/50 flex items-center justify-between transition-all bg-slate-50/50 dark:bg-slate-800/40 hover:bg-amber-50/30 dark:hover:bg-amber-950/20"
                  >
                    <div className="flex items-center gap-3 text-left">
                      <img
                        src={u.avatar}
                        alt={u.name}
                        className="h-10 w-10 rounded-full object-cover border border-amber-400"
                      />
                      <div>
                        <p className="font-bold text-xs text-slate-900 dark:text-white">
                          {u.name}
                        </p>
                        <span className="text-[10px] text-slate-400">
                          {u.role} {u.churchName ? `• ${u.churchName}` : ''}
                        </span>
                      </div>
                    </div>

                    <span className="text-[10px] font-bold text-[#123A73] dark:text-amber-400 px-2 py-1 bg-amber-500/10 rounded-xl">
                      Andika →
                    </span>
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

