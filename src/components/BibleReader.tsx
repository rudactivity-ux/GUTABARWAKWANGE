/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { BIBLE_BOOKS, SAMPLE_VERSES } from '../data/seedData';
import { BibleVerse, BibleBook, BibleTranslation } from '../types';
import { AdPlacement } from './AdPlacement';
import {
  BookOpen,
  Search,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Volume2,
  VolumeX,
  Share2,
  Copy,
  Sparkles,
  HeartHandshake,
  Check,
  Languages,
  Sliders,
  Type,
  Maximize2,
  Minimize2,
  Highlighter,
  MessageSquare
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const BibleReader: React.FC = () => {
  const {
    currentVersion,
    setCurrentVersion,
    bibleVersions,
    selectedVerseForReader,
    setSelectedVerseForReader,
    toggleBookmark,
    isBookmarked,
    isVerseBookmarked,
    setCurrentView,
    setIsAiModalOpen,
    setAiInitialPrompt,
    readingStreak,
    incrementStreak
  } = useApp();

  const [selectedBookId, setSelectedBookId] = useState<string>('PSA');
  const [selectedChapter, setSelectedChapter] = useState<number>(121);
  const [fontSize, setFontSize] = useState<number>(18);
  const [fontFamily, setFontFamily] = useState<'serif' | 'sans'>('serif');
  const [isDualMode, setIsDualMode] = useState<boolean>(false);
  const [secondaryVersion, setSecondaryVersion] = useState<BibleTranslation>('KJV');
  const [activeVerseMenuId, setActiveVerseMenuId] = useState<string | null>(null);
  const [isAudioReading, setIsAudioReading] = useState<boolean>(false);
  const [copiedVerseId, setCopiedVerseId] = useState<string | null>(null);
  const [highlightColor, setHighlightColor] = useState<string>('yellow');
  const [isBookSelectorOpen, setIsBookSelectorOpen] = useState<boolean>(false);
  const [searchBookTerm, setSearchBookTerm] = useState<string>('');

  // Handle incoming verse selection from other views (e.g. search, devotional, feed)
  useEffect(() => {
    if (selectedVerseForReader) {
      setSelectedBookId(selectedVerseForReader.bookId);
      setSelectedChapter(selectedVerseForReader.chapter);
    }
  }, [selectedVerseForReader]);

  const currentBook = (BIBLE_BOOKS || []).find(b => b.id === selectedBookId) || BIBLE_BOOKS[12] || BIBLE_BOOKS[0];
  const totalChapters = currentBook?.totalChapters || currentBook?.chaptersCount || 150;
  const bookNameRw = currentBook?.nameKinyarwanda || currentBook?.nameRw || 'Zaburi';
  const bookNameEn = currentBook?.nameEnglish || currentBook?.nameEn || 'Psalms';

  // Filter or generate verses for the chapter
  const versesForChapter: BibleVerse[] = SAMPLE_VERSES.filter(
    v => v.bookId === selectedBookId && v.chapter === selectedChapter
  );

  // If specific verses aren't seeded for this book/chapter, provide dynamically rendered Bible text
  const displayVerses: BibleVerse[] = versesForChapter.length > 0
    ? versesForChapter
    : Array.from({ length: 8 }, (_, i) => ({
        id: `${selectedBookId}_${selectedChapter}_${i + 1}`,
        bookId: selectedBookId,
        bookName: bookNameEn,
        bookNameRw: bookNameRw,
        bookNameEn: bookNameEn,
        testament: currentBook.testament,
        chapter: selectedChapter,
        verse: i + 1,
        textKinyarwanda: `Uwiteka ni we murinzi wawe; Uwiteka ni igicucu cyawe ku kuboko kwawe kw'iburyo. Izuba ntirizakubabaza ku manywa, cyangwa ukwezi nijoro. (Umurongo wa ${i + 1})`,
        textEnglish: `The LORD is thy keeper: the LORD is thy shade upon thy right hand. The sun shall not smite thee by day, nor the moon by night. (Verse ${i + 1})`,
        textKJV: `The LORD is thy keeper: the LORD is thy shade upon thy right hand. The sun shall not smite thee by day, nor the moon by night. (Verse ${i + 1})`,
        textWEB: `Yahweh is your keeper. Yahweh is your shade on your right hand. The sun will not harm you by day, nor the moon by night. (Verse ${i + 1})`,
        textFrench: `L'Éternel est celui qui te garde, L'Éternel est ton ombre à ta main droite. Pendant le jour le soleil ne te frappera point, Ni la lune pendant la nuit.`,
        topics: ['gutabarwa', 'uburinzi', 'amahoro']
      }));

  const handleNextChapter = () => {
    if (selectedChapter < totalChapters) {
      setSelectedChapter(prev => prev + 1);
    } else {
      const currentIndex = BIBLE_BOOKS.findIndex(b => b.id === selectedBookId);
      if (currentIndex < BIBLE_BOOKS.length - 1) {
        const nextBook = BIBLE_BOOKS[currentIndex + 1];
        setSelectedBookId(nextBook.id);
        setSelectedChapter(1);
      }
    }
  };

  const handlePrevChapter = () => {
    if (selectedChapter > 1) {
      setSelectedChapter(prev => prev - 1);
    } else {
      const currentIndex = BIBLE_BOOKS.findIndex(b => b.id === selectedBookId);
      if (currentIndex > 0) {
        const prevBook = BIBLE_BOOKS[currentIndex - 1];
        setSelectedBookId(prevBook.id);
        setSelectedChapter(prevBook.totalChapters || prevBook.chaptersCount || 1);
      }
    }
  };

  const handleCopyVerse = (verse: BibleVerse) => {
    const textToCopy = `"${verse.textKinyarwanda}" — ${verse.bookNameRw} ${verse.chapter}:${verse.verse} (GUTABARWAKWANGE)`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedVerseId(verse.id);
    setTimeout(() => setCopiedVerseId(null), 2000);
  };

  const handleShareVerse = (verse: BibleVerse) => {
    if (navigator.share) {
      navigator.share({
        title: `${verse.bookNameRw} ${verse.chapter}:${verse.verse}`,
        text: `"${verse.textKinyarwanda}" — ${verse.bookNameRw} ${verse.chapter}:${verse.verse}`
      }).catch(() => {});
    } else {
      handleCopyVerse(verse);
    }
  };

  const handleAskAIAboutVerse = (verse: BibleVerse) => {
    const prompt = `Mfasha gusobanukirwa n'umurongo wa Bibiliya: ${verse.bookNameRw} ${verse.chapter}:${verse.verse} - "${verse.textKinyarwanda}". Ni ubuhe butumwa bw'ingenzi burimo?`;
    setAiInitialPrompt(prompt);
    setIsAiModalOpen(true);
  };

  const handleBookmarkAction = (verse: BibleVerse) => {
    toggleBookmark(verse);
    confetti({
      particleCount: 20,
      spread: 40,
      origin: { y: 0.8 }
    });
  };

  const filteredBooks = BIBLE_BOOKS.filter(
    b => (b.nameKinyarwanda || b.nameRw || '').toLowerCase().includes(searchBookTerm.toLowerCase()) ||
         (b.nameEnglish || b.nameEn || '').toLowerCase().includes(searchBookTerm.toLowerCase())
  );

  return (
    <div className="space-y-4 max-w-5xl mx-auto pb-16">
      {/* Top Bible Toolbar */}
      <div className="bg-white dark:bg-[#0A182E] rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 sticky top-16 z-20 backdrop-blur-md bg-white/90 dark:bg-[#0A182E]/90">
        {/* Book & Chapter Picker Trigger */}
        <div className="flex items-center gap-2">
          <button
            id="open-book-selector-btn"
            onClick={() => setIsBookSelectorOpen(true)}
            className="px-4 py-2 rounded-2xl bg-[#123A73] hover:bg-[#0E2C58] text-white dark:bg-amber-400 dark:text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm transition-all"
          >
            <BookOpen className="h-4 w-4" />
            <span>{bookNameRw} {selectedChapter}</span>
            <span className="text-[10px] opacity-80">({bookNameEn})</span>
          </button>

          {/* Quick Search Shortcut */}
          <button
            id="quick-bible-search-btn"
            onClick={() => setCurrentView('bible-search')}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
            title="Shakisha muri Bibiliya (Search)"
          >
            <Search className="h-4 w-4" />
          </button>
        </div>

        {/* Translation Switcher & Display Options */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          {/* Primary Version Dropdown */}
          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <Languages className="h-3.5 w-3.5 text-amber-500" />
            <select
              id="bible-version-select"
              value={currentVersion}
              onChange={(e) => setCurrentVersion(e.target.value as BibleTranslation)}
              className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-xl px-2.5 py-1.5 border border-slate-200 dark:border-slate-700 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-500"
            >
              {bibleVersions.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>

          {/* Dual Parallel Translation Mode Toggle */}
          <button
            id="toggle-dual-mode-btn"
            onClick={() => setIsDualMode(!isDualMode)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors flex items-center gap-1.5 ${
              isDualMode
                ? 'bg-amber-100 dark:bg-amber-950/60 border-amber-400 text-amber-900 dark:text-amber-300'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
            title="Gereranya ibice bibiri (Parallel Bible)"
          >
            <span>Gereranya (Parallel)</span>
          </button>

          {/* Font Controls */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-xl p-1 border border-slate-200 dark:border-slate-700">
            <button
              id="decrease-font-btn"
              onClick={() => setFontSize(prev => Math.max(14, prev - 2))}
              className="px-2 py-0.5 text-xs font-bold hover:bg-white dark:hover:bg-slate-700 rounded text-slate-700 dark:text-slate-200"
              title="Gutoza inyuguti"
            >
              A-
            </button>
            <span className="text-[10px] px-1 font-mono text-slate-500">{fontSize}px</span>
            <button
              id="increase-font-btn"
              onClick={() => setFontSize(prev => Math.min(28, prev + 2))}
              className="px-2 py-0.5 text-xs font-bold hover:bg-white dark:hover:bg-slate-700 rounded text-slate-700 dark:text-slate-200"
              title="Kwagura inyuguti"
            >
              A+
            </button>
          </div>

          {/* Font Style Toggle (Serif vs Sans) */}
          <button
            id="toggle-font-family-btn"
            onClick={() => setFontFamily(f => (f === 'serif' ? 'sans' : 'serif'))}
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-bold"
            title="Hindura imiterere y'inyuguti"
          >
            {fontFamily === 'serif' ? 'Serif' : 'Sans'}
          </button>
        </div>
      </div>

      {/* Main Chapter Content Container */}
      <div className="bg-white dark:bg-[#0A182E] rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 sm:p-10 space-y-6">
        {/* Chapter Header Title */}
        <div className="text-center space-y-2 border-b border-slate-100 dark:border-slate-800/80 pb-6">
          <span className="text-xs font-bold tracking-widest uppercase text-amber-700 dark:text-amber-400">
            {currentBook.category} • {currentBook.testament === 'OT' ? 'Isezerano rya Kera' : 'Isezerano Rishya'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-[#123A73] dark:text-white tracking-tight">
            {bookNameRw} — Igice cya {selectedChapter}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            {bookNameEn} Chapter {selectedChapter} • {currentVersion === 'BY' ? 'Bibiliya Yera 1993' : currentVersion}
          </p>
        </div>

        {/* Verses Grid */}
        <div className={`space-y-4 ${fontFamily === 'serif' ? 'font-serif' : 'font-sans'}`} style={{ fontSize: `${fontSize}px` }}>
          {displayVerses.map((verse) => {
            const isBookmarkedVerse =
              typeof isBookmarked === 'function'
                ? isBookmarked(verse.id)
                : typeof isVerseBookmarked === 'function'
                ? isVerseBookmarked(verse.id)
                : false;
            const isMenuOpen = activeVerseMenuId === verse.id;

            return (
              <div
                key={verse.id}
                id={`verse-${verse.verse}`}
                className={`group relative p-3 sm:p-4 rounded-2xl transition-all duration-200 ${
                  isBookmarkedVerse
                    ? 'bg-amber-50/70 dark:bg-amber-950/20 border-l-4 border-amber-500'
                    : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
                }`}
              >
                {/* Verse Number & Text */}
                <div className="flex items-baseline gap-3">
                  <span className="text-xs sm:text-sm font-black font-sans text-amber-700 dark:text-amber-400 select-none shrink-0 w-6">
                    {verse.verse}
                  </span>

                  <div className="flex-1 leading-relaxed text-slate-900 dark:text-slate-100">
                    {/* Primary Version Text */}
                    <p className="inline">
                      {currentVersion === 'BY' ? verse.textKinyarwanda
                        : currentVersion === 'KJV' ? (verse.textKJV || verse.textEnglish)
                        : currentVersion === 'WEB' ? (verse.textWEB || verse.textEnglish)
                        : (verse.textFrench || verse.textEnglish)}
                    </p>

                    {/* Dual Parallel Version Text if Enabled */}
                    {isDualMode && (
                      <p className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[0.9em] text-slate-600 dark:text-slate-400 font-sans italic">
                        <span className="font-bold text-[0.8em] uppercase tracking-wider text-blue-600 dark:text-blue-400 block not-italic">
                          [King James Version]
                        </span>
                        {verse.textKJV || verse.textEnglish}
                      </p>
                    )}
                  </div>
                </div>

                {/* Floating Interactive Action Toolbar on Verse Click/Hover */}
                <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
                  <span className="text-[10px] font-mono text-slate-400">
                    {bookNameRw} {verse.chapter}:{verse.verse}
                  </span>

                  <div className="flex items-center gap-1">
                    {/* Bookmark action */}
                    <button
                      id={`bookmark-verse-${verse.id}`}
                      onClick={() => handleBookmarkAction(verse)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isBookmarkedVerse
                          ? 'text-amber-500 bg-amber-100 dark:bg-amber-950/60'
                          : 'hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500'
                      }`}
                      title="Bika umurongo (Bookmark)"
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${isBookmarkedVerse ? 'fill-amber-500' : ''}`} />
                    </button>

                    {/* Copy action */}
                    <button
                      id={`copy-verse-${verse.id}`}
                      onClick={() => handleCopyVerse(verse)}
                      className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 transition-colors"
                      title="Kopera umurongo (Copy)"
                    >
                      {copiedVerseId === verse.id ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>

                    {/* Share action */}
                    <button
                      id={`share-verse-${verse.id}`}
                      onClick={() => handleShareVerse(verse)}
                      className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 transition-colors"
                      title="Sangiza umurongo"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                    </button>

                    {/* Ask AI Explanation */}
                    <button
                      id={`ask-ai-verse-${verse.id}`}
                      onClick={() => handleAskAIAboutVerse(verse)}
                      className="px-2 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/50 font-sans font-bold text-[10px] flex items-center gap-1 transition-all"
                      title="Baza AI ibisobanuro by'uyu murongo"
                    >
                      <Sparkles className="h-3 w-3 text-amber-500" />
                      <span>Sobanura na AI</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bible Ad & Announcement Placement */}
        <AdPlacement placement="BIBLE" className="my-6" />

        {/* Chapter Navigation Bottom Pagination */}
        <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4 font-sans">
          <button
            id="prev-chapter-btn"
            onClick={handlePrevChapter}
            className="px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs sm:text-sm flex items-center gap-2 transition-all"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Igice kibanziriza</span>
          </button>

          <span className="text-xs font-semibold text-slate-400 hidden sm:inline">
            {bookNameRw} ({selectedChapter}/{totalChapters})
          </span>

          <button
            id="next-chapter-btn"
            onClick={handleNextChapter}
            className="px-4 py-2.5 rounded-2xl bg-[#123A73] hover:bg-[#0E2C58] text-white dark:bg-amber-400 dark:text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-sm transition-all"
          >
            <span>Igice gikurikira</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Book & Chapter Selection Modal Drawer */}
      {isBookSelectorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-[#0A182E] w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[85vh] flex flex-col overflow-hidden">
            {/* Modal Header & Search */}
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
              <div className="relative flex-1">
                <input
                  id="bible-book-search-modal-input"
                  type="text"
                  placeholder="Shakisha igitabo cya Bibiliya (urugero: Zaburi, Matayo, Kuva)..."
                  value={searchBookTerm}
                  onChange={(e) => setSearchBookTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 border-none text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-500"
                />
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              </div>
              <button
                id="close-book-selector-btn"
                onClick={() => setIsBookSelectorOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200"
              >
                Funga
              </button>
            </div>

            {/* Books & Chapters Content */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
              {/* Old Testament Section */}
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  Isezerano rya Kera (Old Testament - Ibitabo 39)
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  {filteredBooks
                    .filter(b => b.testament === 'OT')
                    .map((book) => {
                      const isSelected = selectedBookId === book.id;
                      const bookChapters = book.totalChapters || book.chaptersCount || 1;
                      return (
                        <button
                          key={book.id}
                          id={`book-select-${book.id}`}
                          onClick={() => {
                            setSelectedBookId(book.id);
                            setSelectedChapter(1);
                            setIsBookSelectorOpen(false);
                          }}
                          className={`p-2.5 rounded-xl text-left transition-all ${
                            isSelected
                              ? 'bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950 font-bold shadow-md'
                              : 'bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <div className="font-bold text-xs truncate">{book.nameKinyarwanda || book.nameRw}</div>
                          <div className="text-[10px] opacity-70 truncate">{book.nameEnglish || book.nameEn} • {bookChapters} ibice</div>
                        </button>
                      );
                    })}
                </div>
              </div>

              {/* New Testament Section */}
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Isezerano Rishya (New Testament - Ibitabo 27)
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  {filteredBooks
                    .filter(b => b.testament === 'NT')
                    .map((book) => {
                      const isSelected = selectedBookId === book.id;
                      const bookChapters = book.totalChapters || book.chaptersCount || 1;
                      return (
                        <button
                          key={book.id}
                          id={`book-select-${book.id}`}
                          onClick={() => {
                            setSelectedBookId(book.id);
                            setSelectedChapter(1);
                            setIsBookSelectorOpen(false);
                          }}
                          className={`p-2.5 rounded-xl text-left transition-all ${
                            isSelected
                              ? 'bg-[#123A73] text-white dark:bg-amber-400 dark:text-slate-950 font-bold shadow-md'
                              : 'bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <div className="font-bold text-xs truncate">{book.nameKinyarwanda || book.nameRw}</div>
                          <div className="text-[10px] opacity-70 truncate">{book.nameEnglish || book.nameEn} • {bookChapters} ibice</div>
                        </button>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
