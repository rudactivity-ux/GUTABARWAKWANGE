/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  UserProfile,
  BibleVersion,
  BibleBook,
  BibleVerse,
  Post,
  Comment,
  PrayerRequest,
  LiveRoom,
  LiveChatMessage,
  Conversation,
  Community,
  EventItem,
  Devotional,
  AudioBibleTrack,
  NotificationItem,
  AdminSettings,
  FeatureFlags,
  ReportItem,
  AuditLog,
  AdItem
} from '../types';

export const INITIAL_VERSIONS: BibleVersion[] = [
  {
    id: 'BY',
    name: 'Bibiliya Yera',
    fullName: 'Bibiliya Yera mu Kinyarwanda (1993/Public Domain)',
    language: 'Kinyarwanda',
    publicDomain: true,
    copyrightNotice: 'Ijambo ry\'Imana mu Kinyarwanda',
    description: 'Bibiliya Yera yemewe mu matorero y\'ivugabutumwa (Protestant Canon: Ibitabo 66)'
  },
  {
    id: 'BN',
    name: 'Bibiliya Ntagatifu',
    fullName: 'Bibiliya Ntagatifu mu Kinyarwanda (Catholic Canon)',
    language: 'Kinyarwanda',
    publicDomain: true,
    copyrightNotice: 'Kirisitiya Gatolika mu Rwanda',
    description: 'Bibiliya Ntagatifu irimo ibitabo byose 73 (harimo n\'ibitabo bya Duteworokanoni: Tobiti, Yudita, Makabayo, Siraki, n\'ibindi)'
  },
  {
    id: 'KJV',
    name: 'King James (KJV)',
    fullName: 'King James Version (Authorized / Public Domain)',
    language: 'English',
    publicDomain: true,
    copyrightNotice: 'Public Domain',
    description: 'Classic Authorized King James Version'
  },
  {
    id: 'WEB',
    name: 'World English (WEB)',
    fullName: 'World English Bible (Public Domain)',
    language: 'English',
    publicDomain: true,
    copyrightNotice: 'Public Domain',
    description: 'Modern English translation'
  },
  {
    id: 'FR_LSG',
    name: 'Louis Segond (LSG)',
    fullName: 'Bible Louis Segond 1910 (Domaine Public)',
    language: 'Français',
    publicDomain: true,
    copyrightNotice: 'Domaine Public',
    description: 'Traduction française classique'
  }
];

export const BIBLE_BOOKS: BibleBook[] = [
  // Old Testament - Protestant & Catholic Shared
  { id: 'GEN', testament: 'OT', nameKinyarwanda: 'Itangiriro', nameEnglish: 'Genesis', abbreviation: 'Itang', totalChapters: 50, order: 1, category: 'Amategeko' },
  { id: 'EXO', testament: 'OT', nameKinyarwanda: 'Kuva', nameEnglish: 'Exodus', abbreviation: 'Kuva', totalChapters: 40, order: 2, category: 'Amategeko' },
  { id: 'LEV', testament: 'OT', nameKinyarwanda: 'Abalewi', nameEnglish: 'Leviticus', abbreviation: 'Abal', totalChapters: 27, order: 3, category: 'Amategeko' },
  { id: 'NUM', testament: 'OT', nameKinyarwanda: 'Kubara', nameEnglish: 'Numbers', abbreviation: 'Kuba', totalChapters: 36, order: 4, category: 'Amategeko' },
  { id: 'DEU', testament: 'OT', nameKinyarwanda: 'Gutegeka kwa Kabiri', nameEnglish: 'Deuteronomy', abbreviation: 'Gute', totalChapters: 34, order: 5, category: 'Amategeko' },
  { id: 'JOS', testament: 'OT', nameKinyarwanda: 'Yosuwa', nameEnglish: 'Joshua', abbreviation: 'Yos', totalChapters: 24, order: 6, category: 'Amateka' },
  { id: 'JDG', testament: 'OT', nameKinyarwanda: 'Abacamanza', nameEnglish: 'Judges', abbreviation: 'Abac', totalChapters: 21, order: 7, category: 'Amateka' },
  { id: 'RUT', testament: 'OT', nameKinyarwanda: 'Rusi', nameEnglish: 'Ruth', abbreviation: 'Rusi', totalChapters: 4, order: 8, category: 'Amateka' },
  { id: '1SA', testament: 'OT', nameKinyarwanda: '1 Samweli', nameEnglish: '1 Samuel', abbreviation: '1Sam', totalChapters: 31, order: 9, category: 'Amateka' },
  { id: '2SA', testament: 'OT', nameKinyarwanda: '2 Samweli', nameEnglish: '2 Samuel', abbreviation: '2Sam', totalChapters: 24, order: 10, category: 'Amateka' },
  { id: '1KI', testament: 'OT', nameKinyarwanda: '1 Abami', nameEnglish: '1 Kings', abbreviation: '1Abam', totalChapters: 22, order: 11, category: 'Amateka' },
  { id: '2KI', testament: 'OT', nameKinyarwanda: '2 Abami', nameEnglish: '2 Kings', abbreviation: '2Abam', totalChapters: 25, order: 12, category: 'Amateka' },
  { id: '1CH', testament: 'OT', nameKinyarwanda: '1 Ibyo ku Ngoma', nameEnglish: '1 Chronicles', abbreviation: '1Ngom', totalChapters: 29, order: 13, category: 'Amateka' },
  { id: '2CH', testament: 'OT', nameKinyarwanda: '2 Ibyo ku Ngoma', nameEnglish: '2 Chronicles', abbreviation: '2Ngom', totalChapters: 36, order: 14, category: 'Amateka' },
  { id: 'EZR', testament: 'OT', nameKinyarwanda: 'Ezira', nameEnglish: 'Ezra', abbreviation: 'Ezi', totalChapters: 10, order: 15, category: 'Amateka' },
  { id: 'NEH', testament: 'OT', nameKinyarwanda: 'Nehemiya', nameEnglish: 'Nehemiah', abbreviation: 'Neh', totalChapters: 13, order: 16, category: 'Amateka' },
  
  // Catholic Deuterocanonical Books (Bibiliya Ntagatifu)
  { id: 'TOB', testament: 'OT', nameKinyarwanda: 'Tobiti', nameEnglish: 'Tobit', abbreviation: 'Tob', totalChapters: 14, order: 17, category: 'Deuterocanon', isCatholicCanon: true },
  { id: 'JDT', testament: 'OT', nameKinyarwanda: 'Yudita', nameEnglish: 'Judith', abbreviation: 'Yud', totalChapters: 16, order: 18, category: 'Deuterocanon', isCatholicCanon: true },
  
  { id: 'EST', testament: 'OT', nameKinyarwanda: 'Esiteri', nameEnglish: 'Esther', abbreviation: 'Esit', totalChapters: 10, order: 19, category: 'Amateka' },
  { id: 'JOB', testament: 'OT', nameKinyarwanda: 'Yobu', nameEnglish: 'Job', abbreviation: 'Yobu', totalChapters: 42, order: 20, category: 'Inyandiko' },
  { id: 'PSA', testament: 'OT', nameKinyarwanda: 'Zaburi', nameEnglish: 'Psalms', abbreviation: 'Zab', totalChapters: 150, order: 21, category: 'Inyandiko' },
  { id: 'PRO', testament: 'OT', nameKinyarwanda: 'Imigani', nameEnglish: 'Proverbs', abbreviation: 'Imig', totalChapters: 31, order: 22, category: 'Inyandiko' },
  { id: 'ECC', testament: 'OT', nameKinyarwanda: 'Umubwiriza', nameEnglish: 'Ecclesiastes', abbreviation: 'Umub', totalChapters: 12, order: 23, category: 'Inyandiko' },
  { id: 'SNG', testament: 'OT', nameKinyarwanda: 'Indirimbo ya Salomo', nameEnglish: 'Song of Solomon', abbreviation: 'Indir', totalChapters: 8, order: 24, category: 'Inyandiko' },
  
  // Wisdom of Solomon & Sirach (Bibiliya Ntagatifu)
  { id: 'WIS', testament: 'OT', nameKinyarwanda: 'Ubwenge bwa Salomo', nameEnglish: 'Wisdom of Solomon', abbreviation: 'Ubwe', totalChapters: 19, order: 25, category: 'Deuterocanon', isCatholicCanon: true },
  { id: 'SIR', testament: 'OT', nameKinyarwanda: 'Bene Siraki (Siraki)', nameEnglish: 'Sirach / Ecclesiasticus', abbreviation: 'Sira', totalChapters: 51, order: 26, category: 'Deuterocanon', isCatholicCanon: true },
  
  { id: 'ISA', testament: 'OT', nameKinyarwanda: 'Yesaya', nameEnglish: 'Isaiah', abbreviation: 'Yes', totalChapters: 66, order: 27, category: 'Abahanuzi' },
  { id: 'JER', testament: 'OT', nameKinyarwanda: 'Yeremiya', nameEnglish: 'Jeremiah', abbreviation: 'Yer', totalChapters: 52, order: 28, category: 'Abahanuzi' },
  { id: 'LAM', testament: 'OT', nameKinyarwanda: 'Gucura Imborogo', nameEnglish: 'Lamentations', abbreviation: 'Imbor', totalChapters: 5, order: 29, category: 'Abahanuzi' },
  { id: 'BAR', testament: 'OT', nameKinyarwanda: 'Baruki', nameEnglish: 'Baruch', abbreviation: 'Bar', totalChapters: 6, order: 30, category: 'Deuterocanon', isCatholicCanon: true },
  { id: 'EZK', testament: 'OT', nameKinyarwanda: 'Ezekiyeli', nameEnglish: 'Ezekiel', abbreviation: 'Ezek', totalChapters: 48, order: 31, category: 'Abahanuzi' },
  { id: 'DAN', testament: 'OT', nameKinyarwanda: 'Daniyeli', nameEnglish: 'Daniel', abbreviation: 'Dan', totalChapters: 12, order: 32, category: 'Abahanuzi' },
  
  // Maccabees (Bibiliya Ntagatifu)
  { id: '1MA', testament: 'OT', nameKinyarwanda: '1 Abamakabayo', nameEnglish: '1 Maccabees', abbreviation: '1Maka', totalChapters: 16, order: 33, category: 'Deuterocanon', isCatholicCanon: true },
  { id: '2MA', testament: 'OT', nameKinyarwanda: '2 Abamakabayo', nameEnglish: '2 Maccabees', abbreviation: '2Maka', totalChapters: 15, order: 34, category: 'Deuterocanon', isCatholicCanon: true },
  
  { id: 'HOS', testament: 'OT', nameKinyarwanda: 'Hoseya', nameEnglish: 'Hosea', abbreviation: 'Hos', totalChapters: 14, order: 35, category: 'Abahanuzi' },
  { id: 'JOL', testament: 'OT', nameKinyarwanda: 'Yoweli', nameEnglish: 'Joel', abbreviation: 'Yow', totalChapters: 3, order: 36, category: 'Abahanuzi' },
  { id: 'AMO', testament: 'OT', nameKinyarwanda: 'Amosi', nameEnglish: 'Amos', abbreviation: 'Amos', totalChapters: 9, order: 37, category: 'Abahanuzi' },
  { id: 'MIC', testament: 'OT', nameKinyarwanda: 'Mika', nameEnglish: 'Micah', abbreviation: 'Mika', totalChapters: 7, order: 38, category: 'Abahanuzi' },
  { id: 'MAL', testament: 'OT', nameKinyarwanda: 'Malakiya', nameEnglish: 'Malachi', abbreviation: 'Mala', totalChapters: 4, order: 39, category: 'Abahanuzi' },

  // New Testament
  { id: 'MAT', testament: 'NT', nameKinyarwanda: 'Matayo', nameEnglish: 'Matthew', abbreviation: 'Mat', totalChapters: 28, order: 40, category: 'Ubutumwa' },
  { id: 'MRK', testament: 'NT', nameKinyarwanda: 'Mariko', nameEnglish: 'Mark', abbreviation: 'Mar', totalChapters: 16, order: 41, category: 'Ubutumwa' },
  { id: 'LUK', testament: 'NT', nameKinyarwanda: 'Luka', nameEnglish: 'Luke', abbreviation: 'Luk', totalChapters: 24, order: 42, category: 'Ubutumwa' },
  { id: 'JHN', testament: 'NT', nameKinyarwanda: 'Yohana', nameEnglish: 'John', abbreviation: 'Yoh', totalChapters: 21, order: 43, category: 'Ubutumwa' },
  { id: 'ACT', testament: 'NT', nameKinyarwanda: 'Ibyakozwe n\'Intumwa', nameEnglish: 'Acts', abbreviation: 'Ibyak', totalChapters: 28, order: 44, category: 'Ibyakozwe' },
  { id: 'ROM', testament: 'NT', nameKinyarwanda: 'Abaroma', nameEnglish: 'Romans', abbreviation: 'Rom', totalChapters: 16, order: 45, category: 'Inzandiko' },
  { id: '1CO', testament: 'NT', nameKinyarwanda: '1 Abakorinto', nameEnglish: '1 Corinthians', abbreviation: '1Kor', totalChapters: 16, order: 46, category: 'Inzandiko' },
  { id: '2CO', testament: 'NT', nameKinyarwanda: '2 Abakorinto', nameEnglish: '2 Corinthians', abbreviation: '2Kor', totalChapters: 13, order: 47, category: 'Inzandiko' },
  { id: 'GAL', testament: 'NT', nameKinyarwanda: 'Abagalatiya', nameEnglish: 'Galatians', abbreviation: 'Gal', totalChapters: 6, order: 48, category: 'Inzandiko' },
  { id: 'EPH', testament: 'NT', nameKinyarwanda: 'Abefeso', nameEnglish: 'Ephesians', abbreviation: 'Efes', totalChapters: 6, order: 49, category: 'Inzandiko' },
  { id: 'PHP', testament: 'NT', nameKinyarwanda: 'Abafilipi', nameEnglish: 'Philippians', abbreviation: 'Fil', totalChapters: 4, order: 50, category: 'Inzandiko' },
  { id: 'COL', testament: 'NT', nameKinyarwanda: 'Abakolosayi', nameEnglish: 'Colossians', abbreviation: 'Kol', totalChapters: 4, order: 51, category: 'Inzandiko' },
  { id: '1TH', testament: 'NT', nameKinyarwanda: '1 Abatesalonike', nameEnglish: '1 Thessalonians', abbreviation: '1Tes', totalChapters: 5, order: 52, category: 'Inzandiko' },
  { id: '2TH', testament: 'NT', nameKinyarwanda: '2 Abatesalonike', nameEnglish: '2 Thessalonians', abbreviation: '2Tes', totalChapters: 3, order: 53, category: 'Inzandiko' },
  { id: '1TI', testament: 'NT', nameKinyarwanda: '1 Timoteyo', nameEnglish: '1 Timothy', abbreviation: '1Tim', totalChapters: 6, order: 54, category: 'Inzandiko' },
  { id: '2TI', testament: 'NT', nameKinyarwanda: '2 Timoteyo', nameEnglish: '2 Timothy', abbreviation: '2Tim', totalChapters: 4, order: 55, category: 'Inzandiko' },
  { id: 'TIT', testament: 'NT', nameKinyarwanda: 'Tito', nameEnglish: 'Titus', abbreviation: 'Tito', totalChapters: 3, order: 56, category: 'Inzandiko' },
  { id: 'PHM', testament: 'NT', nameKinyarwanda: 'Filemoni', nameEnglish: 'Philemon', abbreviation: 'File', totalChapters: 1, order: 57, category: 'Inzandiko' },
  { id: 'HEB', testament: 'NT', nameKinyarwanda: 'Abaheburayo', nameEnglish: 'Hebrews', abbreviation: 'Heb', totalChapters: 13, order: 58, category: 'Inzandiko' },
  { id: 'JAS', testament: 'NT', nameKinyarwanda: 'Yakobo', nameEnglish: 'James', abbreviation: 'Yak', totalChapters: 5, order: 59, category: 'Inzandiko' },
  { id: '1PE', testament: 'NT', nameKinyarwanda: '1 Petero', nameEnglish: '1 Peter', abbreviation: '1Pet', totalChapters: 5, order: 60, category: 'Inzandiko' },
  { id: '2PE', testament: 'NT', nameKinyarwanda: '2 Petero', nameEnglish: '2 Peter', abbreviation: '2Pet', totalChapters: 3, order: 61, category: 'Inzandiko' },
  { id: '1JN', testament: 'NT', nameKinyarwanda: '1 Yohana', nameEnglish: '1 John', abbreviation: '1Yoh', totalChapters: 5, order: 62, category: 'Inzandiko' },
  { id: '2JN', testament: 'NT', nameKinyarwanda: '2 Yohana', nameEnglish: '2 John', abbreviation: '2Yoh', totalChapters: 1, order: 63, category: 'Inzandiko' },
  { id: '3JN', testament: 'NT', nameKinyarwanda: '3 Yohana', nameEnglish: '3 John', abbreviation: '3Yoh', totalChapters: 1, order: 64, category: 'Inzandiko' },
  { id: 'JUD', testament: 'NT', nameKinyarwanda: 'Yuda', nameEnglish: 'Jude', abbreviation: 'Yuda', totalChapters: 1, order: 65, category: 'Inzandiko' },
  { id: 'REV', testament: 'NT', nameKinyarwanda: 'Ibyahishuwe', nameEnglish: 'Revelation', abbreviation: 'Ibyah', totalChapters: 22, order: 66, category: 'Ibyahishuwe' }
];

export const SAMPLE_VERSES: BibleVerse[] = [
  // Psalms 23
  { id: 'PSA_23_1', bookId: 'PSA', bookName: 'Psalms', bookNameRw: 'Zaburi', chapter: 23, verse: 1, textKinyarwanda: 'Uwiteka ni we mwungeri wanjye, sinzakena.', textEnglish: 'The LORD is my shepherd; I shall not want.', topics: ['Imana', 'kwizera', 'amahoro', 'uburindiro'] },
  { id: 'PSA_23_2', bookId: 'PSA', bookName: 'Psalms', bookNameRw: 'Zaburi', chapter: 23, verse: 2, textKinyarwanda: 'Andyamisha mu byanya by\'ubwatsi bwiza, anyobora ku mazi adasuma.', textEnglish: 'He maketh me to lie down in green pastures: he leadeth me beside the still waters.', topics: ['amahoro', 'ubutunzi', 'gutabarwa'] },
  { id: 'PSA_23_3', bookId: 'PSA', bookName: 'Psalms', bookNameRw: 'Zaburi', chapter: 23, verse: 3, textKinyarwanda: 'Agasubiza intege mu bugingo bwanjye, anyobora mu nzira zo gukiranuka ku bw\'izina rye.', textEnglish: 'He restoreth my soul: he leadeth me in the paths of righteousness for his name\'s sake.', topics: ['gukiranuka', 'imbaraga', 'gukiza'] },
  { id: 'PSA_23_4', bookId: 'PSA', bookName: 'Psalms', bookNameRw: 'Zaburi', chapter: 23, verse: 4, textKinyarwanda: 'Naho nanyura mu gikombe cy\'igicucu cy\'urupfu, sinzatinya ikibi cyose kuko uri kumwe nanjye; inkoni yawe n\'inyobozo yawe ni byo bimpumuriza.', textEnglish: 'Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.', topics: ['uburinzi', 'gutabarwa', 'ubwoba', 'ibyiringiro'] },
  { id: 'PSA_23_5', bookId: 'PSA', bookName: 'Psalms', bookNameRw: 'Zaburi', chapter: 23, verse: 5, textKinyarwanda: 'Uransasukira ameza mu maso y\'abanzi banjye, unsize amavuta mu mutwe, igikombe cyanjye kirasāba.', textEnglish: 'Thou preparest a table before me in the presence of mine enemies: thou anointest my head with oil; my cup runneth over.', topics: ['umugisha', 'gutsinda', 'amavuta'] },
  { id: 'PSA_23_6', bookId: 'PSA', bookName: 'Psalms', bookNameRw: 'Zaburi', chapter: 23, verse: 6, textKinyarwanda: 'Ni ukuri imbabazi n\'ineza bizankurikira iminsi yose yo kubaho kwanjye, nanjye nzaba mu nzu y\'Uwiteka iteka ryose.', textEnglish: 'Surely goodness and mercy shall follow me all the days of my life: and I will dwell in the house of the LORD for ever.', topics: ['imbabazi', 'ineza', 'ubuzima bwiteka'] },

  // Psalms 121 (GUTABARWAKWANGE theme verse)
  { id: 'PSA_121_1', bookId: 'PSA', bookName: 'Psalms', bookNameRw: 'Zaburi', chapter: 121, verse: 1, textKinyarwanda: 'Nuburira amaso yanjye ku misozi; Gutabarwa kwanjye kuzaturuka he?', textEnglish: 'I will lift up mine eyes unto the hills, from whence cometh my help.', topics: ['gutabarwa', 'amasengesho', 'kwizera', 'ibyiringiro'] },
  { id: 'PSA_121_2', bookId: 'PSA', bookName: 'Psalms', bookNameRw: 'Zaburi', chapter: 121, verse: 2, textKinyarwanda: 'Gutabarwa kwanjye guturuka ku Uwiteka, waremye ijuru n\'isi.', textEnglish: 'My help cometh from the LORD, which made heaven and earth.', topics: ['gutabarwa', 'Imana', 'imbaraga'] },
  { id: 'PSA_121_3', bookId: 'PSA', bookName: 'Psalms', bookNameRw: 'Zaburi', chapter: 121, verse: 3, textKinyarwanda: 'Ntakwemerera ko ikirenge cyawe gitsitara; ukurinda ntazasinzira.', textEnglish: 'He will not suffer thy foot to be moved: he that keepeth thee will not slumber.', topics: ['uburinzi', 'amahoro'] },
  { id: 'PSA_121_7', bookId: 'PSA', bookName: 'Psalms', bookNameRw: 'Zaburi', chapter: 121, verse: 7, textKinyarwanda: 'Uwiteka azakurinda ikibi cyose, azarinda ubugingo bwawe.', textEnglish: 'The LORD shall preserve thee from all evil: he shall preserve thy soul.', topics: ['uburinzi', 'gukizwa'] },
  { id: 'PSA_121_8', bookId: 'PSA', bookName: 'Psalms', bookNameRw: 'Zaburi', chapter: 121, verse: 8, textKinyarwanda: 'Uwiteka azarinda uko usohoka n\'uko winjira, uhereye none ukageza iteka ryose.', textEnglish: 'The LORD shall preserve thy going out and thy coming in from this time forth, and even for evermore.', topics: ['uburinzi', 'umugisha'] },

  // John 3:16
  { id: 'JHN_3_16', bookId: 'JHN', bookName: 'John', bookNameRw: 'Yohana', chapter: 3, verse: 16, textKinyarwanda: 'Kuko Imana yakunze abari mu isi cyane, byatumye itanga Umwana wayo w\'ikinege kugira ngo umwizera wese atarimbuka, ahubwo ahabwe ubugingo buhoraho.', textEnglish: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.', topics: ['urukundo', 'Yesu', 'agakiza', 'ubuzima bwiteka', 'kwizera'] },
  { id: 'JHN_3_17', bookId: 'JHN', bookName: 'John', bookNameRw: 'Yohana', chapter: 3, verse: 17, textKinyarwanda: 'Kuko Imana itatumye Umwana wayo mu isi gucira abari mu isi urubanza, ahubwo yabikoreye kugira ngo abari mu isi bakizwe na we.', textEnglish: 'For God sent not his Son into the world to condemn the world; but that the world through him might be saved.', topics: ['agakiza', 'imbabazi', 'Yesu'] },

  // Romans 8:28, 31, 38-39
  { id: 'ROM_8_28', bookId: 'ROM', bookName: 'Romans', bookNameRw: 'Abaroma', chapter: 8, verse: 28, textKinyarwanda: 'Kandi tuzi yuko ku bakunda Imana byose bifatanyiriza hamwe kubazanira ibyiza, ari bo bahamagawe nk\'uko yabigambiriye.', textEnglish: 'And we know that all things work together for good to them that love God, to them who are the called according to his purpose.', topics: ['ibyiringiro', 'urukundo', 'umugambi', 'kwizera'] },
  { id: 'ROM_8_31', bookId: 'ROM', bookName: 'Romans', bookNameRw: 'Abaroma', chapter: 8, verse: 31, textKinyarwanda: 'Nuko ibyo tubivugeho iki? Ubwo Imana iri mu ruhande rwacu, ni nde watubera umubisha?', textEnglish: 'What shall we then say to these things? If God be for us, who can be against us?', topics: ['gutsinda', 'imbaraga', 'kwizera', 'gutabarwa'] },
  { id: 'ROM_8_38', bookId: 'ROM', bookName: 'Romans', bookNameRw: 'Abaroma', chapter: 8, verse: 38, textKinyarwanda: 'Kuko namenye neza yuko naho rwaba urupfu cyangwa ubugingo, cyangwa abamarayika cyangwa abategeka, cyangwa ibiriho cyangwa ibizaza...', textEnglish: 'For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come,', topics: ['urukundo', 'kwizera'] },
  { id: 'ROM_8_39', bookId: 'ROM', bookName: 'Romans', bookNameRw: 'Abaroma', chapter: 8, verse: 39, textKinyarwanda: '...cyangwa uburebure bw\'igihagararo cyangwa ubw\'ikijyepfo, cyangwa ikindi cyaremwe cyose, bitazabasha kudutandukanya n\'urukundo rw\'Imana ruri muri Kristo Yesu Umwami wacu.', textEnglish: 'Nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord.', topics: ['urukundo', 'Yesu', 'kwizera'] },

  // Philippians 4:6-7, 13
  { id: 'PHP_4_6', bookId: 'PHP', bookName: 'Philippians', bookNameRw: 'Abafilipi', chapter: 4, verse: 6, textKinyarwanda: 'Ntimukagire icyo mwiganyira, ahubwo muri byose ibyo mushaka bimenywe n\'Imana, mubibwiye mu masengesho no kwinginga no gushima.', textEnglish: 'Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.', topics: ['amasengesho', 'gushima', 'umutuzo', 'kwizera'] },
  { id: 'PHP_4_7', bookId: 'PHP', bookName: 'Philippians', bookNameRw: 'Abafilipi', chapter: 4, verse: 7, textKinyarwanda: 'Nuko amahoro y\'Imana ahebuje rwose ayo umuntu yakwibwira, azarinde imitima yanyu n\'ubwenge bwanyu muri Kristo Yesu.', textEnglish: 'And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.', topics: ['amahoro', 'umutima', 'Yesu'] },
  { id: 'PHP_4_13', bookId: 'PHP', bookName: 'Philippians', bookNameRw: 'Abafilipi', chapter: 4, verse: 13, textKinyarwanda: 'Nshobozwa byose na Kristo umpa imbaraga.', textEnglish: 'I can do all things through Christ which strengtheneth me.', topics: ['imbaraga', 'gutsinda', 'Yesu', 'kwizera'] },

  // Proverbs 3:5-6
  { id: 'PRO_3_5', bookId: 'PRO', bookName: 'Proverbs', bookNameRw: 'Imigani', chapter: 3, verse: 5, textKinyarwanda: 'Wiringire Uwiteka n\'umutima wawe wose, we kwishingikiriza ku buhanga bwawe bwite.', textEnglish: 'Trust in the LORD with all thine heart; and lean not unto thine own understanding.', topics: ['kwizera', 'ubwenge', 'Imana'] },
  { id: 'PRO_3_6', bookId: 'PRO', bookName: 'Proverbs', bookNameRw: 'Imigani', chapter: 3, verse: 6, textKinyarwanda: 'Ujye umwemera mu nzira zawe zose, na we azajya akugororera inzira zawe.', textEnglish: 'In all thy ways acknowledge him, and he shall direct thy paths.', topics: ['ubuyobozi', 'ubugingo', 'umugisha'] },

  // Isaiah 40:29, 31
  { id: 'ISA_40_29', bookId: 'ISA', bookName: 'Isaiah', bookNameRw: 'Yesaya', chapter: 40, verse: 29, textKinyarwanda: 'Ni we uha abarambiwe imbaraga, n\'abatagira intege akabongeramo amagara.', textEnglish: 'He giveth power to the faint; and to them that have no might he increaseth strength.', topics: ['imbaraga', 'gutabarwa', 'gukira'] },
  { id: 'ISA_40_31', bookId: 'ISA', bookName: 'Isaiah', bookNameRw: 'Yesaya', chapter: 40, verse: 31, textKinyarwanda: 'Ariko abategereza Uwiteka bazasubizwamo intege nshya, bazaguruka batumbagire nk\'ibisiga, bazasiganwa batanebwe, bazagenda batarambirwa.', textEnglish: 'But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary; and they shall walk, and not faint.', topics: ['intege nshya', 'ibyiringiro', 'imbaraga', 'kwizera'] },

  // Matthew 6:9-13 (The Lord's Prayer)
  { id: 'MAT_6_9', bookId: 'MAT', bookName: 'Matthew', bookNameRw: 'Matayo', chapter: 6, verse: 9, textKinyarwanda: 'Nuko mwe mujye musenga mutya: \'Data wa twese uri mu ijuru, izina ryawe ryubahwe;', textEnglish: 'After this manner therefore pray ye: Our Father which art in heaven, Hallowed be thy name.', topics: ['amasengesho', 'Imana', 'kuramya'] },
  { id: 'MAT_6_10', bookId: 'MAT', bookName: 'Matthew', bookNameRw: 'Matayo', chapter: 6, verse: 10, textKinyarwanda: 'Ubwami bwawe buze, ibyo ushaka bibeho mu isi nk\'uko biba mu ijuru.', textEnglish: 'Thy kingdom come, Thy will be done in earth, as it is in heaven.', topics: ['ubwami', 'ubushake'] },
  { id: 'MAT_6_11', bookId: 'MAT', bookName: 'Matthew', bookNameRw: 'Matayo', chapter: 6, verse: 11, textKinyarwanda: 'Uduhe none ifunguro ryacu ry\'uyu munsi;', textEnglish: 'Give us this day our daily bread.', topics: ['gutunga', 'umugisha'] },
  { id: 'MAT_6_12', bookId: 'MAT', bookName: 'Matthew', bookNameRw: 'Matayo', chapter: 6, verse: 12, textKinyarwanda: 'Utubabarire imyenda yacu, nk\'uko natwe tubabarira abarimo imyenda yacu;', textEnglish: 'And forgive us our debts, as we forgive our debtors.', topics: ['imbabazi', 'kubabarira'] },
  { id: 'MAT_6_13', bookId: 'MAT', bookName: 'Matthew', bookNameRw: 'Matayo', chapter: 6, verse: 13, textKinyarwanda: 'Ntutujane mu bitwoshya, ahubwo udukize umubi. Kuko ubwami n\'imbaraga n\'icyubahiro ari ibyawawe iteka ryose. Amen.\'', textEnglish: 'And lead us not into temptation, but deliver us from evil: For thine is the kingdom, and the power, and the glory, for ever. Amen.', topics: ['gukiza', 'ubwami', 'amasengesho'] }
];

export const SAMPLE_USERS: UserProfile[] = [
  {
    id: 'usr_super_admin',
    name: 'Rev. Sara NIYIGENA',
    email: 'rev.sara@gutabarwakwange.rw',
    avatar: '/rev_sara_niyigena.jpg',
    bio: 'Umukozi w\'Imana & Umuyobozi Mukuru wa GUTABARWAKWANGE. Umuhamagaro wanjye ni ugukwiza Ubutumwa Bwiza, gusengera abafite ibyifuzo no kubaka umuryango w\'abizera mu rukundo n\'amahoro ya Kristo.',
    church: 'ADEPR Kigali / Urusengero rw\'Amasengesho',
    role: 'SUPER_ADMIN',
    isVerified: true,
    isBanned: false,
    readingStreak: 48,
    chaptersReadCount: 412,
    savedVersesCount: 89,
    prayersJoinedCount: 654,
    rankScore: 2850,
    rankLevel: 10,
    rankTier: 'CHAMPION',
    badges: ['👑 Super Admin', '🔥 40+ Day Streak', '🙏 Master Intercessor', '📖 Scripture Visionary'],
    adminEndorsement: 'Umuyobozi Mukuru w\'Umurimo (Executive Founder & Spiritual Overseer)',
    joinedAt: '2025-01-10T08:00:00Z',
    lastActive: '2026-08-27T09:15:00Z'
  },
  {
    id: 'usr_pastor_david',
    name: 'Pastor David Mugisha',
    email: 'pastor.david@gutabarwakwange.rw',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    bio: 'Umushumba & Umwigisha w\'Ijambo ry\'Imana. "Ubutumwa bwiza bufite imbaraga zo gukiza."',
    church: 'Zion Temple Celebration Center',
    role: 'PASTOR',
    isVerified: true,
    isBanned: false,
    readingStreak: 21,
    chaptersReadCount: 195,
    savedVersesCount: 45,
    prayersJoinedCount: 380,
    rankScore: 1650,
    rankLevel: 8,
    rankTier: 'DIAMOND',
    badges: ['✝️ Pastor', '🔥 20+ Day Streak', '🕊️ Peace Shepherd', '📖 Pulpit Minister'],
    adminEndorsement: 'Umwigisha w\'Ijambo n\'umushumba w\'umunyamurava',
    joinedAt: '2025-03-14T10:00:00Z',
    lastActive: '2026-08-27T08:45:00Z'
  },
  {
    id: 'usr_evangelist_eric',
    name: 'Evangelist Eric Nshimiyimana',
    email: 'ev.eric@gutabarwakwange.rw',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    bio: 'Umuvugabutumwa & Umusirikare wa Kristo. "Genda mu mahanga yose uvuge Ubutumwa Bwiza."',
    church: 'ADEPR Nyarugenge',
    role: 'EVANGELIST',
    isVerified: true,
    isBanned: false,
    readingStreak: 28,
    chaptersReadCount: 240,
    savedVersesCount: 52,
    prayersJoinedCount: 410,
    rankScore: 1890,
    rankLevel: 9,
    rankTier: 'GOLD',
    badges: ['📢 Evangelist', '🔥 Revival Fire', '⚡ Gospel Herald', '🙏 Soul Winner'],
    adminEndorsement: 'Umuvugabutumwa w\'ukuri ugenda mu gihugu hose',
    joinedAt: '2025-03-01T08:00:00Z',
    lastActive: '2026-08-27T09:30:00Z'
  },
  {
    id: 'usr_sister_grace',
    name: 'Grace Uwase Uwera',
    email: 'grace.uwase@example.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    bio: 'Umukirisito ukunda kuramya no gusenga. "Uwiteka ni we nkingi yanjye."',
    church: 'Restoration Church Kimisagara',
    role: 'MODERATOR',
    isVerified: true,
    isBanned: false,
    readingStreak: 14,
    chaptersReadCount: 124,
    savedVersesCount: 38,
    prayersJoinedCount: 290,
    rankScore: 1320,
    rankLevel: 7,
    rankTier: 'SILVER',
    badges: ['🛡️ Moderator', '💖 Heart of Service', '🙏 Prayer Warrior'],
    adminEndorsement: 'Umugenzuzi w\'umutekano n\'amahoro mu biganiro',
    joinedAt: '2025-04-02T11:20:00Z',
    lastActive: '2026-08-27T07:30:00Z'
  },
  {
    id: 'usr_content_marie',
    name: 'Marie-Claire Mukantwari',
    email: 'marie.content@gutabarwakwange.rw',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    bio: 'Umwanditsi w\'inyigisho n\'amasengesho ya buri munsi kuri GUTABARWAKWANGE.',
    church: 'Anglican Church of Rwanda (EAR)',
    role: 'CONTENT_MANAGER',
    isVerified: true,
    isBanned: false,
    readingStreak: 32,
    chaptersReadCount: 310,
    savedVersesCount: 64,
    prayersJoinedCount: 420,
    rankScore: 2100,
    rankLevel: 9,
    rankTier: 'GOLD',
    badges: ['✍️ Content Editor', '📜 Devotional Writer', '🌟 Top Contributor'],
    adminEndorsement: 'Umwanditsi w\'inyigisho zubaka imitima',
    joinedAt: '2025-02-01T09:00:00Z',
    lastActive: '2026-08-27T08:10:00Z'
  },
  {
    id: 'usr_brother_jeanpaul',
    name: 'Jean-Paul Nsengiyumva',
    email: 'jeanpaul.n@example.com',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    bio: 'Urubyiruko mu Kwizera | Umucuranzi & Umubwiriza. Turamya Imana mu kuri no mu Mwuka.',
    church: 'Eglise Vivante Kacyiru',
    role: 'USER',
    isVerified: true,
    isBanned: false,
    readingStreak: 7,
    chaptersReadCount: 65,
    savedVersesCount: 19,
    prayersJoinedCount: 142,
    rankScore: 840,
    rankLevel: 5,
    rankTier: 'BRONZE',
    badges: ['🎵 Worship Heart', '📖 Avid Reader'],
    joinedAt: '2025-06-20T14:15:00Z',
    lastActive: '2026-08-27T09:00:00Z'
  }
];

export const INITIAL_DEVOTIONAL: Devotional = {
  id: 'dev_today',
  title: 'Kwizera Gutsinda Icyoba mu Rugendo rw\'Ubuzima',
  verseRef: 'Zaburi 121:1-2',
  verseText: 'Nuburira amaso yanjye ku misozi; Gutabarwa kwanjye kuzaturuka he? Gutabarwa kwanjye guturuka ku Uwiteka, waremye ijuru n\'isi.',
  thought: 'Mu bihe by\'umwijima n\'intambara zikomeye, amaso yacu akunze kureba ku bibazo cyangwa ubushobozi bwacu buke. Ariko Ijambo ry\'Imana ritwibutsa ko Imana yaremye ijuru n\'isi itigeze inanirwa. Gutabarwa kwawe ntabwo kuzava mu mbaraga z\'abantu cyangwa amafaranga gusa, ahubwo guturuka ku Mana ihoraho iteka.',
  guidedPrayer: 'Mana Data Muzima, nkurangamiye muri iki gitondo cyangwa uyu mugoroba. Ndakwinginga ngo unkomeze mu kwizera, ukureho ubwoba n\'impagarara mu mutima wanjye. Mpa gukomera ku masezerano yawe no kwiringira ko uri kumwe nanjye muri buri ntambwe. Mu izina rya Yesu Kristo, Amen.',
  readingPlanRef: 'Zaburi 120-125',
  date: '2026-08-27',
  author: 'Marie-Claire Mukantwari',
  status: 'published'
};

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post_1',
    author: SAMPLE_USERS[1], // Pastor David Mugisha
    type: 'sermon_excerpt',
    content: 'Muraho bavandimwe mu Mwami Yesu! Ntutinye amashitani cyangwa ibikugerageza uyu munsi. Igihe cyose ufite Ijambo ry\'Imana mu mutima wawe, uri umutsinzi kuruta abanesheje bose.',
    bibleReference: 'Abaroma 8:37 - Ariko muri ibyo byose turushishwaho kunesha n\'uwadukunze.',
    imageUrl: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=800&auto=format&fit=crop&q=80',
    tags: ['Kunesha', 'Ijambo', 'Yesu', 'Kwizera'],
    likesCount: 142,
    commentsCount: 28,
    sharesCount: 19,
    savesCount: 35,
    prayerReactionCount: 88,
    likedByMe: true,
    savedByMe: true,
    prayedByMe: true,
    createdAt: '2026-08-27T06:30:00Z',
    privacy: 'public'
  },
  {
    id: 'post_2',
    author: SAMPLE_USERS[2], // Sister Grace
    type: 'testimony',
    content: 'Ubuhamya: Ndashima Imana cyane! Muri uku kwezi gushize nari narasabye amasengesho kubera ibizamini byo kwa muganga byanshavuzaga. Nyuma yo gusengerwa n\'uyu muryango mugari wa GUTABARWAKWANGE, ejo hashize muganga yambwiye ko ndakize burundu! Imana iracyakora ibitangaza!',
    bibleReference: 'Zaburi 103:2-3 - Uhimbaze Uwiteka mutima wanjye... Ni we ubabarira ibyo wakiraniwe byose, agakiza indwara zawe zose.',
    tags: ['Gushima', 'Gukira', 'Ubuhamya', 'Imana'],
    likesCount: 276,
    commentsCount: 54,
    sharesCount: 42,
    savesCount: 61,
    prayerReactionCount: 194,
    likedByMe: true,
    savedByMe: false,
    prayedByMe: true,
    createdAt: '2026-08-26T18:15:00Z',
    privacy: 'public'
  },
  {
    id: 'post_3',
    author: SAMPLE_USERS[3], // Brother Jean-Paul
    type: 'verse',
    content: 'Iri jambo ryankoze ku mutima uyu munsi muri gahunda yo gusoma Bibiliya buri munsi:',
    bibleReference: 'Yesaya 40:31 - Ariko abategereza Uwiteka bazasubizwamo intege nshya, bazaguruka batumbagire nk\'ibisiga.',
    imageUrl: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=800&auto=format&fit=crop&q=80',
    tags: ['IntegeNshya', 'Bibiliya', 'Kuguruka'],
    likesCount: 89,
    commentsCount: 12,
    sharesCount: 8,
    savesCount: 22,
    prayerReactionCount: 45,
    likedByMe: false,
    savedByMe: false,
    prayedByMe: false,
    createdAt: '2026-08-26T14:00:00Z',
    privacy: 'public',
    communityName: 'Urubyiruko mu Kwizera'
  }
];

export const INITIAL_COMMENTS: Comment[] = [
  {
    id: 'cmt_1',
    postId: 'post_2',
    author: SAMPLE_USERS[0],
    content: 'Amina! Imana ishimwe cyane kubw\'uku gukira kwawe mushiki wacu Grace! Imana ikomeze kukurinda.',
    createdAt: '2026-08-26T18:30:00Z',
    likesCount: 15,
    likedByMe: true
  },
  {
    id: 'cmt_2',
    postId: 'post_2',
    author: SAMPLE_USERS[3],
    content: 'Haleluya! Imana yacu irakora ibitangaza n\'uyu munsi.',
    createdAt: '2026-08-26T19:00:00Z',
    likesCount: 9,
    likedByMe: false
  },
  {
    id: 'cmt_3',
    postId: 'post_1',
    author: SAMPLE_USERS[4],
    content: 'Urakoze mwungeri kuri iri jambo ryiza ridukomeza mu kwizera.',
    createdAt: '2026-08-27T07:10:00Z',
    likesCount: 4,
    likedByMe: false
  }
];

export const INITIAL_PRAYER_REQUESTS: PrayerRequest[] = [
  {
    id: 'pray_1',
    author: SAMPLE_USERS[3],
    title: 'Gusabira umubyeyi ugiye kubagwa ku bitaro bya CHUK',
    description: 'Ndasaba abavandimwe muri GUTABARWAKWANGE kudufasha gusengera mama ugiye gukorerwa operation y\'umutima ejo ku wa gatanu. Twiringiye ko Imana izaba ku ruhande rw\'abaganga.',
    category: 'Ubuzima (Health)',
    isAnswered: false,
    prayingUsersCount: 245,
    prayedByMe: true,
    isPrivate: false,
    createdAt: '2026-08-26T20:00:00Z',
    tags: ['Ubuzima', 'KugiraUbwoba', 'CHUK', 'Gusenga']
  },
  {
    id: 'pray_2',
    author: SAMPLE_USERS[2],
    title: 'Gusengera umuryango uri mu bibazo by\'amakimbirane',
    description: 'Ndasabira umuryango wa murumuna wanjye ngo Imana ibehe amahoro, urukundo no kubabarirana mu mutima.',
    category: 'Umuryango (Family)',
    isAnswered: true,
    answeredTestimony: 'Imana ishimwe! Nyuma yo kubasengera iminsi 7, ubu barahuje, baganiriye mu ituze kandi basubiranye amahoro y\'Imana!',
    answeredAt: '2026-08-25T16:00:00Z',
    prayingUsersCount: 182,
    prayedByMe: true,
    isPrivate: false,
    createdAt: '2026-08-18T10:00:00Z',
    tags: ['Amahoro', 'Umuryango', 'Kubabarirana']
  },
  {
    id: 'pray_3',
    author: SAMPLE_USERS[1],
    title: 'Gusengera urubyiruko rurangije za Kaminuza rurimo gushaka akazi',
    description: 'Reka dufatanye gusengera abasore n\'inkumi bose barangije amashuri muri uyu mwaka, ngo Uwiteka abakingurire imiryango y\'akazi no kwihangira imirimo myiza.',
    category: 'Akazi (Work)',
    isAnswered: false,
    prayingUsersCount: 310,
    prayedByMe: false,
    isPrivate: false,
    createdAt: '2026-08-25T08:30:00Z',
    tags: ['Akazi', 'Urubyiruko', 'Kigali', 'Umugisha']
  },
  {
    id: 'pray_4',
    author: SAMPLE_USERS[4],
    title: 'Gusengera ikiganiro cyo kwamamaza Ubutumwa mu mashuri makuru',
    description: 'Tugiye kugira ivugabutumwa muri za Kaminuza. Dusabire intumwa zose zizagendamo.',
    category: 'Kwizera (Faith)',
    isAnswered: false,
    prayingUsersCount: 156,
    prayedByMe: true,
    isPrivate: false,
    createdAt: '2026-08-27T04:15:00Z',
    tags: ['Ivugabutumwa', 'Kaminuza', 'Ubutumwa']
  }
];

export const INITIAL_LIVE_ROOMS: LiveRoom[] = [
  {
    id: 'live_1',
    title: 'Amasengesho ya Mugitondo: Kwakira Imbaraga n\'Uburinzi bw\'Imana',
    host: SAMPLE_USERS[0],
    category: 'Amasengesho ya Mugitondo',
    scriptureFocus: 'Zaburi 121:1-8 & Yesaya 40:29',
    viewersCount: 342,
    isLive: true,
    startedAt: '2026-08-27T06:00:00Z',
    streamType: 'video',
    pinnedMessage: 'Niba ufite ikibazo cyo gusengerwa, cyandike hano mu butumwa turagusengera nonaha.',
    hostMuted: false
  },
  {
    id: 'live_2',
    title: 'Ijoro ryo Kuramya no Kwitegura Umunsi w\'Uwiteka',
    host: SAMPLE_USERS[1],
    category: 'Kuramya no Guhimbaza',
    scriptureFocus: 'Yohana 4:23-24',
    viewersCount: 0,
    isLive: false,
    startedAt: '2026-08-27T19:00:00Z',
    streamType: 'audio',
    hostMuted: false
  }
];

export const INITIAL_LIVE_CHAT: LiveChatMessage[] = [
  {
    id: 'lmsg_1',
    roomId: 'live_1',
    user: SAMPLE_USERS[2],
    message: 'Ndasuhuza abari muri aya masengesho bose mu izina rya Yesu!',
    timestamp: '06:15',
    isPrayer: false
  },
  {
    id: 'lmsg_2',
    roomId: 'live_1',
    user: SAMPLE_USERS[3],
    message: 'Amina! Nanjye nshyigikiye isengesho ryo kurinda igihugu cyacu.',
    timestamp: '06:20',
    isPrayer: true
  },
  {
    id: 'lmsg_3',
    roomId: 'live_1',
    user: SAMPLE_USERS[4],
    message: 'Mana Data dukize indwara, uhe amahoro imitima yarembejwe n\'agahinda.',
    timestamp: '06:22',
    isPrayer: true,
    isPinned: true
  }
];

export const INITIAL_COMMUNITIES: Community[] = [
  {
    id: 'comm_1',
    name: 'Urubyiruko mu Kwizera',
    description: 'Umuryango mugari w\'urubyiruko rw\'abakirisito rwishyize hamwe ngo rwungurane ubumenyi, gusenga no gushyigikirana mu rugendo rw\'agakiza.',
    category: 'Youth & Students',
    membersCount: 1420,
    coverImage: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&auto=format&fit=crop&q=80',
    isJoined: true,
    rules: [
      'Gukundana no kubahana mu ijambo no mu bikorwa',
      'Kudashyiraho amatangazo y\'ubucuruzi bwo mu buryo butemewe',
      'Gusangira amagambo yubaka y\'Ijambo ry\'Imana'
    ],
    createdBy: 'usr_brother_jeanpaul',
    moderators: ['usr_brother_jeanpaul', 'usr_sister_grace']
  },
  {
    id: 'comm_2',
    name: 'Kwiga Bibiliya & Iyobokamana',
    description: 'Itsinda ryigira hamwe ibitabo bya Bibiliya umurongo ku wundi, gusobanukirwa amateka n\'ubuhanuzi bwo mu Byanditswe Byera.',
    category: 'Bible Study',
    membersCount: 890,
    coverImage: 'https://images.unsplash.com/photo-1507434965515-61970f2bd7c6?w=800&auto=format&fit=crop&q=80',
    isJoined: true,
    rules: [
      'Gushingira ibisobanuro ku Ijambo ry\'Imana ryuzuye',
      'Kubahana no kuganira mu ituze no mu kwizera'
    ],
    createdBy: 'usr_pastor_david',
    moderators: ['usr_pastor_david', 'usr_super_admin']
  },
  {
    id: 'comm_3',
    name: 'Amasengesho n\'Ukuri (Prayer Warriors)',
    description: 'Abarinzi b\'inkike bishyize hamwe kurara basenga no kwiriza ubusa kubw\'itorero n\'igihugu.',
    category: 'Prayer Group',
    membersCount: 2310,
    coverImage: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&auto=format&fit=crop&q=80',
    isJoined: false,
    rules: [
      'Guharanira ubuzima bwo gukiranuka n\'amasengesho adacogora'
    ],
    createdBy: 'usr_super_admin',
    moderators: ['usr_super_admin']
  },
  {
    id: 'comm_4',
    name: 'Imiryango y\'Abakirisito (Christian Families)',
    description: 'Ubufasha n\'inyigisho zigamije kubaka ingo zikomeye zishingiye ku mahame ya Bibiliya n\'ubwumvikane bw\'abashakanye n\'abana.',
    category: 'Family & Marriage',
    membersCount: 670,
    coverImage: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&auto=format&fit=crop&q=80',
    isJoined: false,
    rules: [
      'Kugira ibanga no kubaha ubuhamya bw\'abandi banyamuryango'
    ],
    createdBy: 'usr_content_marie',
    moderators: ['usr_content_marie']
  }
];

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'evt_1',
    title: 'Kigali Gospel Praise & Worship Night',
    description: 'Ijoro ridasanzwe ryo kuramya Imana mu bumwe n\'amatsinda yose yo mu Rwanda hamwe n\'abahanzi bakuru bo kuramya.',
    date: '2026-09-05',
    time: '18:00 - 23:30',
    location: 'BK Arena, Kigali',
    isOnline: false,
    organizer: 'GUTABARWAKWANGE Community Fellowship',
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80',
    attendeesCount: 3850,
    isAttending: true,
    category: 'Gospel Concert'
  },
  {
    id: 'evt_2',
    title: 'Inama Nkuru y\'Urubyiruko mu Kwizera 2026',
    description: 'Seminari y\'iminsi ibiri yigisha urubyiruko kwiteza imbere bishingiye ku mahame ya gikirisito no gukorera Imana mu bisekuru byose.',
    date: '2026-09-19',
    time: '09:00 - 17:00',
    location: 'Kigali Conference and Exhibition Village (Camp Kigali)',
    isOnline: true,
    organizer: 'National Christian Youth Alliance',
    coverImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=80',
    attendeesCount: 1240,
    isAttending: false,
    category: 'Conference & Workshop'
  },
  {
    id: 'evt_3',
    title: 'Amasengesho yo Kwiyiriza no Gusengera Igihugu',
    description: 'Amasengesho azabera kuri murandasi yose mu bice byose by\'isi aho Abanyarwanda n\'inshuti zabo bari.',
    date: '2026-08-30',
    time: '20:00 - 22:00',
    location: 'GUTABARWAKWANGE Live Room (Online)',
    isOnline: true,
    organizer: 'Rev. Sara NIYIGENA',
    coverImage: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&auto=format&fit=crop&q=80',
    attendeesCount: 920,
    isAttending: true,
    category: 'Prayer Gathering'
  }
];

export const INITIAL_AUDIO_TRACKS: AudioBibleTrack[] = [
  {
    id: 'aud_1',
    bookName: 'Psalms',
    bookNameRw: 'Zaburi',
    chapter: 23,
    title: 'Zaburi 23 - Uwiteka ni We Mwungeri Wanjye',
    durationSeconds: 110,
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=peaceful-meditation-ambient-11157.mp3',
    reader: 'Rev. Sara NIYIGENA',
    language: 'rw'
  },
  {
    id: 'aud_2',
    bookName: 'Psalms',
    bookNameRw: 'Zaburi',
    chapter: 121,
    title: 'Zaburi 121 - Gutabarwa Kwanjye Guturuka ku Uwiteka',
    durationSeconds: 95,
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a73467.mp3?filename=calm-ambient-110241.mp3',
    reader: 'Sister Grace Uwera',
    language: 'rw'
  },
  {
    id: 'aud_3',
    bookName: 'John',
    bookNameRw: 'Yohana',
    chapter: 3,
    title: 'Yohana 3 - Urukundo rw\'Imana ku Bari mu Isi',
    durationSeconds: 240,
    audioUrl: 'https://cdn.pixabay.com/download/audio/2021/09/06/audio_73142750e3.mp3?filename=ambient-piano-amp-strings-10711.mp3',
    reader: 'Pastor David Mugisha',
    language: 'rw'
  },
  {
    id: 'aud_4',
    bookName: 'Romans',
    bookNameRw: 'Abaroma',
    chapter: 8,
    title: 'Abaroma 8 - Nta Rwango ku Bari muri Kristo Yesu',
    durationSeconds: 310,
    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=spiritual-atmosphere-18231.mp3',
    reader: 'Marie-Claire Mukantwari',
    language: 'rw'
  }
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv_1',
    isGroup: false,
    members: [SAMPLE_USERS[0], SAMPLE_USERS[1]],
    lastMessage: {
      id: 'msg_1',
      conversationId: 'conv_1',
      senderId: 'usr_pastor_david',
      text: 'Muraho mwungeri! Inyigisho y\'ejo mu materaniro yateguwe neza cyane. Reka dukomeze gusaba Imana imbaraga.',
      scriptureRef: 'Abafilipi 4:13',
      createdAt: '2026-08-27T08:00:00Z',
      readBy: ['usr_pastor_david', 'usr_super_admin']
    },
    updatedAt: '2026-08-27T08:00:00Z'
  },
  {
    id: 'conv_2',
    isGroup: true,
    name: 'Komite Nyobozi y\'Amasengesho',
    members: [SAMPLE_USERS[0], SAMPLE_USERS[1], SAMPLE_USERS[2], SAMPLE_USERS[4]],
    lastMessage: {
      id: 'msg_2',
      conversationId: 'conv_2',
      senderId: 'usr_sister_grace',
      text: 'Icyifuzo cy\'amasengesho ya CHUK kirebwe n\'abavandimwe bose muri iki gitondo.',
      prayerRefId: 'pray_1',
      createdAt: '2026-08-27T07:45:00Z',
      readBy: ['usr_sister_grace', 'usr_super_admin']
    },
    updatedAt: '2026-08-27T07:45:00Z'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_1',
    userId: 'usr_super_admin',
    type: 'prayer',
    title: 'Abantu 45 basengeye icyifuzo cyawe',
    message: 'Abavandimwe muri GUTABARWAKWANGE bakomeje gusengera icyifuzo cyo gukira kwa mama.',
    link: '/prayers',
    isRead: false,
    createdAt: '2026-08-27T08:30:00Z'
  },
  {
    id: 'notif_2',
    userId: 'usr_super_admin',
    type: 'live',
    title: 'Amasengesho ya Mugitondo aratangiye!',
    message: 'Rev. Sara NIYIGENA ari mu kiganiro cy\'amasengesho ako kanya.',
    link: '/live',
    isRead: false,
    createdAt: '2026-08-27T06:00:00Z'
  },
  {
    id: 'notif_3',
    userId: 'usr_super_admin',
    type: 'comment',
    title: 'Grace Uwase Uwera yatanze igitekerezo',
    message: 'Yavuze kuri post yawe: "Amina! Imana ishimwe cyane..."',
    link: '/feed',
    isRead: true,
    createdAt: '2026-08-26T19:00:00Z'
  }
];

export const INITIAL_ADMIN_SETTINGS: AdminSettings = {
  siteName: 'GUTABARWAKWANGE',
  tagline: 'Ujye ushaka Imana, Ijambo ryayo n\'abavandimwe bawe.',
  primaryColor: '#123A73',
  secondaryColor: '#D4AF37',
  maintenanceMode: false,
  contactEmail: 'contact@gutabarwakwange.rw',
  contactPhone: '+250 788 123 456',
  socialLinks: {
    facebook: 'https://facebook.com/gutabarwakwange',
    twitter: 'https://x.com/gutabarwakwange',
    youtube: 'https://youtube.com/@gutabarwakwange',
    instagram: 'https://instagram.com/gutabarwakwange'
  },
  heroHeading: 'GUTABARWAKWANGE',
  heroSubtitle: 'Ahantu ho gusoma Ijambo ry\'Imana, gusenga, gukundana no gukomezanya mu kwizera.',
  announcementBanner: 'Murakaza neza kuri GUTABARWAKWANGE! Gusoma Bibiliya no gusengera hamwe byorohejwe.',
  showAnnouncement: true
};

export const INITIAL_FEATURE_FLAGS: FeatureFlags = {
  bibleReader: true,
  prayerCenter: true,
  liveStreaming: true,
  messaging: true,
  communities: true,
  audioBible: true,
  events: true,
  aiAssistant: true,
  userRegistration: true
};

export const INITIAL_REPORTS: ReportItem[] = [
  {
    id: 'rep_1',
    reporterId: 'usr_sister_grace',
    reporterName: 'Grace Uwase Uwera',
    targetType: 'post',
    targetId: 'post_fake_spam',
    targetContentSummary: 'Ubutumwa buhamagarira abantu kohereza amafaranga kuri konti zidasobanutse...',
    reason: 'scam',
    status: 'pending',
    createdAt: '2026-08-27T05:10:00Z'
  },
  {
    id: 'rep_2',
    reporterId: 'usr_brother_jeanpaul',
    reporterName: 'Jean-Paul Nsengiyumva',
    targetType: 'comment',
    targetId: 'cmt_disrespect',
    targetContentSummary: 'Amagambo yo gutuka abanyamuryango ku cyifuzo cy\'amasengesho...',
    reason: 'harassment',
    status: 'resolved',
    createdAt: '2026-08-26T11:40:00Z',
    actionTaken: 'Ubutumwa bwasibwe, uwabutangaje yahawe umuburo.'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log_1',
    adminId: 'usr_super_admin',
    adminName: 'Rev. Sara NIYIGENA',
    action: 'ROLE_CHANGED',
    targetType: 'User',
    targetId: 'usr_sister_grace',
    details: 'Changed role from USER to MODERATOR',
    timestamp: '2026-08-26T14:30:00Z',
    ip: '197.243.22.45'
  },
  {
    id: 'log_2',
    adminId: 'usr_super_admin',
    adminName: 'Rev. Sara NIYIGENA',
    action: 'SETTINGS_UPDATED',
    targetType: 'SystemSettings',
    targetId: 'global_settings',
    details: 'Updated announcement banner text and hero subtitle',
    timestamp: '2026-08-25T10:15:00Z',
    ip: '197.243.22.45'
  },
  {
    id: 'log_3',
    adminId: 'usr_sister_grace',
    adminName: 'Grace Uwase Uwera',
    action: 'REPORT_RESOLVED',
    targetType: 'Report',
    targetId: 'rep_2',
    details: 'Deleted offending comment and warned user',
    timestamp: '2026-08-26T12:00:00Z',
    ip: '105.178.10.12'
  }
];

export const INITIAL_ADS: AdItem[] = [
  {
    id: 'ad_1',
    title: 'Igiterane Ngufi cy\'Amasengesho: Gutabarwa k\'Uwiteka 2026',
    description: 'Umutimanama w\'Abanyamuryango ba GUTABARWAKWANGE. Turi kumwe na Rev. Sara NIYIGENA n\'abashumba batandukanye. Kwinjira ni ubuntu!',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop&q=80',
    badgeText: 'IGITERANE CY\'AMASENGESHO',
    linkUrl: 'https://gutabarwakwange.rw/live',
    phoneNumber: '+250 788 123 456',
    sponsorName: 'Ubuyobozi bwa GUTABARWAKWANGE',
    placement: 'BANNER',
    isActive: true,
    createdAt: '2026-08-27T08:00:00Z',
    clicksCount: 342
  },
  {
    id: 'ad_2',
    title: 'Igitabo Gishya: "Kwizera Gutsinda Mu Bihe Bikomeye"',
    description: 'Igitabo cy\'inyigisho z\'ubuzima n\'imbaraga zo gusenga cyanditswe na Rev. Sara NIYIGENA. Ushobora kugitunga kuri PDF cyangwa printed copy.',
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80',
    badgeText: 'IGITABO GISHYA',
    linkUrl: '#',
    phoneNumber: '+250 788 654 321',
    sponsorName: 'Ubutumwa Publishing',
    placement: 'FEED',
    isActive: true,
    createdAt: '2026-08-25T10:00:00Z',
    clicksCount: 189
  },
  {
    id: 'ad_3',
    title: 'Amasengesho yo Gutabarwa kwa Mugitondo (Kuva 5:30 AM)',
    description: 'Buri gitondo kuva kuwa Mbere kugeza kuwa Gatanu, duhurira muri Live Prayer Room guhimbaza no gusaba ibyifuzo by\'umuryango.',
    imageUrl: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?w=800&auto=format&fit=crop&q=80',
    badgeText: 'AMASENGESHO YA MUGITONDO',
    linkUrl: '#',
    phoneNumber: '+250 788 123 456',
    sponsorName: 'Rev. Sara Prayer Fellowship',
    placement: 'BIBLE',
    isActive: true,
    createdAt: '2026-08-26T12:00:00Z',
    clicksCount: 420
  }
];
