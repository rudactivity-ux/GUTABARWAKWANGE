/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PostComposer } from './PostComposer';
import { AdPlacement } from './AdPlacement';
import { Post, Comment } from '../types';
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  HeartHandshake,
  MoreVertical,
  Flag,
  Sparkles,
  BookOpen,
  Send,
  Check,
  Flame,
  Users
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const SocialFeed: React.FC = () => {
  const {
    currentUser,
    posts,
    likePost,
    savePost,
    prayForPost,
    addComment,
    comments,
    createReport,
    setCurrentView,
    setSelectedVerseForReader
  } = useApp();

  const [activeTab, setActiveTab] = useState<'FOR_YOU' | 'FOLLOWING' | 'TRENDING' | 'PRAYERS' | 'TESTIMONIES' | 'SERMONS'>('FOR_YOU');
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState('');
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);

  const handleShare = (post: Post) => {
    navigator.clipboard.writeText(`"${post.content}" — ${post.author.name} (GUTABARWAKWANGE)`);
    setCopiedPostId(post.id);
    setTimeout(() => setCopiedPostId(null), 2000);
  };

  const handleAddCommentSubmit = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;
    addComment(postId, newCommentText);
    setNewCommentText('');
  };

  // Filter posts
  const filteredPosts = (posts || []).filter((p) => {
    if (!p) return false;
    if (activeTab === 'PRAYERS') return p.type === 'prayer';
    if (activeTab === 'TESTIMONIES') return p.type === 'testimony';
    if (activeTab === 'SERMONS') return p.type === 'sermon';
    if (activeTab === 'TRENDING') return (p.likesCount || 0) >= 5 || (p.prayerReactionCount || 0) >= 3;
    return true;
  });

  return (
    <div className="space-y-6 max-w-3xl mx-auto pb-16">
      {/* Top Post Composer */}
      <PostComposer />

      {/* Feed Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200/80 dark:border-slate-800">
        {[
          { id: 'FOR_YOU', label: 'Ibyo Ukunda (For You)' },
          { id: 'FOLLOWING', label: 'Abo Ukurikira' },
          { id: 'TRENDING', label: '🔥 Bikunzwe' },
          { id: 'TESTIMONIES', label: '✨ Ubuhamya' },
          { id: 'PRAYERS', label: '🙏 Amasengesho' },
          { id: 'SERMONS', label: 'Inyigisho' }
        ].map((tab) => (
          <button
            key={tab.id}
            id={`feed-tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950 shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Posts Stream */}
      <div className="space-y-5">
        {/* Top Ad Banner if active */}
        <AdPlacement placement="BANNER" />

        {filteredPosts.map((post, index) => {
          const postComments = comments.filter(c => c.postId === post.id);
          const isCommentsOpen = activeCommentPostId === post.id;

          return (
            <React.Fragment key={post.id}>
              <div
                id={`feed-post-${post.id}`}
                className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#0A182E] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 hover:border-slate-300 dark:hover:border-slate-700 transition-all"
              >
              {/* Author Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="h-10 w-10 rounded-full object-cover border border-amber-400"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                        {post.author.name}
                      </span>
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#123A73]/10 text-[#123A73] dark:bg-amber-950 dark:text-amber-300">
                        {post.author.role}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {new Date(post.createdAt).toLocaleDateString()} {new Date(post.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      {post.communityName ? ` • ${post.communityName}` : ''}
                    </span>
                  </div>
                </div>

                {/* Badge Type */}
                {post.type === 'testimony' && (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-400 text-slate-950 flex items-center gap-1 shadow-sm">
                    <Sparkles className="h-3 w-3" />
                    <span>UBUHAMYA</span>
                  </span>
                )}
              </div>

              {/* Content Body */}
              <div className="space-y-3">
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
                  {post.content}
                </p>

                {/* Attached Scripture Banner */}
                {post.bibleReference && (
                  <div
                    onClick={() => {
                      setSelectedVerseForReader({ bookId: 'PSA', chapter: 121 });
                      setCurrentView('bible');
                    }}
                    className="p-3 rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 flex items-center justify-between cursor-pointer hover:bg-amber-100/60 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                      <span className="text-xs font-serif font-bold text-amber-900 dark:text-amber-300 italic">
                        {post.bibleReference}
                      </span>
                    </div>
                    <span className="text-[10px] font-bold text-[#123A73] dark:text-amber-400 underline">
                      Fungura muri Bibiliya →
                    </span>
                  </div>
                )}

                {/* Attached Image (if present) */}
                {post.imageUrl && (
                  <div className="rounded-2xl overflow-hidden max-h-96 bg-slate-100 dark:bg-slate-800">
                    <img
                      src={post.imageUrl}
                      alt="Post visual"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-medium text-slate-500 hover:text-[#123A73] dark:text-slate-400 dark:hover:text-amber-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Interactive Actions Toolbar */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-1 sm:gap-3">
                  {/* Like Button */}
                  <button
                    id={`like-post-btn-${post.id}`}
                    onClick={() => likePost(post.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl font-bold transition-all ${
                      post.likedByMe
                        ? 'text-rose-600 bg-rose-50 dark:bg-rose-950/40'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${post.likedByMe ? 'fill-rose-500 text-rose-500' : ''}`} />
                    <span>{post.likesCount}</span>
                  </button>

                  {/* NDASENGERA Prayer Action */}
                  <button
                    id={`pray-post-btn-${post.id}`}
                    onClick={() => prayForPost(post.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl font-bold transition-all ${
                      post.prayedByMe
                        ? 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                    title="Sengera iki kintu"
                  >
                    <HeartHandshake className="h-4 w-4 text-emerald-600" />
                    <span>{post.prayerReactionCount > 0 ? `${post.prayerReactionCount} Basenga` : 'Ndasengera'}</span>
                  </button>

                  {/* Comments Toggle */}
                  <button
                    id={`comments-toggle-btn-${post.id}`}
                    onClick={() => setActiveCommentPostId(isCommentsOpen ? null : post.id)}
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{post.commentsCount}</span>
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  {/* Bookmark Save */}
                  <button
                    id={`save-post-btn-${post.id}`}
                    onClick={() => savePost(post.id)}
                    className={`p-2 rounded-xl transition-colors ${
                      post.savedByMe ? 'text-amber-500' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                    title="Bika ubutumwa"
                  >
                    <Bookmark className={`h-4 w-4 ${post.savedByMe ? 'fill-amber-500' : ''}`} />
                  </button>

                  {/* Share */}
                  <button
                    id={`share-post-btn-${post.id}`}
                    onClick={() => handleShare(post)}
                    className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    title="Sangiza"
                  >
                    {copiedPostId === post.id ? <Check className="h-4 w-4 text-emerald-500" /> : <Share2 className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Expanded Inline Comments Section */}
              {isCommentsOpen && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3 animate-in fade-in">
                  {/* Comments list */}
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {postComments.length === 0 ? (
                      <p className="text-center text-xs text-slate-400 py-3">
                        Nta gitekerezo kirajyaho. Ba uwa mbere mu kwandika!
                      </p>
                    ) : (
                      postComments.map((cmt) => (
                        <div
                          key={cmt.id}
                          className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <img
                                src={cmt.author.avatar}
                                alt={cmt.author.name}
                                className="h-5 w-5 rounded-full object-cover"
                              />
                              <span className="font-bold text-slate-900 dark:text-slate-100">
                                {cmt.author.name}
                              </span>
                            </div>
                            <span className="text-[10px] text-slate-400">
                              {new Date(cmt.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="text-slate-700 dark:text-slate-300 pl-7">
                            {cmt.content}
                          </p>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Add comment input */}
                  <form onSubmit={(e) => handleAddCommentSubmit(post.id, e)} className="flex items-center gap-2 pt-2">
                    <input
                      id={`comment-input-${post.id}`}
                      type="text"
                      placeholder="Andika igitekerezo cyawe..."
                      value={newCommentText}
                      onChange={(e) => setNewCommentText(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-500"
                    />
                    <button
                      type="submit"
                      id={`send-comment-btn-${post.id}`}
                      className="p-2 rounded-xl bg-[#123A73] text-white hover:bg-[#0A2246] dark:bg-amber-400 dark:text-slate-950 font-bold transition-all shadow"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </form>
                </div>
              )}
              </div>
              {index === 1 && <AdPlacement placement="FEED" />}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
