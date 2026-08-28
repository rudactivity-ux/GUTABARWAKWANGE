/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PostType, PostPrivacy } from '../types';
import {
  Send,
  BookOpen,
  HeartHandshake,
  Sparkles,
  Image,
  Lock,
  Globe,
  Users,
  Smile,
  X
} from 'lucide-react';

interface PostComposerProps {
  onSuccess?: () => void;
}

export const PostComposer: React.FC<PostComposerProps> = ({ onSuccess }) => {
  const { currentUser, createPost } = useApp();

  const [content, setContent] = useState('');
  const [postType, setPostType] = useState<PostType>('general');
  const [bibleReference, setBibleReference] = useState('');
  const [privacy, setPrivacy] = useState<PostPrivacy>('public');
  const [imageUrl, setImageUrl] = useState('');
  const [showVerseInput, setShowVerseInput] = useState(false);
  const [showImageInput, setShowImageInput] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    createPost({
      content,
      type: postType,
      bibleReference: showVerseInput && bibleReference ? bibleReference : undefined,
      imageUrl: showImageInput && imageUrl ? imageUrl : undefined,
      privacy
    });

    // Reset
    setContent('');
    setBibleReference('');
    setImageUrl('');
    setShowVerseInput(false);
    setShowImageInput(false);
    setPostType('general');

    if (onSuccess) onSuccess();
  };

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#0A182E] border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
      {/* Top author row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="h-10 w-10 rounded-full object-cover border-2 border-amber-400"
          />
          <div>
            <span className="font-bold text-sm text-slate-900 dark:text-white">
              {currentUser.name}
            </span>
            <div className="flex items-center gap-1 mt-0.5">
              <select
                id="post-privacy-select"
                value={privacy}
                onChange={(e) => setPrivacy(e.target.value as PostPrivacy)}
                className="text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded px-1.5 py-0.5 border-none focus:outline-none"
              >
                <option value="public">🌐 Bose (Public)</option>
                <option value="friends">👥 Abo nkurikira</option>
                <option value="private">🔒 Jye gusa</option>
              </select>
            </div>
          </div>
        </div>

        {/* Post Type Selector */}
        <select
          id="post-type-select"
          value={postType}
          onChange={(e) => setPostType(e.target.value as PostType)}
          className="text-xs font-bold px-2.5 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 border border-amber-200 dark:border-amber-800 focus:outline-none"
        >
          <option value="general">Ubutumwa rusange</option>
          <option value="scripture">Ijambo rya Bibiliya</option>
          <option value="prayer">Icyifuzo cy'Amasengesho</option>
          <option value="testimony">✨ Ubuhamya (Testimony)</option>
          <option value="sermon">Inyigisho (Sermon)</option>
          <option value="devotional">Inyigisho y'umunsi</option>
        </select>
      </div>

      {/* Main Textarea */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          id="post-composer-textarea"
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Sangiza abavandimwe ijambo ry'Imana, icyifuzo cy'amasengesho cyangwa ubuhamya..."
          className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-500 resize-none"
        />

        {/* Attached Scripture Verse Input */}
        {showVerseInput && (
          <div className="p-3 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <input
              id="attach-verse-input"
              type="text"
              placeholder="Urugero: Zaburi 121:1-2 cyangwa Yohana 3:16"
              value={bibleReference}
              onChange={(e) => setBibleReference(e.target.value)}
              className="flex-1 bg-transparent text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
            />
            <button
              type="button"
              id="remove-verse-btn"
              onClick={() => setShowVerseInput(false)}
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Attached Image Section with direct File Upload and Preview */}
        {showImageInput && (
          <div className="p-3.5 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/50 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-900 dark:text-blue-300 flex items-center gap-1.5">
                <Image className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>Shyiraho Ifoto (Upload Photo)</span>
              </span>
              <button
                type="button"
                id="remove-image-btn"
                onClick={() => {
                  setShowImageInput(false);
                  setImageUrl('');
                }}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = () => {
                      setImageUrl(reader.result as string);
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                className="block w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#123A73] file:text-white dark:file:bg-amber-400 dark:file:text-slate-950 cursor-pointer"
              />

              {imageUrl && (
                <div className="relative h-16 w-24 rounded-xl overflow-hidden border border-blue-400/50 shadow-sm shrink-0">
                  <img src={imageUrl} alt="Preview" className="h-full w-full object-cover" />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom tool buttons */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              id="toggle-verse-attachment-btn"
              onClick={() => setShowVerseInput(!showVerseInput)}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                showVerseInput
                  ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <BookOpen className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span className="hidden sm:inline">Umurongo</span>
            </button>

            <button
              type="button"
              id="toggle-image-attachment-btn"
              onClick={() => setShowImageInput(!showImageInput)}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                showImageInput
                  ? 'bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Image className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="hidden sm:inline">Ifoto</span>
            </button>
          </div>

          <button
            type="submit"
            id="submit-post-btn"
            disabled={!content.trim()}
            className="px-5 py-2 rounded-xl bg-[#123A73] hover:bg-[#0A2246] disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Sangiza (Post)</span>
          </button>
        </div>
      </form>
    </div>
  );
};
