/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'MODERATOR' | 'PASTOR' | 'EVANGELIST' | 'CONTENT_MANAGER' | 'USER';

export type RankTier = 'CHAMPION' | 'DIAMOND' | 'GOLD' | 'SILVER' | 'BRONZE' | 'AMBASSADOR' | 'SERVANT';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  church?: string;
  role: UserRole;
  isVerified: boolean;
  isBanned: boolean;
  readingStreak: number;
  chaptersReadCount: number;
  savedVersesCount: number;
  prayersJoinedCount: number;
  joinedAt: string;
  lastActive: string;
  phone?: string;
  // Community Ranking & Spiritual Progress
  rankScore?: number;
  rankLevel?: number;
  rankTier?: RankTier;
  badges?: string[];
  adminEndorsement?: string;
  manualRankOverride?: number;
}

export type BibleTranslation = 'BY' | 'BN' | 'KJV' | 'WEB' | 'FR_LSG';

export interface BibleVersion {
  id: BibleTranslation;
  name: string;
  fullName: string;
  language: string;
  publicDomain: boolean;
  copyrightNotice: string;
  description?: string;
}

export interface BibleBook {
  id: string;
  testament: 'OT' | 'NT';
  nameKinyarwanda: string;
  nameEnglish: string;
  nameRw?: string;
  nameEn?: string;
  abbreviation: string;
  totalChapters: number;
  chaptersCount?: number;
  order: number;
  category: 'Amategeko' | 'Amateka' | 'Inyandiko' | 'Abahanuzi' | 'Ubutumwa' | 'Ibyakozwe' | 'Inzandiko' | 'Ibyahishuwe' | 'Deuterocanon';
  isCatholicCanon?: boolean;
}

export type AdPlacement = 'BANNER' | 'FEED' | 'BIBLE' | 'SIDEBAR' | 'POPUP';

export interface AdItem {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  badgeText?: string;
  linkUrl?: string;
  targetUrl?: string;
  phoneNumber?: string;
  phone?: string;
  sponsorName?: string;
  placement: AdPlacement;
  isActive: boolean;
  createdAt: string;
  clicksCount: number;
  viewsCount?: number;
}

export interface BibleVerse {
  id: string;
  bookId: string;
  bookName: string;
  bookNameRw: string;
  bookNameEn?: string;
  testament?: 'OT' | 'NT';
  chapter: number;
  verse: number;
  textKinyarwanda: string;
  textEnglish: string;
  textKJV?: string;
  textWEB?: string;
  textFrench?: string;
  topics: string[];
}

export interface BibleBookmark {
  id: string;
  verseId: string;
  reference: string;
  text: string;
  note?: string;
  color?: string;
  createdAt: string;
}

export type PostType = 'general' | 'verse' | 'scripture' | 'prayer' | 'prayer_request' | 'testimony' | 'devotional' | 'sermon' | 'sermon_excerpt';
export type PostPrivacy = 'public' | 'friends' | 'community' | 'private';

export interface Post {
  id: string;
  author: UserProfile;
  type: PostType;
  content: string;
  bibleReference?: string;
  imageUrl?: string;
  tags: string[];
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  savesCount: number;
  prayerReactionCount: number;
  likedByMe?: boolean;
  savedByMe?: boolean;
  prayedByMe?: boolean;
  createdAt: string;
  privacy: PostPrivacy;
  communityName?: string;
}

export interface Comment {
  id: string;
  postId: string;
  author: UserProfile;
  content: string;
  createdAt: string;
  likesCount: number;
  likedByMe?: boolean;
}

export type PrayerCategory =
  | 'Umuryango (Family)'
  | 'Ubuzima (Health)'
  | 'Amasomo (School)'
  | 'Amashuri (Education)'
  | 'Akazi (Work)'
  | "Akazi n'Ubukungu (Work/Finance)"
  | 'Imibanire (Relationships)'
  | "Urukundo n'Ubukwe (Relationships)"
  | 'Kwizera (Faith)'
  | 'Ubukungu (Financial)'
  | 'Gushima (Thanksgiving)'
  | 'Ibindi (Other)'
  | string;

export interface PrayerRequest {
  id: string;
  author: UserProfile;
  title: string;
  description: string;
  category: PrayerCategory;
  isAnswered: boolean;
  answeredTestimony?: string;
  answeredAt?: string;
  prayingUsersCount: number;
  prayedByMe?: boolean;
  isPrivate: boolean;
  createdAt: string;
  tags: string[];
}

export interface LiveRoom {
  id: string;
  title: string;
  host: UserProfile;
  category: string;
  scriptureFocus: string;
  viewersCount: number;
  isLive: boolean;
  startedAt: string;
  streamType: 'video' | 'audio';
  pinnedMessage?: string;
  hostMuted: boolean;
  streamUrl?: string;
  thumbnailUrl?: string;
}

export interface LiveChatMessage {
  id: string;
  roomId: string;
  user: UserProfile;
  message: string;
  timestamp: string;
  isPrayer?: boolean;
  isPinned?: boolean;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  scriptureRef?: string;
  prayerRefId?: string;
  isAudioVoice?: boolean;
  audioDuration?: number;
  createdAt: string;
  readBy: string[];
}

export interface Conversation {
  id: string;
  isGroup: boolean;
  name?: string;
  members: UserProfile[];
  participants?: UserProfile[];
  messages?: Message[];
  lastMessage?: Message;
  updatedAt: string;
  unreadCount?: number;
}

export interface Community {
  id: string;
  name: string;
  description: string;
  category: string;
  membersCount: number;
  postsCount?: number;
  coverImage: string;
  isJoined?: boolean;
  rules: string[];
  createdBy: string;
  moderators: string[];
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  isOnline: boolean;
  organizer: string;
  coverImage: string;
  bannerUrl?: string;
  attendeesCount: number;
  isAttending?: boolean;
  category: string;
}

export interface Devotional {
  id: string;
  title: string;
  verseRef: string;
  verseText: string;
  thought: string;
  guidedPrayer: string;
  readingPlanRef: string;
  date: string;
  author?: string;
  status?: 'published' | 'draft' | 'archived';
}

export interface AudioBibleTrack {
  id: string;
  bookId?: string;
  bookName: string;
  bookNameRw: string;
  bookNameEn?: string;
  chapter: number;
  title: string;
  durationSeconds: number;
  audioUrl: string;
  reader: string;
  narrator?: string;
  language: 'rw' | 'en';
}

export interface NotificationItem {
  id: string;
  userId: string;
  type: 'like' | 'comment' | 'prayer' | 'live' | 'event' | 'message' | 'devotional' | 'system';
  title: string;
  message: string;
  link: string;
  isRead: boolean;
  createdAt: string;
}

export interface AdminMetricSummary {
  totalUsers: number;
  activeUsers: number;
  newUsersToday: number;
  totalPosts: number;
  totalComments: number;
  totalPrayerRequests: number;
  answeredPrayers: number;
  activeLiveSessions: number;
  totalReports: number;
  pendingReports: number;
  totalBibleSearches: number;
  totalMessages: number;
}

export interface AuditLog {
  id: string;
  adminId: string;
  adminName: string;
  action: string;
  targetType: string;
  targetId: string;
  details: string;
  timestamp: string;
  ip: string;
}

export type ReportReason =
  | 'spam'
  | 'harassment'
  | 'hate'
  | 'scam'
  | 'fake_account'
  | 'copyright'
  | 'explicit'
  | 'violence'
  | 'misinformation'
  | 'other';

export interface ReportItem {
  id: string;
  reporterId: string;
  reporterName: string;
  targetType: 'post' | 'comment' | 'prayer' | 'user' | 'live';
  targetId: string;
  targetContentSummary: string;
  reason: ReportReason;
  status: 'pending' | 'resolved' | 'dismissed';
  createdAt: string;
  actionTaken?: string;
}

export interface AdminSettings {
  siteName: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  maintenanceMode: boolean;
  contactEmail: string;
  contactPhone: string;
  socialLinks: {
    facebook?: string;
    twitter?: string;
    youtube?: string;
    instagram?: string;
  };
  heroHeading: string;
  heroSubtitle: string;
  announcementBanner: string;
  showAnnouncement: boolean;
}

export interface FeatureFlags {
  bibleReader: boolean;
  prayerCenter: boolean;
  liveStreaming: boolean;
  messaging: boolean;
  communities: boolean;
  audioBible: boolean;
  events: boolean;
  aiAssistant: boolean;
  userRegistration: boolean;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  scriptureReferences?: { ref: string; text: string }[];
  suggestedPrayers?: string[];
  topics?: string[];
  timestamp: string;
}

